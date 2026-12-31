import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { COMPANY } from '../config/company';
import { auth, db, googleProvider, handleFirestoreError, testConnection } from '../lib/firebase';
import { type CustomerProfile, type LanguageCode, OperationType } from '../types';

interface AuthContextValue {
  user: User | null;
  profile: CustomerProfile | null;
  authReady: boolean;
  isAdmin: boolean;
  dbOnline: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (
    fullName: string,
    email: string,
    password: string,
    phone: string,
    lang: LanguageCode,
  ) => Promise<void>;
  logout: () => Promise<void>;
  resendVerification: () => Promise<void>;
  refreshUserVerification: () => Promise<boolean>;
  sendResetEmail: (email: string) => Promise<void>;
  saveCustomerProfile: (updates: {
    fullName: string;
    phone: string;
    company: string;
    preferredLang: LanguageCode;
  }) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [dbOnline, setDbOnline] = useState(true);

  useEffect(() => {
    void testConnection().then((ok) => setDbOnline(ok));
  }, []);

  const syncUserRecord = useCallback(async (firebaseUser: User | null) => {
    if (!firebaseUser) {
      setProfile(null);
      setIsAdmin(false);
      return;
    }

    // Server-aligned admin check: verified primary admin email OR /admins/{uid} document
    let adminFlag =
      firebaseUser.emailVerified &&
      firebaseUser.email?.toLowerCase() === COMPANY.primaryAdminEmail.toLowerCase();

    if (!adminFlag && firebaseUser.emailVerified) {
      try {
        const adminSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
        if (adminSnap.exists()) {
          adminFlag = true;
        }
      } catch {
        adminFlag = false;
      }
    }
    setIsAdmin(adminFlag);

    // Fetch existing customer profile
    const customerPath = `customers/${firebaseUser.uid}`;
    try {
      const snap = await getDoc(doc(db, 'customers', firebaseUser.uid));
      if (snap.exists()) {
        setProfile(snap.data() as CustomerProfile);
      } else if (firebaseUser.emailVerified && firebaseUser.email) {
        const safeName = (firebaseUser.displayName || firebaseUser.email.split('@')[0] || 'Client')
          .trim()
          .slice(0, 100);
        const initial: CustomerProfile = {
          uid: firebaseUser.uid,
          fullName: safeName.length >= 2 ? safeName : 'Client',
          email: firebaseUser.email.slice(0, 150),
          phone: (firebaseUser.phoneNumber || '').slice(0, 30),
          company: '',
          preferredLang: 'en',
        };
        await setDoc(doc(db, 'customers', firebaseUser.uid), {
          ...initial,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setProfile(initial);
      } else {
        setProfile(null);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, customerPath);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      try {
        await syncUserRecord(firebaseUser);
      } catch {
        // Error already logged by handleFirestoreError; keep authReady moving
      } finally {
        setAuthReady(true);
      }
    });
    return unsubscribe;
  }, [syncUserRecord]);

  const signInWithGoogle = async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    await syncUserRecord(cred.user);
  };

  const signInWithEmail = async (email: string, password: string) => {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    await syncUserRecord(cred.user);
  };

  const registerWithEmail = async (
    fullName: string,
    email: string,
    password: string,
    phone: string,
    lang: LanguageCode,
  ) => {
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateProfile(cred.user, { displayName: fullName.trim().slice(0, 100) });
    await sendEmailVerification(cred.user);
    // Keep preferred language locally until email is verified and rules allow customer doc write
    setProfile({
      uid: cred.user.uid,
      fullName: fullName.trim().slice(0, 100),
      email: email.trim().slice(0, 150),
      phone: phone.trim().slice(0, 30),
      company: '',
      preferredLang: lang,
    });
  };

  const resendVerification = async () => {
    if (auth.currentUser) {
      await sendEmailVerification(auth.currentUser);
    }
  };

  const refreshUserVerification = async () => {
    if (!auth.currentUser) return false;
    await reload(auth.currentUser);
    await auth.currentUser.getIdToken(true);
    const refreshed = auth.currentUser;
    setUser(refreshed);
    if (refreshed.emailVerified) {
      await syncUserRecord(refreshed);
      return true;
    }
    return false;
  };

  const sendResetEmail = async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  };

  const logout = async () => {
    await signOut(auth);
    setProfile(null);
    setIsAdmin(false);
  };

  const saveCustomerProfile = async (updates: {
    fullName: string;
    phone: string;
    company: string;
    preferredLang: LanguageCode;
  }) => {
    if (!auth.currentUser) return;
    const uid = auth.currentUser.uid;
    const path = `customers/${uid}`;
    const cleanFullName = updates.fullName.trim().slice(0, 100);
    const cleanPhone = updates.phone.trim().slice(0, 30);
    const cleanCompany = updates.company.trim().slice(0, 100);

    try {
      const ref = doc(db, 'customers', uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        await updateDoc(ref, {
          fullName: cleanFullName,
          phone: cleanPhone,
          company: cleanCompany,
          preferredLang: updates.preferredLang,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          uid,
          fullName: cleanFullName,
          email: (auth.currentUser.email || '').slice(0, 150),
          phone: cleanPhone,
          company: cleanCompany,
          preferredLang: updates.preferredLang,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setProfile({
        uid,
        fullName: cleanFullName,
        email: (auth.currentUser.email || '').slice(0, 150),
        phone: cleanPhone,
        company: cleanCompany,
        preferredLang: updates.preferredLang,
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        isAdmin,
        dbOnline,
        signInWithGoogle,
        signInWithEmail,
        registerWithEmail,
        logout,
        resendVerification,
        refreshUserVerification,
        sendResetEmail,
        saveCustomerProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}

import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, RefreshCw, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { TranslationDict } from '../lib/i18n';
import type { LanguageCode } from '../types';

export function AuthCard({
  t,
  lang,
  titleOverride,
  subtitleOverride,
}: {
  t: TranslationDict;
  lang: LanguageCode;
  titleOverride?: string;
  subtitleOverride?: string;
}) {
  const { signInWithGoogle, signInWithEmail, registerWithEmail, sendResetEmail } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const mapAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    if (code === 'auth/operation-not-allowed') return t.auth.emailDisabledNote;
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return 'Invalid email or password. Please try again.';
    }
    if (code === 'auth/email-already-in-use') {
      return 'An account with this email already exists. Switch to Sign In.';
    }
    if (code === 'auth/weak-password') {
      return 'Password must be at least 6 characters long.';
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Sign-in window was closed before finishing.';
    }
    if (code === 'auth/network-request-failed') {
      return 'Network connection error. Please check your internet and try again.';
    }
    return err instanceof Error ? err.message : 'Authentication failed. Please try again.';
  };

  const handleGoogle = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    if (!email.trim() || !password) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }
    if (mode === 'register' && fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'login') {
        await signInWithEmail(email, password);
      } else {
        await registerWithEmail(fullName, email, password, phone, lang);
        setInfoMsg(t.auth.verifyBody);
      }
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleReset = async () => {
    if (!email.trim()) {
      setErrorMsg('Enter your email address first to receive a password reset link.');
      return;
    }
    setErrorMsg(null);
    setBusy(true);
    try {
      await sendResetEmail(email);
      setInfoMsg(t.auth.resetSent);
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-[#262626] bg-[#141414] p-6 sm:p-8">
      <div className="flex items-center gap-2 text-xs font-medium text-[#FF5A00]">
        <ShieldCheck className="h-4 w-4" />
        <span>Firebase Auth</span>
      </div>
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#FAFAFA]">
        {titleOverride || (mode === 'login' ? t.auth.titleSignIn : t.auth.titleRegister)}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
        {subtitleOverride || t.auth.subtitle}
      </p>

      <button
        type="button"
        disabled={busy}
        onClick={() => void handleGoogle()}
        className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-3 rounded-xl bg-[#FAFAFA] px-4 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5] disabled:opacity-60"
      >
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        {t.auth.googleBtn}
      </button>

      <div className="my-6 flex items-center gap-3 text-xs text-[#737373]">
        <div className="h-px flex-1 bg-[#262626]" />
        <span>{t.auth.orDivider}</span>
        <div className="h-px flex-1 bg-[#262626]" />
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        {mode === 'register' && (
          <>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                {t.auth.nameLabel}
              </label>
              <input
                type="text"
                required
                maxLength={100}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA] outline-none transition-colors focus:border-[#FF5A00]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                {t.auth.phoneLabel}
              </label>
              <input
                type="tel"
                maxLength={30}
                placeholder="+251 9..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA] outline-none transition-colors focus:border-[#FF5A00]"
              />
            </div>
          </>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
            {t.auth.emailLabel}
          </label>
          <input
            type="email"
            required
            maxLength={150}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA] outline-none transition-colors focus:border-[#FF5A00]"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label className="text-xs font-medium text-[#D4D4D4]">{t.auth.passwordLabel}</label>
            {mode === 'login' && (
              <button
                type="button"
                onClick={() => void handleReset()}
                className="text-xs font-medium text-[#FF5A00] hover:underline"
              >
                {t.auth.forgotPassword}
              </button>
            )}
          </div>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA] outline-none transition-colors focus:border-[#FF5A00]"
          />
        </div>

        {errorMsg && (
          <div className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs leading-relaxed text-red-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {infoMsg && (
          <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs leading-relaxed text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <span>{infoMsg}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={busy}
          className="min-h-[48px] w-full rounded-xl bg-[#FF5A00] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF7024] disabled:opacity-60"
        >
          {busy ? '...' : mode === 'login' ? t.auth.submitSignIn : t.auth.submitRegister}
        </button>
      </form>

      <div className="mt-5 text-center">
        <button
          type="button"
          onClick={() => {
            setMode(mode === 'login' ? 'register' : 'login');
            setErrorMsg(null);
            setInfoMsg(null);
          }}
          className="min-h-[40px] text-xs font-medium text-[#A3A3A3] transition-colors hover:text-[#FAFAFA]"
        >
          {mode === 'login' ? t.auth.switchToRegister : t.auth.switchToSignIn}
        </button>
      </div>
    </div>
  );
}

export function EmailVerificationNotice({ t }: { t: TranslationDict }) {
  const { user, resendVerification, refreshUserVerification } = useAuth();
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!user || user.emailVerified) return null;

  const handleResend = async () => {
    setBusy(true);
    setFeedback(null);
    try {
      await resendVerification();
      setFeedback('Verification link sent.');
    } catch {
      setFeedback('Please wait a moment before resending.');
    } finally {
      setBusy(false);
    }
  };

  const handleRefresh = async () => {
    setBusy(true);
    setFeedback(null);
    try {
      const ok = await refreshUserVerification();
      if (!ok) {
        setFeedback('Email not verified yet. Open the link in your inbox and try again.');
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mb-6 rounded-2xl border border-[#FF5A00]/40 bg-[#141414] p-5">
      <div className="flex items-start gap-3">
        <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A00]" />
        <div className="flex-1">
          <h3 className="text-base font-semibold text-[#FAFAFA]">{t.auth.verifyTitle}</h3>
          <p className="mt-1 text-sm text-[#A3A3A3]">
            {t.auth.verifyBody} ({user.email})
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleRefresh()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF5A00] px-4 py-2 text-xs font-semibold text-white hover:bg-[#FF7024] disabled:opacity-60"
            >
              <RefreshCw className="h-4 w-4" />
              {t.auth.refreshVerify}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleResend()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#262626] bg-[#0A0A0A] px-4 py-2 text-xs font-medium text-[#FAFAFA] hover:border-[#FF5A00] disabled:opacity-60"
            >
              {t.auth.resendVerify}
            </button>
          </div>
          {feedback && <p className="mt-3 text-xs text-[#FF5A00]">{feedback}</p>}
        </div>
      </div>
    </div>
  );
}

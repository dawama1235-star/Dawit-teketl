import { useEffect, useState, type FormEvent } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { AuthCard, EmailVerificationNotice } from '../components/AuthCard';
import { LIMITS } from '../config/company';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, makeSafeId } from '../lib/firebase';
import type { TranslationDict } from '../lib/i18n';
import { type AppRoute, type LanguageCode, OperationType, type ServiceType } from '../types';

const SERVICE_KEYS: ServiceType[] = ['website', 'mobile', 'design', 'ai', 'marketing'];

export function RequestPage({
  t,
  lang,
  preselectedService,
  onNavigate,
}: {
  t: TranslationDict;
  lang: LanguageCode;
  preselectedService: ServiceType;
  onNavigate: (route: AppRoute) => void;
}) {
  const { user, profile, authReady } = useAuth();
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState<ServiceType>(preselectedService);
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    setServiceType(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (profile) {
      setCustomerName((prev) => prev || profile.fullName);
      setPhone((prev) => prev || profile.phone);
      setEmail((prev) => prev || profile.email);
    } else if (user) {
      setCustomerName((prev) => prev || user.displayName || '');
      setEmail((prev) => prev || user.email || '');
    }
  }, [profile, user]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !user.emailVerified) return;

    const cleanName = customerName.trim().slice(0, LIMITS.fullNameMax);
    const cleanPhone = phone.trim().slice(0, LIMITS.phoneMax);
    const cleanEmail = email.trim().slice(0, LIMITS.emailMax);
    const cleanBudget = budget.trim().slice(0, LIMITS.budgetMax);
    const cleanDesc = description.trim().slice(0, LIMITS.descriptionMax);

    if (
      cleanName.length < LIMITS.fullNameMin ||
      !LIMITS.phonePattern.test(cleanPhone) ||
      cleanDesc.length < LIMITS.descriptionMin
    ) {
      setErrorMsg(t.request.validationError);
      return;
    }

    setBusy(true);
    setErrorMsg(null);
    const requestId = makeSafeId('req');
    const path = `projectRequests/${requestId}`;

    try {
      await setDoc(doc(db, 'projectRequests', requestId), {
        id: requestId,
        customerId: user.uid,
        customerName: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        serviceType,
        budget: cleanBudget,
        description: cleanDesc,
        status: 'pending',
        adminNote: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSubmittedId(requestId);
      setDescription('');
      setBudget('');
    } catch (error) {
      setErrorMsg('Could not submit request. Please ensure your email is verified and try again.');
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#FAFAFA] sm:text-4xl">
          {t.request.heading}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#A3A3A3]">{t.request.lead}</p>
      </div>

      <div className="mt-10">
        {!authReady ? (
          <div className="rounded-2xl border border-[#262626] bg-[#141414] p-8 text-center text-sm text-[#A3A3A3]">
            {t.common.loading}
          </div>
        ) : !user ? (
          <AuthCard
            t={t}
            lang={lang}
            titleOverride={t.request.signInPromptTitle}
            subtitleOverride={t.request.signInPromptBody}
          />
        ) : submittedId ? (
          <div className="rounded-2xl border border-emerald-500/30 bg-[#141414] p-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
            <h2 className="mt-4 text-2xl font-bold text-[#FAFAFA]">{t.request.successTitle}</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#A3A3A3]">{t.request.successBody}</p>
            <p className="mt-4 font-mono text-xs text-[#A3A3A3]">ID: {submittedId}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('portal')}
                className="min-h-[48px] rounded-xl bg-[#FF5A00] px-6 py-3 text-sm font-semibold text-white hover:bg-[#FF7024]"
              >
                {t.request.viewRequests}
              </button>
              <button
                type="button"
                onClick={() => setSubmittedId(null)}
                className="min-h-[48px] rounded-xl border border-[#262626] bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-[#FAFAFA] hover:border-[#FAFAFA]/40"
              >
                {t.request.submitAnother}
              </button>
            </div>
          </div>
        ) : (
          <>
            <EmailVerificationNotice t={t} />
            <form
              onSubmit={(e) => void handleSubmit(e)}
              className="space-y-6 rounded-2xl border border-[#262626] bg-[#141414] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                    {t.request.nameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={LIMITS.fullNameMin}
                    maxLength={LIMITS.fullNameMax}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-4 text-sm text-[#FAFAFA] outline-none focus:border-[#FF5A00]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                    {t.request.phoneLabel} *
                  </label>
                  <input
                    type="tel"
                    required
                    minLength={LIMITS.phoneMin}
                    maxLength={LIMITS.phoneMax}
                    placeholder="+251 911 000 000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-4 text-sm text-[#FAFAFA] outline-none focus:border-[#FF5A00]"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                    {t.request.emailLabel}
                  </label>
                  <input
                    type="email"
                    maxLength={LIMITS.emailMax}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-4 text-sm text-[#FAFAFA] outline-none focus:border-[#FF5A00]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                    {t.request.serviceLabel} *
                  </label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value as ServiceType)}
                    className="min-h-[48px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-4 text-sm text-[#FAFAFA] outline-none focus:border-[#FF5A00]"
                  >
                    {SERVICE_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {t.services.list[key].title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                  {t.request.budgetLabel}{' '}
                  <span className="text-[#737373]">({t.request.budgetOptional})</span>
                </label>
                <input
                  type="text"
                  maxLength={LIMITS.budgetMax}
                  placeholder="e.g. 50,000 – 120,000 ETB"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-4 text-sm text-[#FAFAFA] outline-none focus:border-[#FF5A00]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <label className="font-medium text-[#D4D4D4]">{t.request.descLabel} *</label>
                  <span className="font-mono tabular-nums text-[#737373]">
                    {description.length}/{LIMITS.descriptionMax}
                  </span>
                </div>
                <textarea
                  required
                  rows={5}
                  minLength={LIMITS.descriptionMin}
                  maxLength={LIMITS.descriptionMax}
                  placeholder={t.request.descPlaceholder}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-[#262626] bg-[#0A0A0A] p-4 text-sm leading-relaxed text-[#FAFAFA] outline-none focus:border-[#FF5A00]"
                />
              </div>

              {errorMsg && (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={busy || !user.emailVerified}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A00] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF7024] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {busy ? t.request.submitting : t.request.submitBtn}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

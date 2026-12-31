import { useEffect, useState, type FormEvent } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import {
  ArrowRight,
  ChevronRight,
  FolderKanban,
  LogOut,
  Shield,
  Trash2,
  X,
} from 'lucide-react';
import { AuthCard, EmailVerificationNotice } from '../components/AuthCard';
import { LIMITS } from '../config/company';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError } from '../lib/firebase';
import { LANGUAGE_OPTIONS, type TranslationDict } from '../lib/i18n';
import {
  type AppRoute,
  type LanguageCode,
  OperationType,
  type ProjectDoc,
  type ProjectRequestDoc,
  type ProjectUpdateDoc,
} from '../types';

function formatDateValue(val: unknown): string {
  if (!val) return '';
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    const d = (val as { toDate: () => Date }).toDate();
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  }
  return '';
}

export function PortalPage({
  t,
  lang,
  onLangChange,
  onNavigate,
}: {
  t: TranslationDict;
  lang: LanguageCode;
  onLangChange: (l: LanguageCode) => void;
  onNavigate: (route: AppRoute) => void;
}) {
  const { user, profile, authReady, isAdmin, logout, saveCustomerProfile } = useAuth();
  const [tab, setTab] = useState<'projects' | 'requests' | 'profile'>('projects');
  const [projects, setProjects] = useState<ProjectDoc[]>([]);
  const [requests, setRequests] = useState<ProjectRequestDoc[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  const [selectedProject, setSelectedProject] = useState<ProjectDoc | null>(null);
  const [updates, setUpdates] = useState<ProjectUpdateDoc[]>([]);
  const [loadingUpdates, setLoadingUpdates] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [prefLang, setPrefLang] = useState<LanguageCode>(lang);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName);
      setPhone(profile.phone);
      setCompany(profile.company);
      setPrefLang(profile.preferredLang);
    } else if (user) {
      setFullName(user.displayName || '');
    }
  }, [profile, user]);

  const uid = user?.uid;

  useEffect(() => {
    if (!authReady || !uid) {
      setProjects([]);
      setRequests([]);
      return;
    }

    setLoadingData(true);
    const projectsPath = 'projects';
    const requestsPath = 'projectRequests';

    const pq = query(
      collection(db, projectsPath),
      where('customerId', '==', uid),
      limit(50),
    );
    const rq = query(
      collection(db, requestsPath),
      where('customerId', '==', uid),
      limit(50),
    );

    const unsubProjects = onSnapshot(
      pq,
      (snap) => {
        const list = snap.docs.map((d) => d.data() as ProjectDoc);
        list.sort((a, b) => {
          const ta = (a.updatedAt as { toMillis?: () => number } | undefined)?.toMillis?.() ?? 0;
          const tb = (b.updatedAt as { toMillis?: () => number } | undefined)?.toMillis?.() ?? 0;
          return tb - ta;
        });
        setProjects(list);
        setLoadingData(false);
      },
      (error) => {
        setLoadingData(false);
        handleFirestoreError(error, OperationType.LIST, projectsPath);
      },
    );

    const unsubRequests = onSnapshot(
      rq,
      (snap) => {
        const list = snap.docs.map((d) => d.data() as ProjectRequestDoc);
        list.sort((a, b) => {
          const ta = (a.createdAt as { toMillis?: () => number } | undefined)?.toMillis?.() ?? 0;
          const tb = (b.createdAt as { toMillis?: () => number } | undefined)?.toMillis?.() ?? 0;
          return tb - ta;
        });
        setRequests(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, requestsPath);
      },
    );

    return () => {
      unsubProjects();
      unsubRequests();
    };
  }, [authReady, uid]);

  const selectedProjectId = selectedProject?.id;

  useEffect(() => {
    if (!authReady || !uid || !selectedProjectId) {
      setUpdates([]);
      return;
    }
    setLoadingUpdates(true);
    const path = `projects/${selectedProjectId}/updates`;
    const uq = query(collection(db, 'projects', selectedProjectId, 'updates'), limit(50));
    const unsub = onSnapshot(
      uq,
      (snap) => {
        const list = snap.docs.map((d) => d.data() as ProjectUpdateDoc);
        list.sort((a, b) => {
          const ta = (a.createdAt as { toMillis?: () => number } | undefined)?.toMillis?.() ?? 0;
          const tb = (b.createdAt as { toMillis?: () => number } | undefined)?.toMillis?.() ?? 0;
          return tb - ta;
        });
        setUpdates(list);
        setLoadingUpdates(false);
      },
      (error) => {
        setLoadingUpdates(false);
        handleFirestoreError(error, OperationType.LIST, path);
      },
    );
    return unsub;
  }, [authReady, uid, selectedProjectId]);

  const handleWithdraw = async (reqId: string) => {
    const path = `projectRequests/${reqId}`;
    try {
      await deleteDoc(doc(db, 'projectRequests', reqId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!user?.emailVerified) return;
    setSavingProfile(true);
    setProfileSaved(false);
    try {
      await saveCustomerProfile({
        fullName,
        phone,
        company,
        preferredLang: prefLang,
      });
      onLangChange(prefLang);
      setProfileSaved(true);
    } finally {
      setSavingProfile(false);
    }
  };

  if (!authReady) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-[#A3A3A3]">
        {t.common.loading}
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-20">
        <AuthCard t={t} lang={lang} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-5 border-b border-[#262626] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#A3A3A3]">
            {t.portal.welcome} · {user.email}
          </p>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#FAFAFA]">
            {t.portal.heading}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isAdmin && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF5A00] px-4 py-2 text-xs font-semibold text-white hover:bg-[#FF7024] whitespace-nowrap shrink-0"
            >
              <Shield className="h-4 w-4" />
              {t.portal.adminButton}
            </button>
          )}
          <button
            type="button"
            onClick={() => void logout()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#262626] bg-[#141414] px-4 py-2 text-xs font-medium text-[#D4D4D4] hover:border-[#FAFAFA]/40 hover:text-[#FAFAFA] whitespace-nowrap shrink-0"
          >
            <LogOut className="h-4 w-4" />
            {t.nav.signOut}
          </button>
        </div>
      </div>

      <div className="mt-6">
        <EmailVerificationNotice t={t} />
      </div>

      {/* Tabs */}
      <div className="mt-6 inline-flex w-full max-w-md items-center gap-1 rounded-xl border border-[#262626] bg-[#141414] p-1">
        {(
          [
            { id: 'projects', label: `${t.portal.projectsTab} (${projects.length})` },
            { id: 'requests', label: `${t.portal.requestsTab} (${requests.length})` },
            { id: 'profile', label: t.portal.profileTab },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`min-h-[40px] flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap truncate ${
              tab === item.id ? 'bg-[#FF5A00] text-white' : 'text-[#A3A3A3] hover:text-[#FAFAFA]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === 'projects' && (
          <>
            {loadingData ? (
              <div className="rounded-2xl border border-[#262626] bg-[#141414] p-8 text-center text-sm text-[#A3A3A3]">
                {t.common.loading}
              </div>
            ) : projects.length === 0 ? (
              <div className="rounded-2xl border border-[#262626] bg-[#141414] p-10 text-center">
                <FolderKanban className="mx-auto h-10 w-10 text-[#525252]" />
                <h2 className="mt-4 text-lg font-semibold text-[#FAFAFA]">{t.portal.noProjects}</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#A3A3A3]">
                  {t.portal.noProjectsHint}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('request')}
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF5A00] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#FF7024]"
                >
                  {t.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {projects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="group flex flex-col rounded-2xl border border-[#262626] bg-[#141414] p-6 text-left transition-colors hover:border-[#FF5A00]"
                  >
                    <div className="flex w-full items-center justify-between gap-3 text-xs text-[#A3A3A3]">
                      <span>{t.services.list[proj.serviceType]?.title || proj.serviceType}</span>
                      <span className="font-semibold text-[#FF5A00]">
                        {t.statuses.project[proj.status]}
                      </span>
                    </div>

                    <div className="mt-2 flex w-full items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#FAFAFA]">{proj.title}</h3>
                      <ChevronRight className="h-5 w-5 shrink-0 text-[#525252] transition-transform group-hover:translate-x-0.5 group-hover:text-[#FF5A00]" />
                    </div>

                    {proj.summary && (
                      <p className="mt-2 line-clamp-2 text-sm text-[#A3A3A3]">{proj.summary}</p>
                    )}

                    <div className="mt-5 w-full">
                      <div className="flex items-center justify-between text-xs text-[#D4D4D4]">
                        <span>{t.portal.progressLabel}</span>
                        <span className="font-mono tabular-nums">{proj.progress}%</span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#262626]">
                        <div
                          className="h-full rounded-full bg-[#FF5A00] transition-transform origin-left"
                          style={{ width: `${Math.max(0, Math.min(100, proj.progress))}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#737373]">
                      {proj.dueDate && (
                        <span>
                          {t.portal.dueLabel}: {proj.dueDate}
                        </span>
                      )}
                      {proj.latestUpdate && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{proj.latestUpdate}</span>
                        </>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {tab === 'requests' && (
          <>
            {requests.length === 0 ? (
              <div className="rounded-2xl border border-[#262626] bg-[#141414] p-10 text-center">
                <h2 className="text-lg font-semibold text-[#FAFAFA]">{t.portal.noRequests}</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#A3A3A3]">
                  {t.portal.noRequestsHint}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('request')}
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF5A00] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#FF7024]"
                >
                  {t.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {requests.map((req) => (
                  <article
                    key={req.id}
                    className="rounded-2xl border border-[#262626] bg-[#141414] p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#A3A3A3]">
                        <span className="font-semibold text-[#FAFAFA]">
                          {t.services.list[req.serviceType]?.title || req.serviceType}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{formatDateValue(req.createdAt) || 'Just now'}</span>
                        {req.budget && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{req.budget}</span>
                          </>
                        )}
                      </div>
                      <span className="text-xs font-semibold text-[#FF5A00]">
                        {t.statuses.request[req.status]}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#D4D4D4]">{req.description}</p>

                    {req.adminNote && (
                      <div className="mt-4 rounded-xl border border-[#262626] bg-[#0A0A0A] p-3.5 text-xs text-[#D4D4D4]">
                        <span className="font-semibold text-[#FF5A00]">
                          {t.portal.adminNoteLabel}:{' '}
                        </span>
                        {req.adminNote}
                      </div>
                    )}

                    {req.status === 'pending' && (
                      <div className="mt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={() => void handleWithdraw(req.id)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-[#A3A3A3] hover:bg-red-500/10 hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          {t.portal.withdrawBtn}
                        </button>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {tab === 'profile' && (
          <form
            onSubmit={(e) => void handleSaveProfile(e)}
            className="max-w-xl space-y-5 rounded-2xl border border-[#262626] bg-[#141414] p-6 sm:p-8"
          >
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                {t.request.nameLabel}
              </label>
              <input
                type="text"
                required
                minLength={LIMITS.fullNameMin}
                maxLength={LIMITS.fullNameMax}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA] outline-none focus:border-[#FF5A00]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                {t.request.phoneLabel}
              </label>
              <input
                type="tel"
                maxLength={LIMITS.phoneMax}
                placeholder="+251 9..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA] outline-none focus:border-[#FF5A00]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                {t.portal.companyLabel}
              </label>
              <input
                type="text"
                maxLength={LIMITS.companyMax}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA] outline-none focus:border-[#FF5A00]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                {t.portal.languageLabel}
              </label>
              <select
                value={prefLang}
                onChange={(e) => setPrefLang(e.target.value as LanguageCode)}
                className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA] outline-none focus:border-[#FF5A00]"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.native}
                  </option>
                ))}
              </select>
            </div>

            {profileSaved && <p className="text-xs font-medium text-emerald-400">{t.portal.profileSaved}</p>}

            <button
              type="submit"
              disabled={savingProfile || !user.emailVerified}
              className="min-h-[48px] rounded-xl bg-[#FF5A00] px-6 py-3 text-sm font-semibold text-white hover:bg-[#FF7024] disabled:opacity-50"
            >
              {savingProfile ? t.portal.savingProfile : t.portal.saveProfile}
            </button>
          </form>
        )}
      </div>

      {/* Project updates drawer/modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4">
          <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-[#262626] bg-[#141414] p-6 sm:rounded-2xl sm:p-8">
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#333333] sm:hidden" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#FF5A00]">
                  {t.services.list[selectedProject.serviceType]?.title} ·{' '}
                  {t.statuses.project[selectedProject.status]}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#FAFAFA]">{selectedProject.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#262626] text-[#A3A3A3] hover:text-white"
                aria-label={t.portal.closeLabel}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedProject.summary && (
              <p className="mt-4 text-sm leading-relaxed text-[#D4D4D4]">{selectedProject.summary}</p>
            )}

            <div className="mt-6 border-y border-[#262626] py-4">
              <div className="flex items-center justify-between text-xs text-[#D4D4D4]">
                <span>{t.portal.progressLabel}</span>
                <span className="font-mono tabular-nums">{selectedProject.progress}%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#262626]">
                <div
                  className="h-full rounded-full bg-[#FF5A00]"
                  style={{ width: `${Math.max(0, Math.min(100, selectedProject.progress))}%` }}
                />
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-[#FAFAFA]">{t.portal.updatesTitle}</h3>
              {loadingUpdates ? (
                <p className="mt-3 text-sm text-[#A3A3A3]">{t.common.loading}</p>
              ) : updates.length === 0 ? (
                <p className="mt-3 text-sm text-[#A3A3A3]">{t.portal.noUpdates}</p>
              ) : (
                <ol className="mt-4 space-y-4">
                  {updates.map((upd) => (
                    <li
                      key={upd.id}
                      className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A3A3A3]">
                        <span className="font-semibold text-[#FF5A00]">
                          {upd.milestone || 'Progress Update'}
                        </span>
                        <span>{formatDateValue(upd.createdAt) || 'Recent'}</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#FAFAFA]">{upd.message}</p>
                      <p className="mt-2 text-xs text-[#737373]">{upd.authorName}</p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

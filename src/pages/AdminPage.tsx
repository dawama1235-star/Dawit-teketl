import { useEffect, useState, type FormEvent } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { AuthCard } from '../components/AuthCard';
import { LIMITS } from '../config/company';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, makeSafeId } from '../lib/firebase';
import type { TranslationDict } from '../lib/i18n';
import {
  type AdminDoc,
  type CustomerProfile,
  type LanguageCode,
  OperationType,
  type ProjectDoc,
  type ProjectRequestDoc,
  type ProjectStatus,
  type RequestStatus,
  type ServiceType,
} from '../types';

const REQ_STATUSES: RequestStatus[] = ['pending', 'reviewing', 'approved', 'converted', 'declined'];
const PROJ_STATUSES: ProjectStatus[] = [
  'discovery',
  'design',
  'development',
  'review',
  'completed',
  'on_hold',
];
const SERVICE_KEYS: ServiceType[] = ['website', 'mobile', 'design', 'ai', 'marketing'];

export function AdminPage({ t, lang }: { t: TranslationDict; lang: LanguageCode }) {
  const { user, authReady, isAdmin } = useAuth();
  const [tab, setTab] = useState<'requests' | 'projects' | 'customers' | 'access'>('requests');
  const [reqFilter, setReqFilter] = useState<RequestStatus | 'all'>('all');

  const [requests, setRequests] = useState<ProjectRequestDoc[]>([]);
  const [projects, setProjects] = useState<ProjectDoc[]>([]);
  const [customers, setCustomers] = useState<CustomerProfile[]>([]);
  const [admins, setAdmins] = useState<AdminDoc[]>([]);

  const [editingRequest, setEditingRequest] = useState<ProjectRequestDoc | null>(null);
  const [reqStatusDraft, setReqStatusDraft] = useState<RequestStatus>('pending');
  const [reqNoteDraft, setReqNoteDraft] = useState('');

  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjCustomerId, setNewProjCustomerId] = useState('');
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjService, setNewProjService] = useState<ServiceType>('website');
  const [newProjDue, setNewProjDue] = useState('');
  const [newProjSummary, setNewProjSummary] = useState('');

  const [editingProject, setEditingProject] = useState<ProjectDoc | null>(null);
  const [projStatusDraft, setProjStatusDraft] = useState<ProjectStatus>('discovery');
  const [projProgressDraft, setProjProgressDraft] = useState(0);
  const [projDueDraft, setProjDueDraft] = useState('');
  const [projSummaryDraft, setProjSummaryDraft] = useState('');
  const [updMilestone, setUpdMilestone] = useState('');
  const [updMessage, setUpdMessage] = useState('');

  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!authReady || !user || !isAdmin) return;

    const unsubReqs = onSnapshot(
      query(collection(db, 'projectRequests'), limit(100)),
      (snap) => {
        const list = snap.docs.map((d) => d.data() as ProjectRequestDoc);
        list.sort((a, b) => {
          const ta = (a.createdAt as { toMillis?: () => number } | undefined)?.toMillis?.() ?? 0;
          const tb = (b.createdAt as { toMillis?: () => number } | undefined)?.toMillis?.() ?? 0;
          return tb - ta;
        });
        setRequests(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'projectRequests'),
    );

    const unsubProjs = onSnapshot(
      query(collection(db, 'projects'), limit(100)),
      (snap) => {
        const list = snap.docs.map((d) => d.data() as ProjectDoc);
        list.sort((a, b) => {
          const ta = (a.updatedAt as { toMillis?: () => number } | undefined)?.toMillis?.() ?? 0;
          const tb = (b.updatedAt as { toMillis?: () => number } | undefined)?.toMillis?.() ?? 0;
          return tb - ta;
        });
        setProjects(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'projects'),
    );

    const unsubCust = onSnapshot(
      query(collection(db, 'customers'), limit(100)),
      (snap) => {
        setCustomers(snap.docs.map((d) => d.data() as CustomerProfile));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'customers'),
    );

    const unsubAdmins = onSnapshot(
      query(collection(db, 'admins'), limit(50)),
      (snap) => {
        setAdmins(snap.docs.map((d) => d.data() as AdminDoc));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'admins'),
    );

    return () => {
      unsubReqs();
      unsubProjs();
      unsubCust();
      unsubAdmins();
    };
  }, [authReady, user, isAdmin]);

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

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-[#262626] bg-[#141414] p-8">
          <ShieldAlert className="mx-auto h-10 w-10 text-[#FF5A00]" />
          <h1 className="mt-4 text-2xl font-bold text-[#FAFAFA]">{t.admin.deniedTitle}</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">{t.admin.deniedBody}</p>
          <p className="mt-4 font-mono text-xs text-[#737373]">UID: {user.uid}</p>
        </div>
      </div>
    );
  }

  const notify = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 3500);
  };

  const handleUpdateRequest = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingRequest) return;
    const path = `projectRequests/${editingRequest.id}`;
    try {
      await updateDoc(doc(db, 'projectRequests', editingRequest.id), {
        status: reqStatusDraft,
        adminNote: reqNoteDraft.trim().slice(0, LIMITS.adminNoteMax),
        updatedAt: serverTimestamp(),
      });
      setEditingRequest(null);
      notify('Request updated.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const handleConvertRequest = async (req: ProjectRequestDoc) => {
    const projectId = makeSafeId('proj');
    const batch = writeBatch(db);
    const title = `${t.services.list[req.serviceType].title} — ${req.customerName}`.slice(
      0,
      LIMITS.titleMax,
    );

    batch.set(doc(db, 'projects', projectId), {
      id: projectId,
      customerId: req.customerId,
      customerName: req.customerName.slice(0, LIMITS.fullNameMax),
      requestId: req.id,
      title,
      serviceType: req.serviceType,
      status: 'discovery',
      progress: 10,
      dueDate: '',
      summary: req.description.slice(0, LIMITS.summaryMax),
      latestUpdate: 'Project opened from approved request.',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    batch.update(doc(db, 'projectRequests', req.id), {
      status: 'converted',
      adminNote: (req.adminNote || 'Converted to active project.').slice(0, LIMITS.adminNoteMax),
      updatedAt: serverTimestamp(),
    });

    try {
      await batch.commit();
      setTab('projects');
      notify('Converted request into active project.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `projects/${projectId}`);
    }
  };

  const handleCreateProject = async (e: FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.uid === newProjCustomerId);
    if (!cust || newProjTitle.trim().length < 3) return;
    const projectId = makeSafeId('proj');
    const path = `projects/${projectId}`;

    try {
      await setDoc(doc(db, 'projects', projectId), {
        id: projectId,
        customerId: cust.uid,
        customerName: cust.fullName.slice(0, LIMITS.fullNameMax),
        requestId: '',
        title: newProjTitle.trim().slice(0, LIMITS.titleMax),
        serviceType: newProjService,
        status: 'discovery',
        progress: 5,
        dueDate: newProjDue.trim().slice(0, LIMITS.dueDateMax),
        summary: newProjSummary.trim().slice(0, LIMITS.summaryMax),
        latestUpdate: 'Project created by DNS Creative.',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setShowNewProject(false);
      setNewProjTitle('');
      setNewProjDue('');
      setNewProjSummary('');
      notify('Project created.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    const path = `projects/${editingProject.id}`;
    try {
      await updateDoc(doc(db, 'projects', editingProject.id), {
        status: projStatusDraft,
        progress: Math.max(0, Math.min(100, Number(projProgressDraft) || 0)),
        dueDate: projDueDraft.trim().slice(0, LIMITS.dueDateMax),
        summary: projSummaryDraft.trim().slice(0, LIMITS.summaryMax),
        updatedAt: serverTimestamp(),
      });
      notify('Project saved.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const handlePostUpdate = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingProject || updMessage.trim().length < LIMITS.messageMin) return;
    const updateId = makeSafeId('upd');
    const cleanMsg = updMessage.trim().slice(0, LIMITS.messageMax);
    const cleanMilestone = updMilestone.trim().slice(0, LIMITS.milestoneMax);

    const batch = writeBatch(db);
    batch.set(doc(db, 'projects', editingProject.id, 'updates', updateId), {
      id: updateId,
      projectId: editingProject.id,
      authorId: user.uid,
      authorName: (user.displayName || user.email || 'DNS Creative Admin').slice(0, 100),
      milestone: cleanMilestone,
      message: cleanMsg,
      createdAt: serverTimestamp(),
    });
    batch.update(doc(db, 'projects', editingProject.id), {
      latestUpdate: (cleanMilestone ? `${cleanMilestone}: ${cleanMsg}` : cleanMsg).slice(
        0,
        LIMITS.latestUpdateMax,
      ),
      updatedAt: serverTimestamp(),
    });

    try {
      await batch.commit();
      setUpdMilestone('');
      setUpdMessage('');
      notify('Milestone update posted.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `projects/${editingProject.id}/updates/${updateId}`);
    }
  };

  const handleAddAdmin = async (e: FormEvent) => {
    e.preventDefault();
    const uid = newAdminUid.trim();
    const email = newAdminEmail.trim();
    if (!LIMITS.idPattern.test(uid) || email.length < 5) return;
    const path = `admins/${uid}`;
    try {
      await setDoc(doc(db, 'admins', uid), {
        uid,
        email: email.slice(0, LIMITS.emailMax),
        addedBy: user.uid,
        createdAt: serverTimestamp(),
      });
      setNewAdminUid('');
      setNewAdminEmail('');
      notify('Administrator granted access.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const handleRemoveAdmin = async (adminUid: string) => {
    try {
      await deleteDoc(doc(db, 'admins', adminUid));
      notify('Administrator removed.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `admins/${adminUid}`);
    }
  };

  const filteredRequests =
    reqFilter === 'all' ? requests : requests.filter((r) => r.status === reqFilter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-4 border-b border-[#262626] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#FF5A00]">
            <ShieldCheck className="h-4 w-4" />
            <span>Server-Verified Admin Access</span>
          </div>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#FAFAFA]">
            {t.admin.heading}
          </h1>
        </div>

        <div className="flex flex-wrap gap-6 font-mono text-xs tabular-nums text-[#A3A3A3]">
          <div>
            <span className="block text-xl font-bold text-[#FAFAFA]">{requests.length}</span>
            <span>{t.admin.requestsTab}</span>
          </div>
          <div>
            <span className="block text-xl font-bold text-[#FAFAFA]">{projects.length}</span>
            <span>{t.admin.projectsTab}</span>
          </div>
          <div>
            <span className="block text-xl font-bold text-[#FAFAFA]">{customers.length}</span>
            <span>{t.admin.customersTab}</span>
          </div>
        </div>
      </div>

      {feedback && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-200">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Primary tabs */}
      <div className="mt-6 flex flex-wrap gap-1 rounded-xl border border-[#262626] bg-[#141414] p-1">
        {(
          [
            { id: 'requests', label: t.admin.requestsTab },
            { id: 'projects', label: t.admin.projectsTab },
            { id: 'customers', label: t.admin.customersTab },
            { id: 'access', label: t.admin.accessTab },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`min-h-[40px] flex-1 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              tab === item.id ? 'bg-[#FF5A00] text-white' : 'text-[#A3A3A3] hover:text-[#FAFAFA]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {/* REQUESTS */}
        {tab === 'requests' && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setReqFilter('all')}
                className={`min-h-[36px] rounded-lg px-3 text-xs font-medium ${
                  reqFilter === 'all'
                    ? 'bg-[#FAFAFA] text-[#0A0A0A]'
                    : 'border border-[#262626] bg-[#141414] text-[#A3A3A3]'
                }`}
              >
                {t.admin.filterAll}
              </button>
              {REQ_STATUSES.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setReqFilter(st)}
                  className={`min-h-[36px] rounded-lg px-3 text-xs font-medium ${
                    reqFilter === st
                      ? 'bg-[#FF5A00] text-white'
                      : 'border border-[#262626] bg-[#141414] text-[#A3A3A3]'
                  }`}
                >
                  {t.statuses.request[st]}
                </button>
              ))}
            </div>

            {filteredRequests.length === 0 ? (
              <div className="rounded-2xl border border-[#262626] bg-[#141414] p-8 text-center text-sm text-[#A3A3A3]">
                No requests match this filter.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRequests.map((req) => (
                  <div
                    key={req.id}
                    className="rounded-2xl border border-[#262626] bg-[#141414] p-6"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#A3A3A3]">
                          <span className="font-semibold text-[#FAFAFA]">{req.customerName}</span>
                          <span aria-hidden="true">·</span>
                          <span>{req.phone}</span>
                          {req.email && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{req.email}</span>
                            </>
                          )}
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[#FF5A00]">
                          {t.services.list[req.serviceType]?.title}
                          {req.budget ? ` · ${req.budget}` : ''}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#FAFAFA]">
                        {t.statuses.request[req.status]}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#D4D4D4]">{req.description}</p>
                    {req.adminNote && (
                      <p className="mt-3 text-xs text-[#A3A3A3]">Note: {req.adminNote}</p>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingRequest(req);
                          setReqStatusDraft(req.status);
                          setReqNoteDraft(req.adminNote || '');
                        }}
                        className="min-h-[40px] rounded-xl border border-[#262626] bg-[#0A0A0A] px-4 text-xs font-semibold text-[#FAFAFA] hover:border-[#FF5A00]"
                      >
                        Update Status
                      </button>
                      {req.status !== 'converted' && (
                        <button
                          type="button"
                          onClick={() => void handleConvertRequest(req)}
                          className="min-h-[40px] rounded-xl bg-[#FF5A00] px-4 text-xs font-semibold text-white hover:bg-[#FF7024]"
                        >
                          {t.admin.convertBtn}
                        </button>
                      )}
                      <a
                        href={`https://wa.me/${req.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#262626] bg-[#0A0A0A] px-4 text-xs font-medium text-[#D4D4D4] hover:border-[#FAFAFA]/40"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PROJECTS */}
        {tab === 'projects' && (
          <div className="space-y-5">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  if (customers[0] && !newProjCustomerId) setNewProjCustomerId(customers[0].uid);
                  setShowNewProject(true);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF5A00] px-4 py-2 text-xs font-semibold text-white hover:bg-[#FF7024]"
              >
                <Plus className="h-4 w-4" />
                {t.admin.newProjectBtn}
              </button>
            </div>

            {projects.length === 0 ? (
              <div className="rounded-2xl border border-[#262626] bg-[#141414] p-8 text-center text-sm text-[#A3A3A3]">
                No projects yet. Convert an approved request or create one directly.
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="flex flex-col rounded-2xl border border-[#262626] bg-[#141414] p-6"
                  >
                    <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
                      <span>{proj.customerName}</span>
                      <span className="font-semibold text-[#FF5A00]">
                        {t.statuses.project[proj.status]}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-[#FAFAFA]">{proj.title}</h3>
                    <p className="mt-1 text-xs text-[#737373]">
                      {t.services.list[proj.serviceType]?.title}
                      {proj.dueDate ? ` · Due ${proj.dueDate}` : ''}
                    </p>
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-[#D4D4D4]">
                        <span>{t.portal.progressLabel}</span>
                        <span className="font-mono tabular-nums">{proj.progress}%</span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#262626]">
                        <div
                          className="h-full rounded-full bg-[#FF5A00]"
                          style={{ width: `${Math.max(0, Math.min(100, proj.progress))}%` }}
                        />
                      </div>
                    </div>
                    {proj.latestUpdate && (
                      <p className="mt-3 text-xs text-[#A3A3A3]">{proj.latestUpdate}</p>
                    )}
                    <div className="mt-5 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProject(proj);
                          setProjStatusDraft(proj.status);
                          setProjProgressDraft(proj.progress);
                          setProjDueDraft(proj.dueDate);
                          setProjSummaryDraft(proj.summary);
                        }}
                        className="min-h-[40px] rounded-xl bg-[#0A0A0A] px-4 text-xs font-semibold text-[#FAFAFA] border border-[#262626] hover:border-[#FF5A00]"
                      >
                        Manage & Post Update
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CUSTOMERS */}
        {tab === 'customers' && (
          <div className="overflow-x-auto rounded-2xl border border-[#262626] bg-[#141414]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#262626] text-xs text-[#A3A3A3]">
                  <th className="px-5 py-3.5 font-medium">Customer</th>
                  <th className="px-5 py-3.5 font-medium">Company</th>
                  <th className="px-5 py-3.5 font-medium">Phone</th>
                  <th className="px-5 py-3.5 font-medium">Lang</th>
                  <th className="px-5 py-3.5 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#262626]">
                {customers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-[#A3A3A3]">
                      No registered customer profiles yet.
                    </td>
                  </tr>
                ) : (
                  customers.map((c) => (
                    <tr key={c.uid} className="hover:bg-[#1C1C1C]">
                      <td className="px-5 py-4">
                        <div className="font-semibold text-[#FAFAFA]">{c.fullName}</div>
                        <div className="text-xs text-[#A3A3A3]">{c.email}</div>
                      </td>
                      <td className="px-5 py-4 text-[#D4D4D4]">{c.company || '—'}</td>
                      <td className="px-5 py-4 font-mono text-xs tabular-nums text-[#D4D4D4]">
                        {c.phone || '—'}
                      </td>
                      <td className="px-5 py-4 uppercase text-xs text-[#A3A3A3]">
                        {c.preferredLang}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <a
                            href={`mailto:${c.email}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#262626] text-[#D4D4D4] hover:border-[#FF5A00] hover:text-[#FF5A00]"
                            aria-label="Email customer"
                          >
                            <Mail className="h-4 w-4" />
                          </a>
                          {c.phone && (
                            <a
                              href={`tel:${c.phone}`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#262626] text-[#D4D4D4] hover:border-[#FF5A00] hover:text-[#FF5A00]"
                              aria-label="Call customer"
                            >
                              <Phone className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* ADMINS */}
        {tab === 'access' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <form
              onSubmit={(e) => void handleAddAdmin(e)}
              className="space-y-4 rounded-2xl border border-[#262626] bg-[#141414] p-6"
            >
              <h2 className="text-lg font-bold text-[#FAFAFA]">{t.admin.addAdminTitle}</h2>
              <p className="text-xs leading-relaxed text-[#A3A3A3]">
                The primary admin email is verified server-side. Add additional team admins by
                their Firebase Auth UID.
              </p>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                  {t.admin.adminUidLabel}
                </label>
                <input
                  type="text"
                  required
                  value={newAdminUid}
                  onChange={(e) => setNewAdminUid(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 font-mono text-xs text-[#FAFAFA] outline-none focus:border-[#FF5A00]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                  {t.admin.adminEmailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA] outline-none focus:border-[#FF5A00]"
                />
              </div>
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-[#FF5A00] px-5 text-xs font-semibold text-white hover:bg-[#FF7024]"
              >
                {t.admin.addAdminBtn}
              </button>
            </form>

            <div className="space-y-4 rounded-2xl border border-[#262626] bg-[#141414] p-6">
              <h2 className="text-lg font-bold text-[#FAFAFA]">Active Admin Allowlist</h2>
              <p className="text-xs text-[#A3A3A3]">
                Your UID: <span className="font-mono text-[#FAFAFA]">{user.uid}</span>
              </p>
              {admins.length === 0 ? (
                <p className="text-sm text-[#A3A3A3]">
                  Only the primary verified admin email currently has access.
                </p>
              ) : (
                <ul className="space-y-3">
                  {admins.map((a) => (
                    <li
                      key={a.uid}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#262626] bg-[#0A0A0A] px-4 py-3 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-[#FAFAFA]">{a.email}</div>
                        <div className="truncate font-mono text-[#737373]">{a.uid}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleRemoveAdmin(a.uid)}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#A3A3A3] hover:bg-red-500/10 hover:text-red-400"
                        aria-label={t.admin.removeAdmin}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Edit Request Modal */}
      {editingRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <form
            onSubmit={(e) => void handleUpdateRequest(e)}
            className="w-full max-w-md space-y-4 rounded-2xl border border-[#262626] bg-[#141414] p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#FAFAFA]">{editingRequest.customerName}</h2>
              <button
                type="button"
                onClick={() => setEditingRequest(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#A3A3A3] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                {t.admin.statusLabel}
              </label>
              <select
                value={reqStatusDraft}
                onChange={(e) => setReqStatusDraft(e.target.value as RequestStatus)}
                className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA]"
              >
                {REQ_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {t.statuses.request[st]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                {t.admin.noteLabel}
              </label>
              <textarea
                rows={3}
                maxLength={LIMITS.adminNoteMax}
                value={reqNoteDraft}
                onChange={(e) => setReqNoteDraft(e.target.value)}
                className="w-full rounded-xl border border-[#262626] bg-[#0A0A0A] p-3 text-sm text-[#FAFAFA]"
              />
            </div>
            <button
              type="submit"
              className="min-h-[44px] w-full rounded-xl bg-[#FF5A00] text-sm font-semibold text-white hover:bg-[#FF7024]"
            >
              {t.admin.saveChanges}
            </button>
          </form>
        </div>
      )}

      {/* New Project Modal */}
      {showNewProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <form
            onSubmit={(e) => void handleCreateProject(e)}
            className="w-full max-w-lg space-y-4 rounded-2xl border border-[#262626] bg-[#141414] p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#FAFAFA]">{t.admin.newProjectBtn}</h2>
              <button
                type="button"
                onClick={() => setShowNewProject(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#A3A3A3] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                {t.admin.customerSelectLabel}
              </label>
              <select
                required
                value={newProjCustomerId}
                onChange={(e) => setNewProjCustomerId(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA]"
              >
                {customers.length === 0 && <option value="">No registered customers yet</option>}
                {customers.map((c) => (
                  <option key={c.uid} value={c.uid}>
                    {c.fullName} ({c.email})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                {t.admin.titleLabel}
              </label>
              <input
                type="text"
                required
                minLength={3}
                maxLength={LIMITS.titleMax}
                value={newProjTitle}
                onChange={(e) => setNewProjTitle(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA]"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                  {t.request.serviceLabel}
                </label>
                <select
                  value={newProjService}
                  onChange={(e) => setNewProjService(e.target.value as ServiceType)}
                  className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA]"
                >
                  {SERVICE_KEYS.map((k) => (
                    <option key={k} value={k}>
                      {t.services.list[k].title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                  {t.admin.dueDateLabel}
                </label>
                <input
                  type="text"
                  maxLength={LIMITS.dueDateMax}
                  placeholder="2027-02-15"
                  value={newProjDue}
                  onChange={(e) => setNewProjDue(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA]"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                {t.admin.summaryLabel}
              </label>
              <textarea
                rows={3}
                maxLength={LIMITS.summaryMax}
                value={newProjSummary}
                onChange={(e) => setNewProjSummary(e.target.value)}
                className="w-full rounded-xl border border-[#262626] bg-[#0A0A0A] p-3 text-sm text-[#FAFAFA]"
              />
            </div>
            <button
              type="submit"
              disabled={!newProjCustomerId}
              className="min-h-[44px] w-full rounded-xl bg-[#FF5A00] text-sm font-semibold text-white hover:bg-[#FF7024] disabled:opacity-50"
            >
              {t.admin.newProjectBtn}
            </button>
          </form>
        </div>
      )}

      {/* Manage Project & Post Update Modal */}
      {editingProject && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-[#262626] bg-[#141414] p-6 sm:rounded-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#FF5A00]">{editingProject.customerName}</p>
                <h2 className="mt-1 text-xl font-bold text-[#FAFAFA]">{editingProject.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#A3A3A3] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={(e) => void handleSaveProject(e)} className="mt-5 space-y-4 border-b border-[#262626] pb-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                    {t.admin.statusLabel}
                  </label>
                  <select
                    value={projStatusDraft}
                    onChange={(e) => setProjStatusDraft(e.target.value as ProjectStatus)}
                    className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA]"
                  >
                    {PROJ_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {t.statuses.project[st]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                    {t.admin.dueDateLabel}
                  </label>
                  <input
                    type="text"
                    maxLength={LIMITS.dueDateMax}
                    value={projDueDraft}
                    onChange={(e) => setProjDueDraft(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA]"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-xs text-[#D4D4D4]">
                  <label>{t.admin.progressLabel}</label>
                  <span className="font-mono tabular-nums">{projProgressDraft}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={projProgressDraft}
                  onChange={(e) => setProjProgressDraft(Number(e.target.value))}
                  className="w-full accent-[#FF5A00]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                  {t.admin.summaryLabel}
                </label>
                <textarea
                  rows={2}
                  maxLength={LIMITS.summaryMax}
                  value={projSummaryDraft}
                  onChange={(e) => setProjSummaryDraft(e.target.value)}
                  className="w-full rounded-xl border border-[#262626] bg-[#0A0A0A] p-3 text-sm text-[#FAFAFA]"
                />
              </div>

              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-[#FAFAFA] px-5 text-xs font-semibold text-[#0A0A0A] hover:bg-[#E5E5E5]"
              >
                {t.admin.saveChanges}
              </button>
            </form>

            <form onSubmit={(e) => void handlePostUpdate(e)} className="mt-6 space-y-4">
              <h3 className="text-sm font-bold text-[#FAFAFA]">{t.admin.postUpdateBtn}</h3>
              <input
                type="text"
                maxLength={LIMITS.milestoneMax}
                placeholder={t.admin.milestoneLabel}
                value={updMilestone}
                onChange={(e) => setUpdMilestone(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#262626] bg-[#0A0A0A] px-3.5 text-sm text-[#FAFAFA]"
              />
              <textarea
                rows={3}
                required
                minLength={2}
                maxLength={LIMITS.messageMax}
                placeholder={t.admin.messageLabel}
                value={updMessage}
                onChange={(e) => setUpdMessage(e.target.value)}
                className="w-full rounded-xl border border-[#262626] bg-[#0A0A0A] p-3 text-sm text-[#FAFAFA]"
              />
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-[#FF5A00] px-5 text-xs font-semibold text-white hover:bg-[#FF7024]"
              >
                {t.admin.postUpdateBtn}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

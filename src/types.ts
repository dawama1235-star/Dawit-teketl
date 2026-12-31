export type LanguageCode = 'en' | 'am' | 'om';

export type ServiceType = 'website' | 'mobile' | 'design' | 'ai' | 'marketing';

export type RequestStatus = 'pending' | 'reviewing' | 'approved' | 'converted' | 'declined';

export type ProjectStatus =
  | 'discovery'
  | 'design'
  | 'development'
  | 'review'
  | 'completed'
  | 'on_hold';

export type AppRoute = 'home' | 'services' | 'request' | 'portal' | 'admin' | 'contact';

export interface CustomerProfile {
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  preferredLang: LanguageCode;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProjectRequestDoc {
  id: string;
  customerId: string;
  customerName: string;
  phone: string;
  email: string;
  serviceType: ServiceType;
  budget: string;
  description: string;
  status: RequestStatus;
  adminNote: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProjectDoc {
  id: string;
  customerId: string;
  customerName: string;
  requestId: string;
  title: string;
  serviceType: ServiceType;
  status: ProjectStatus;
  progress: number;
  dueDate: string;
  summary: string;
  latestUpdate: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProjectUpdateDoc {
  id: string;
  projectId: string;
  authorId: string;
  authorName: string;
  milestone: string;
  message: string;
  createdAt?: unknown;
}

export interface AdminDoc {
  uid: string;
  email: string;
  addedBy: string;
  createdAt?: unknown;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

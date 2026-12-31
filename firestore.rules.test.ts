/**
 * Security TDD verification matrix for DNS Creative Firestore rules.
 * Mirrors the "Dirty Dozen" attack payloads in security_spec.md.
 * Run against Firebase Local Emulator Suite when installed locally:
 *   npm install -D @firebase/rules-unit-testing vitest
 *   npx firebase emulators:exec --only firestore "npx vitest run firestore.rules.test.ts"
 */

export const dirtyDozenCases = [
  {
    id: 1,
    name: 'Privilege escalation on customer profile',
    path: '/customers/custA',
    operation: 'create',
    payload: {
      uid: 'custA',
      fullName: 'Test User',
      email: 'a@example.com',
      phone: '+251911000000',
      company: '',
      preferredLang: 'en',
      role: 'admin',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified admin email spoofing',
    path: '/projects',
    operation: 'list',
    auth: { uid: 'spoof', email: 'dawama1235@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Cross-customer project read',
    path: '/projects/projB',
    operation: 'get',
    auth: { uid: 'custA', email: 'a@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Blanket un-scoped list query on projectRequests',
    path: '/projectRequests',
    operation: 'list',
    auth: { uid: 'custA', email: 'a@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Self-approved project request creation',
    path: '/projectRequests/req1',
    operation: 'create',
    payload: { status: 'approved' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Customer mutating adminNote on request',
    path: '/projectRequests/req1',
    operation: 'update',
    payload: { adminNote: 'Approved by myself' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Identity spoofing customerId on request create',
    path: '/projectRequests/req2',
    operation: 'create',
    auth: { uid: 'custA', email_verified: true },
    payload: { customerId: 'custB' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Shadow field injection on project update',
    path: '/projects/proj1',
    operation: 'update',
    payload: { status: 'completed', shadowFlag: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Document ID poisoning (invalid characters / oversized)',
    path: '/projectRequests/bad$id!!',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Value poisoning progress > 100',
    path: '/projects/proj1',
    operation: 'update',
    payload: { progress: 999 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Client-forged createdAt timestamp',
    path: '/customers/custA',
    operation: 'create',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Orphaned project update on non-existent project',
    path: '/projects/nonexistent/updates/u1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
];

# DNS Creative — Firestore Security Specification

## 1. Data Invariants
1. **Default-Deny Catch-All**: Every path not explicitly matched is denied (`allow read, write: if false;`).
2. **Server-Enforced Admin Role**: Admin access requires either verified email matching `dawama1235@gmail.com` (`request.auth.token.email_verified == true`) OR existence of `/admins/{request.auth.uid}`. Client-supplied role fields are forbidden.
3. **Strict PII Isolation**: `/customers/{userId}` holds `email` and `phone` and is readable ONLY by `request.auth.uid == userId` or `isAdmin()`. Customers cannot list all customers.
4. **Customer Data Ownership**: `/projectRequests` and `/projects` enforce `resource.data.customerId == request.auth.uid || isAdmin()` on both `get` and `list`.
5. **Master Gate Subcollection**: `/projects/{projectId}/updates/{updateId}` validates parent `/projects/{projectId}` ownership via `get()` before granting reads and validates `exists()` on create.
6. **Temporal & Structural Integrity**: Every `createdAt` and `updatedAt` must equal `request.time`; every write passes a standalone `isValid[Entity]` helper enforcing `hasAll`/`hasOnly`, type checks, regex IDs, and `.size()` limits.
7. **Immutable Keys & Terminal Locking**: `uid`, `id`, `customerId`, `projectId`, and `createdAt` are immutable. Customers cannot modify `status` or `adminNote` on `projectRequests`, nor create/edit `projects` or `updates`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Privilege Escalation on Customer Profile**: `{ uid: "custA", role: "admin", ... }` -> DENIED (`hasOnly` blocks shadow `role` field).
2. **Email Spoofing Admin Bypass**: Token `{ email: "dawama1235@gmail.com", email_verified: false }` -> DENIED (`email_verified == true` required).
3. **Cross-Customer Project Read**: Customer A requests `get /projects/projB` owned by `custB` -> DENIED.
4. **Blanket List Query**: Customer A executes `list /projectRequests` without `where('customerId', '==', 'custA')` -> DENIED.
5. **Self-Approve Request Status**: Customer A creates `/projectRequests/req1` with `status: "approved"` -> DENIED (`status == 'pending'` enforced).
6. **Customer Mutating Admin Note**: Customer A updates `adminNote` on `/projectRequests/req1` -> DENIED (update is `isAdmin()` only).
7. **Identity Spoofing on Request**: Customer A creates `/projectRequests/req2` with `customerId: "custB"` -> DENIED.
8. **Shadow Field Injection on Update**: Admin updates `/projects/proj1` with extra key `{ status: "completed", secretFlag: true }` -> DENIED (`hasOnly` rejects ghost key).
9. **ID Poisoning**: Creating `/projectRequests/` with a 150-char ID or invalid characters `req$!@#` -> DENIED (`isValidId`).
10. **Value Poisoning**: Setting `progress: 999` or `description` > 2000 chars -> DENIED (`isValidProject` / `isValidProjectRequest`).
11. **Timestamp Forgery**: Creating a customer profile or request with client timestamp `createdAt: "2020-01-01"` -> DENIED (`== request.time`).
12. **Orphaned Subcollection Update**: Posting `/projects/nonexistent/updates/u1` -> DENIED (`exists(parent)` fails).

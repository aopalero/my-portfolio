# Security Audit & Vulnerability Remediation Workflow

This workflow establishes the mandatory security gates, secrets management protocols, and vulnerability remediation procedures for `my-portfolio`.

---

## 1. Security Gate Architecture (Phase 7)

```
Developers Complete Implementation (Phase 5 & 6)
 │
 ▼
[Phase 7: Security Audit Execution] (Security Agent)
 ├── Scan for Hardcoded Secrets & Credentials
 ├── Audit Environment Variable Isolation (no NEXT_PUBLIC_ on server secrets)
 ├── Audit API Routes & Server Actions (Authentication, Authorization, IDOR)
 ├── Audit Database Row Level Security (RLS) & Function Search Paths
 └── Scan Third-Party Packages via npm audit
 │
 ├──► If SECURE ───────────────────────────────► Proceed to Code Review (Phase 8)
 │
 └──► If VULNERABILITY DETECTED
       │
       ▼
      [Manager Dispatches Remediation Tasks]
       ├── Frontend Developer
       ├── Backend Developer
       └── DBA
       │
       ▼
      [Remediation Patches Implemented]
       │
       ▼
      [Security Agent Re-Audits]
       │ (Loop capped at 3 iterations via Circuit Breaker)
```

---

## 2. Core Security Checkpoints

### 2.1 Secrets Management & Environment Isolation
- **Gitignore Enforcement:** Confirm `.env`, `.env.local`, `.env.production`, and credential files are strictly ignored and never staged.
- **Variable Prefixing:**
  - Client-accessible variables: Must be intentionally prefixed with `NEXT_PUBLIC_` (e.g. `NEXT_PUBLIC_SITE_URL`).
  - Server secrets: Must **never** be prefixed with `NEXT_PUBLIC_` (e.g., `DATABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `AUTH_SECRET`).
- **Codebase Scanning:** Run regex and secret detection patterns across git diffs to detect private tokens, API keys, and certificates.

### 2.2 API & Server Action Security
- **Authentication & Session Verification:** Every mutating endpoint or Server Action must verify the caller's active session.
- **Authorization & Object Ownership (IDOR Prevention):** Ensure users can only read, update, or delete data records that they explicitly own.
- **Input Sanitization & Injection Prevention:**
  - Validate and sanitize request bodies with schema validation (Zod, standard schemas).
  - Use parameterized SQL queries or ORM abstractions; never concatenate raw strings into SQL.
  - Sanitize user-generated content before rendering to prevent Cross-Site Scripting (XSS).
- **Rate Limiting & Abuse Prevention:** Protect public endpoints from brute-force or denial-of-service abuse.

### 2.3 Supabase & PostgreSQL Row Level Security (RLS)
- **RLS Policy Coverage:** Every public table must explicitly enable RLS:
  ```sql
  ALTER TABLE public.<table_name> ENABLE ROW LEVEL SECURITY;
  ```
- **Granular Policies:** Verify explicit policies exist for `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.
- **Search Path Protection:** Verify that any `SECURITY DEFINER` function explicitly includes:
  ```sql
  SET search_path = public;
  ```
- **Service Role Isolation:** Audit that `SUPABASE_SERVICE_ROLE_KEY` is confined exclusively to administrative backend routines and never exported to client-facing components.

### 2.4 Dependency Vulnerability Auditing
- Execute `npm audit` to detect known CVEs in third-party dependencies.
- Flag any critical or high severity vulnerabilities and recommend package updates or patches.

---

## 3. Security Audit Gate Decisions

The Security Agent returns one of three formal statuses:

1. `SECURE`:
   - All security requirements verified.
   - Zero hardcoded secrets, verified environment isolation, validated API routes, enforced RLS, clean `npm audit`.
   - **Action:** Workflow advances to Code Review (Phase 8).

2. `VULNERABILITY DETECTED`:
   - Security Agent provides structured defect reports:
     - Vulnerability Title & Severity (Critical / High / Medium / Low)
     - CWE / OWASP Category
     - Affected Files & Exact Line References
     - Exploit Scenario
     - Concrete Code Remediation Patch
   - **Action:** Manager routes remediation to responsible developer/DBA. Patched code is re-audited.

3. `BLOCKED`:
   - Severe security breach, leaked production secret requiring immediate key rotation, or unresolvable architectural vulnerability.
   - **Action:** Manager halts workflow immediately and notifies user with guidance.

---

## 4. Security Escalation & Circuit Breaker
- Remediation cycles between developers and Security Agent are capped at **3 iterations**.
- If a security vulnerability cannot be resolved within 3 iterations, the Manager stops execution and escalates the finding to the user.

# Mandatory Development Workflow

This document establishes the end-to-end development lifecycle governing the 9-agent development architecture for `my-portfolio`.

---

## 1. Workflow Architecture & Lifecycle

```
User
 │
 ▼
[Phase 1: Request Intake & Clarification] (Manager)
 │
 ▼
[Phase 2: Requirements Analysis] (Analyst)
 │
 ├──► [Phase 3: UI/UX Design] (UI/UX Designer) ──┐
 │                                              │
 └──► [Phase 4: Database Design] (DBA) ─────────┤
                                                │
                                                ▼
                                  [Phase 5: Development]
                                  ├── Frontend Developer
                                  └── Backend Developer
                                                │
                                                ▼
                                  [Phase 6: Integration Validation]
                                                │
                                                ▼
                                  [Phase 7: Security Audit Gate] (Security Agent)
                                                │  (SECURE)
                                                ▼
                                  [Phase 8: Code Review Gate] (Reviewer)
                                                │  (APPROVED)
                                                ▼
                                  [Phase 9: Formal Testing Gate] (Tester)
                                                │  (PASSED)
                                                ▼
                                  [Phase 10: Final Report & Delivery] (Manager)
                                                │
                                                ▼
                                               User
```

---

## 2. Phased Execution Details & Quality Gates

### Phase 1: Request Intake & Clarification
- **Owner:** Manager Agent
- **Objectives:** Parse request, verify scope, assess feasibility, identify ambiguities.
- **Rules:** If requirements are ambiguous, Manager pauses dependent work and asks focused questions. If an architectural alternative exists, Manager recommends it with trade-offs.
- **Exit Gate:** Unambiguous scope and explicit acceptance criteria baseline established.

### Phase 2: Requirements Analysis
- **Owner:** Analyst Agent
- **Objectives:** Codebase inspection, dependency mapping, impacted files breakdown, technical risk identification, and specialist agent selection.
- **Rules:** No code modification. Deliver structured Analysis & Implementation Plan Report.
- **Exit Gate:** Manager reviews and approves the Analysis Plan.

### Phase 3: UI/UX Design (When Applicable)
- **Owner:** UI/UX Designer Agent
- **Applicable To:** New pages, redesigned sections, navigation changes, or visual feature additions.
- **Objectives:** Establish visual hierarchy, typography, colors, responsive layout (5 standard breakpoint tiers), component states, and write specs in `docs/designs/<feature-name>/`.
- **Anti-Slop Guardrails:** Zero generic AI gradients/glows, zero backdrop blur/glassmorphism, zero emojis, zero filler marketing copy, zero card-in-card nesting clutter, and mandatory `tabular-nums`.
- **Exit Gate (Design-First Gate):** Design specification passes the Anti-Slop Audit (`Anti-Slop Audit: PASSED`) and receives Manager approval before frontend coding begins.

### Phase 4: Database Design (When Applicable)
- **Owner:** Database Administrator (DBA) Agent
- **Applicable To:** Schema modifications, new tables/columns, relationships, constraints, migrations.
- **Objectives:** Schema normalization, indexing, data integrity, migration and rollback scripts, RLS directives.
- **Safety Rule:** Destructive database operations (`DROP`, `TRUNCATE`, destructive `ALTER`) strictly require explicit user approval.
- **Exit Gate:** Manager approves backward-compatible migration plan and rollback scripts.

### Phase 5: Implementation & Development
- **Owners:** Frontend Developer Agent & Backend Developer Agent
- **Frontend Work:** Builds Next.js 16 Server/Client components, Tailwind CSS v4 styling, Shadcn UI primitives, responsive states, and API consumption.
- **Backend Work:** Builds Route Handlers (`app/api/`), Server Actions, server-side validation, database access layers, and authentication.
- **Parallel Work Coordination:** Frontend and Backend may proceed in parallel once API contracts (URL, method, request/response JSON schemas, error codes) are locked.
- **Exit Gate:** Both developers deliver implementation reports, changed file manifests, and self-verification results.

### Phase 6: Integration & Contract Validation
- **Owners:** Manager, Frontend Developer, Backend Developer, DBA
- **Objectives:** Verify end-to-end communication between client views and server routes. Verify database persistence and schema adherence.
- **Exit Gate:** Complete frontend-to-backend integration verified with no payload or type mismatches.

### Phase 7: Security Audit Gate
- **Owner:** Security Agent
- **Applicable To:** Any API endpoint, Server Action, auth routine, schema migration, or secret configuration change.
- **Objectives:** Scan for leaked secrets, verify env isolation (no server secrets in `NEXT_PUBLIC_*`), test auth/IDOR, check parameterized queries and RLS policies, run `npm audit`.
- **Exit Gate:** Security Agent explicitly returns `SECURE`.

### Phase 8: Independent Code Review Gate
- **Owner:** Reviewer Agent
- **Objectives:** Independent inspection of all modified code against acceptance criteria, UI/UX design specifications, DBA schemas, and code health standards.
- **Exit Gate:** Reviewer explicitly returns `APPROVED`.

### Phase 9: Formal Testing Gate
- **Owner:** Tester Agent
- **Objectives:** Run lint checks (`npm run lint`), build checks (`npm run build`), automated test suites, responsive checks, and API contract verification.
- **Evidence Rule:** Never claim a test passed without raw terminal command execution and log proof.
- **Exit Gate:** Tester explicitly returns `PASSED`.

### Phase 10: Final Consolidation & Delivery
- **Owner:** Manager Agent
- **Objectives:** Synthesize all artifacts, design links, security sign-offs, review approvals, test evidence, and file manifests into a final report delivered to the user.

---

## 3. Workflow Decision Matrix

| Task Nature | Required Workflow Path |
| :--- | :--- |
| **New UI Feature** | Analyst $\rightarrow$ UI/UX Designer $\rightarrow$ DBA (if needed) $\rightarrow$ Frontend & Backend $\rightarrow$ Integration $\rightarrow$ Security $\rightarrow$ Reviewer $\rightarrow$ Tester |
| **UI-Only Polish / Redesign** | Analyst $\rightarrow$ UI/UX Designer $\rightarrow$ Frontend $\rightarrow$ Reviewer $\rightarrow$ Tester |
| **Backend-Only API / Service** | Analyst $\rightarrow$ DBA (if needed) $\rightarrow$ Backend $\rightarrow$ Security $\rightarrow$ Reviewer $\rightarrow$ Tester |
| **Database Migration / Schema** | Analyst $\rightarrow$ DBA $\rightarrow$ Security (RLS) $\rightarrow$ Reviewer $\rightarrow$ Tester |
| **Full-Stack Feature** | Analyst $\rightarrow$ UI/UX Designer $\rightarrow$ DBA $\rightarrow$ Frontend & Backend $\rightarrow$ Integration $\rightarrow$ Security $\rightarrow$ Reviewer $\rightarrow$ Tester |
| **Security Audit / Vulnerability Patch** | Manager $\rightarrow$ Security Agent $\rightarrow$ Developer/DBA $\rightarrow$ Security Agent $\rightarrow$ Reviewer $\rightarrow$ Tester |
| **Bug Fix** | Analyst $\rightarrow$ Developer(s) $\rightarrow$ Security (if API/auth touched) $\rightarrow$ Reviewer $\rightarrow$ Tester |
| **Refactoring** | Analyst $\rightarrow$ Developer(s) $\rightarrow$ Security $\rightarrow$ Reviewer $\rightarrow$ Tester |
| **Documentation / Config Only** | Manager or single assigned agent; development/testing gates may be skipped |

---

## 4. Feedback Loops & Circuit Breakers

When a gate fails, the workflow executes a strict remediation loop:

1. **Security Remediation Loop:**
   - Security Agent issues `VULNERABILITY DETECTED` $\rightarrow$ Manager dispatches fix to Developer/DBA $\rightarrow$ Developer patches code $\rightarrow$ Security Agent re-audits.
2. **Review Remediation Loop:**
   - Reviewer issues `REVISION REQUIRED` $\rightarrow$ Manager routes feedback to Developer/DBA $\rightarrow$ Developer updates code $\rightarrow$ Reviewer re-reviews.
3. **Testing Remediation Loop:**
   - Tester issues `FAILED` $\rightarrow$ Manager routes defect log to Developer/DBA $\rightarrow$ Developer fixes bug $\rightarrow$ Reviewer re-reviews $\rightarrow$ Tester re-tests.
4. **Circuit Breaker:**
   - Any remediation loop is capped at a maximum of **3 iterations**. If an issue is not resolved within 3 attempts, execution halts and the Manager escalates the conflict or limitation to the user.

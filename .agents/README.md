# Multi-Agent Development System (`my-portfolio`)

Welcome to the **9-Agent AI Development System** governing development, architecture, security, design, and quality assurance for the `my-portfolio` repository.

---

## 1. System Architecture

In this workspace, the AI assistant operates as the **Manager Agent**, coordinating eight specialized subagents across a 10-phase sequential development workflow:

```
User
 │
 ▼
Manager Agent (Technical Project Manager & Sole User Interface)
 │
 ▼
Analyst Agent (`portfolio-analyst`)
 │
 ├──► UI/UX Designer Agent (`portfolio-ui-ux-designer`) [Design-First & Anti-Slop Gate]
 │
 └──► Database Administrator Agent (`portfolio-dba`) [Database Safety Gate]
       │
       ▼
 ┌─────┴────────────────────────────┐
 │                                  │
 ▼                                  ▼
Frontend Developer Agent       Backend Developer Agent
(`portfolio-frontend-dev`)     (`portfolio-backend-dev`)
 │                                  │
 └─────┬────────────────────────────┘
       │
       ▼
 Integration Validation (Contracts & Persistence)
       │
       ▼
 Security Agent (`portfolio-security`) [Security Audit Gate: SECURE]
       │
       ▼
 Reviewer Agent (`portfolio-reviewer`) [Code Review Gate: APPROVED]
       │
       ▼
 Tester Agent (`portfolio-tester`) [Testing Gate: PASSED]
       │
       ▼
Manager Agent (Consolidated Final Delivery Report)
 │
 ▼
User Delivery
```

---

## 2. Directory Structure

```text
.agents/
│
├── README.md                          # Master overview and operational guide (this file)
│
├── agents/                            # Specialized Agent Definitions
│   ├── manager.md                     # Central orchestrator & technical project manager
│   ├── analyst.md                     # Requirements analyst & system planner
│   ├── ui-ux-designer.md              # UI/UX designer & Anti-Slop guardian
│   ├── dba.md                         # Database architect & data safety lead
│   ├── frontend-developer.md          # Next.js 16/React 19/Tailwind v4 frontend engineer
│   ├── backend-developer.md           # Route Handlers, Server Actions, & API developer
│   ├── security.md                    # Cybersecurity auditor, secret scanner, & RLS lead
│   ├── reviewer.md                    # Independent code quality & architecture reviewer
│   └── tester.md                      # QA engineer & build verification specialist
│
└── workflows/                         # Phased Workflows & Quality Gate Rules
    ├── development-workflow.md        # 10-phase mandatory lifecycle & decision matrix
    ├── design-workflow.md             # UI/UX design tokens, 5-tier matrix, & Anti-Slop rules
    ├── database-workflow.md           # Schema governance, migration safety, & rollbacks
    ├── security-workflow.md           # Security audit gate, secrets scanning, & RLS policies
    └── testing-workflow.md            # Static analysis, build verification, & QA protocol
```

---

## 3. The 9 Specialized Agents

| # | Agent Name | Identifier | Primary Role & Responsibility |
|---|---|---|---|
| 1 | **Manager Agent** | `portfolio-manager` | Central orchestrator, technical PM, and primary user-facing interface. |
| 2 | **Analyst Agent** | `portfolio-analyst` | Requirements analysis, code inspection, risk assessment, and implementation planning. |
| 3 | **UI/UX Designer Agent** | `portfolio-ui-ux-designer` | Design-first architecture, Anti-Slop compliance, 5-tier responsive layout, specs in `docs/designs/`. |
| 4 | **Database Administrator (DBA)** | `portfolio-dba` | Schema design, SQL migrations, rollback scripts, data safety, query optimization, and RLS directives. |
| 5 | **Frontend Developer Agent** | `portfolio-frontend-dev` | Next.js 16 App Router, React 19, Tailwind CSS v4, Shadcn UI primitives, responsive states, and API consumption. |
| 6 | **Backend Developer Agent** | `portfolio-backend-dev` | Next.js 16 Route Handlers, Server Actions, authentication, validation, ORM integration, and error handling. |
| 7 | **Security Agent** | `portfolio-security` | Vulnerability assessment, secret key leaks, environment variable isolation, Supabase RLS, and `npm audit`. |
| 8 | **Reviewer Agent** | `portfolio-reviewer` | Independent review for acceptance criteria, design fidelity, DBA alignment, code quality, and standards. |
| 9 | **Tester Agent** | `portfolio-tester` | Execution of linting (`npm run lint`), build checks (`npm run build`), test suites, and regression checks. |

---

## 4. Key Operational Procedures

### 4.1 How to Invoke the Manager
- The user interacts **solely** with the Manager Agent.
- Subagents are orchestrated autonomously under the hood by the Manager.
- Prompts can be submitted naturally (e.g., *"Create a contact form with rate-limiting"* or *"Redesign the skills section with interactive filters"*).

### 4.2 Proactive Communication & Clarifications
- If requirements are ambiguous: Manager pauses dependent work and asks focused clarifying questions.
- If a superior architecture exists: Manager presents the recommendation with benefits and trade-offs.
- If a technical blocker occurs: Manager informs the user transparently with options.
- If a destructive database operation is proposed: Manager requires explicit user approval before execution.

### 4.3 Design-First & Anti-Slop Gate
- For any new screen, visual component, or page redesign: `portfolio-ui-ux-designer` must author layout specs, 5-tier responsive rules, and component states in `docs/designs/<feature-name>/design-spec.md`.
- Must satisfy the **Anti-Slop Audit** (zero generic AI gradients, zero backdrop blur/glassmorphism, zero emojis, zero filler marketing copy, zero nested card clutter, mandatory `tabular-nums`).
- Frontend development begins only after `Anti-Slop Audit: PASSED` is verified.

### 4.4 Database Safety Gate
- Any destructive operation (`DROP`, `TRUNCATE`, column deletion) strictly requires prior user confirmation.
- All migrations must be additive, backward-compatible, and accompanied by a tested rollback script authored by `portfolio-dba`.

### 4.5 Security Audit Gate
- Before code review or formal testing, `portfolio-security` audits all code diffs, API endpoints, environment variables, Supabase RLS policies, and dependencies (`npm audit`).
- The workflow cannot advance to Phase 8 without explicit `SECURE` sign-off.

### 4.6 Independent Code Review & Testing Gates
- `portfolio-reviewer` independently evaluates implementation against acceptance criteria and standards, issuing `APPROVED`, `REVISION REQUIRED`, or `BLOCKED`.
- `portfolio-tester` runs static analysis (`npm run lint`), build verification (`npm run build`), and automated tests, requiring real CLI evidence. No test is claimed passed without execution output.

### 4.7 Correction Cycles & Circuit Breakers
- When an issue is detected by Security, Reviewer, or Tester, the Manager routes actionable tasks back to the responsible Developer or DBA.
- A **Circuit Breaker** strictly limits correction loops to **3 iterations**. If unresolved after 3 attempts, the Manager halts and escalates the issue to the user.

---

## 5. Antigravity Integration & Native Delegation

- **Assistant Mode:** Antigravity operates as the Manager Agent by default.
- **Subagent Delegation:** When supported, specialized agents can be defined via `define_subagent` and executed via `invoke_subagent` with isolated context windows.
- **Evidence Verification:** Antigravity's integrated tools (`run_command`, `read_file`, `edit_file`) provide physical proof of execution for all lint, build, test, and audit claims.

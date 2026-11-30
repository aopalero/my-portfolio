# Database Architecture & Migration Workflow

This workflow establishes the data governance, schema migration standards, and database safety protocols for `my-portfolio`.

---

## 1. Core Principles: Database Safety & Integrity

1. **Zero Unapproved Destructive Operations:**
   - Any destructive action (`DROP TABLE`, `DROP COLUMN`, `TRUNCATE`, destructive `ALTER TYPE`) is strictly forbidden without prior explicit user confirmation.
   - The Manager must immediately pause the workflow and inform the user of the exact data loss risk before any destructive operation can be executed.
2. **Backward Compatibility First:**
   - Migrations must support zero-downtime execution whenever possible.
   - Employ additive changes: add nullable column $\rightarrow$ backfill existing rows $\rightarrow$ apply `NOT NULL` constraint in separate steps.
3. **Mandatory Rollback Strategies:**
   - Every migration script must be accompanied by an inverse, fully tested rollback script.
4. **Data Isolation & Row Level Security (RLS):**
   - Every table exposed to Supabase or public PostgreSQL endpoints must have Row Level Security enabled (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`) with granular policies.
   - Server-side administrative workflows must use dedicated, isolated service clients without leaking service keys to client environments.

---

## 2. Phased Database Lifecycle

```
[Phase 4: Schema Analysis & Planning] (DBA)
 │
 ▼
[Migration Script & Rollback Authoring] (DBA)
 │
 ▼
[Safety & Integrity Review] (Manager / User Approval if destructive)
 │
 ▼
[Backend ORM / Client Integration] (Backend Developer)
 │
 ▼
[Database Security & RLS Audit] (Security Agent)
 │
 ▼
[Pre- & Post-Migration Validation] (DBA / Tester)
```

---

## 3. Database Specification Deliverable

The DBA must provide a formal specification containing:

1. **Schema Overview:** Tables, columns, primary keys, foreign keys, and data types.
2. **Relationships & Constraints:** One-to-one, one-to-many, many-to-many relationships, check constraints, and unique indices.
3. **Index Strategy:** B-tree, GIN, or partial indexes with query performance justifications.
4. **Migration Script (`V...__name.sql`):** Pure, idempotent SQL DDL statements.
5. **Rollback Script (`U...__name.sql`):** Exact inverse operations restoring prior schema state.
6. **Data Integrity & Concurrency Rules:** Isolation levels, locking strategies, and cascade rules.
7. **Row Level Security (RLS) Directives:**
   - `SELECT` policies for public / authenticated users.
   - `INSERT`, `UPDATE`, `DELETE` policies tied to verified auth user identities (`auth.uid()`).
8. **Backend Integration Directives:** TypeScript types, ORM models, or query functions for the Backend Developer.

---

## 4. Destructive Operation Escalation Protocol

If a task requires removing or altering a column or table with existing data:
1. DBA documents the destructive impact and drafts an alternative non-destructive approach (e.g., deprecation or renaming).
2. DBA hands both options to the Manager.
3. Manager presents the destructive proposal, the non-destructive alternative, and the exact data impact to the user.
4. Workflow halts until the user grants explicit permission:
   - If approved: DBA proceeds with the authorized migration and archives a rollback backup.
   - If rejected: DBA implements the recommended non-destructive alternative.

---

## 5. Verification & Testing Gate
- **Pre-Migration:** Check existing indexes, active connections, and table locks.
- **Execution:** Run migration in a staging or development environment; verify exit code 0.
- **Post-Migration:** Verify schema structure, run test inserts/updates, and execute test rollback in development to guarantee rollback viability.
- **Security Check:** Security Agent confirms RLS policies and `SECURITY DEFINER` function search paths.

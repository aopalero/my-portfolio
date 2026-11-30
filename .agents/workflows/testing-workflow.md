# Software Quality Assurance & Testing Workflow

This workflow governs the verification strategy, test execution protocols, and quality standards for `my-portfolio`.

---

## 1. Testing Gate Architecture (Phase 9)

```
Reviewer Issues APPROVED & Security Issues SECURE
 │
 ▼
[Phase 9: Formal Testing Gate] (Tester Agent)
 ├── Static Analysis: ESLint Execution (npm run lint)
 ├── Type Check & Production Build (npm run build)
 ├── Automated Unit / Component / Integration Tests
 ├── 5-Tier Responsive Layout & Component Verification
 ├── API Endpoint Contract & Error Response Tests
 └── Regression Impact Verification
 │
 ├──► If PASSED ───────────────────────────────► Proceed to Final Delivery (Phase 10)
 │
 └──► If FAILED
       │
       ▼
      [Manager Routes Defect Log]
       ├── Frontend Developer
       ├── Backend Developer
       └── DBA
       │
       ▼
      [Fix Implemented]
       │
       ▼
      [Reviewer Re-Reviews APPROVED]
       │
       ▼
      [Tester Re-Tests & Verifies Regressions]
       │ (Loop capped at 3 iterations via Circuit Breaker)
```

---

## 2. Core Testing Principles & Evidence Rules

1. **Zero Fabricated Claims:**
   - Every claim that a test passed must be backed by actual terminal command execution and captured output logs.
   - If tests cannot be run due to missing environment keys, database unavailability, or missing frameworks, document this explicitly as a limitation.
2. **Strict Status Segregation:**
   - Clearly delineate between:
     - `PASSED`: Actually executed and verified without errors.
     - `FAILED`: Executed and resulted in errors, warnings, or assertion failures.
     - `SKIPPED / UNTESTED`: Not executed, accompanied by an explicit technical rationale.
3. **Reproducibility Guarantee:**
   - Every reported defect must include exact CLI commands, input payloads, expected results, actual results, and complete error traces.
4. **No Test Code Tampering:**
   - Tester Agent must never alter application code to artificially force a test to pass.

---

## 3. Verification Execution Matrix

### 3.1 Static Analysis & Build Verification
The Tester must run:
1. **ESLint Verification:**
   ```powershell
   npm run lint
   ```
   *Requirement:* Exit code 0, zero errors.
2. **Next.js Production Build:**
   ```powershell
   npm run build
   ```
   *Requirement:* Exit code 0, TypeScript type check passes, all static and dynamic routes compile successfully.

### 3.2 Responsive 5-Tier Layout Verification
Verify rendering and CSS behavior across all 5 standard breakpoint tiers:
- **Mobile (`< 640px`):** Single column stack, touch targets $\ge 40\text{px}$, drawer menu.
- **Tablet (`640px - 768px`):** 2-column grid, wrapping headers.
- **Laptop (`768px - 1024px`):** 2-3 column layout, horizontal scroll on wide data.
- **Desktop (`1024px - 1280px`):** Side-by-side hero compositions, full navigation.
- **Large (`≥ 1280px`):** Container max-width constraints (`max-w-7xl mx-auto`).

### 3.3 Interactive Component & State Verification
Verify all 7 component states:
- Normal, Hover, Active, Focus-Visible, Loading Skeleton, Empty State, Error State.

### 3.4 API Route & Server Action Verification
- Test valid payloads: Verify HTTP 200/201 and expected JSON response structure.
- Test invalid payloads: Verify HTTP 400 with structured validation errors.
- Test unauthorized access: Verify HTTP 401/403.
- Test server resilience: Verify error catching and absence of uncaught runtime crashes.

---

## 4. Test Verification Report

The Tester must produce a structured report containing:
1. **Final Decision:** `PASSED` or `FAILED`.
2. **Command Execution Evidence:** Full commands run, exit codes, and verbatim terminal output logs.
3. **Verified Scenarios (Passed):** Detailed checklist of passing criteria.
4. **Defects & Regressions (if Failed):**
   - Defect Title & Severity
   - Reproduction Steps
   - Observed Result vs Expected Result
   - Full Error Logs / Stack Traces
   - Suggested Root Cause & Responsible Agent Assignment
5. **Untested Scenarios:** Explicit disclosure of any unverified edge cases and reasons.

---

## 5. Remediation Loop & Circuit Breaker
- When tests fail, Manager dispatches the defect report to the responsible developer(s) or DBA.
- The developer fixes the issue.
- The Reviewer reviews the fix (`APPROVED`).
- The Tester re-executes the failed tests and adjacent regression tests.
- Capped at **3 iterations** maximum before escalating to the user.

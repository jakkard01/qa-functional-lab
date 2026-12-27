# Functional QA Lab | Gerardo Fuentes

A personal practice case study: checkout testing, defect reporting, boundary-value analysis and independent verification. Not a client engagement.

## What this demonstrates

- Functional test design against documented requirements.
- Positive, negative and boundary cases; clear expected and actual results.
- Browser-based testing with Playwright and isolated copies.
- AI-assisted implementation with human supervision and independent test execution.

## Case 1 — Shipping threshold

**Requirement:** free shipping from €80.00 inclusive; below that threshold, €6.90.

**Defect:** the original comparison excluded orders of exactly €80.00. The reviewed patch changed only the comparison from `>` to `>=`.

| Input (cents) | Expected shipping | Original | Corrected |
|---:|---:|---:|---:|
| 7999 | 690 | 690 | 690 |
| 8000 | 0 | 690 | 0 |
| 8001 | 0 | 0 | 0 |

The original practice audit (21 December 2026) recorded three passing independent tests after the patch and checked that the original test file remained unchanged. This demonstrated a fix in an isolated copy, not a production release.

### Reproduce the boundary check

Node.js 20+; no npm dependencies, accounts or external services.

```bash
node --test shipping.test.cjs
```

This small public reproduction is based on the observed original function and its reviewed diff. The test file is newly written for this demonstration, not the original private test file. It checks both the historical defect and the corrected rule.

- [Public reproduction test run](evidence/public-reproduction-test.txt)
- [Historical audit excerpt](evidence/shipping-audit.md)
- [Checkout email retest summary](evidence/email-retest.md)

## Case 2 — Checkout email validation

A separate browser retest on 23 December 2026 recorded six email cases: 3 PASS, 2 FAIL and 1 observation. The report distinguishes browser/HTML validity from business acceptance criteria. The original staging app and browser captures remain private; the public summary is not a runnable copy of the full portal.

## My role

I supervised the exercises, set the scope and acceptance criteria, reviewed the evidence and made decisions on defects and retests. AI assisted analysis, implementation and execution. This is practical project work, not claimed employment as a QA engineer.

The checkout case remains open overall: the follow-up regression suite has not been executed in this public reproduction.

[Portfolio](https://www.gerardobuilds.com) · [LinkedIn](https://www.linkedin.com/in/gerardo-fuentes-tech/)

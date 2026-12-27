# Functional checkout — email validation retest

Historical browser testing with Playwright, 23 December 2026. This is a sanitized summary of the archived evidence review, not a newly executed browser run. The full staging app, original logs and screenshots are not included.

| Test input (fictional) | Recorded verdict |
|---|---|
| Empty | PASS |
| correo-invalido | PASS |
| a@ | FAIL |
| a@b | OBSERVATION |
| a@@b.com | FAIL |
| qa@example.com | PASS |

Three passed, two failed, one observation. The last is not counted as either a pass or a fail; business, browser and HTML validity can differ. The quality of feedback to users must also be assessed independently of whether a submission is rejected.

**Next tests:** empty cart; blank, eight-digit, ten-digit, alphanumeric and valid phone; blank, past, current and future date; terms accepted or not accepted. Twelve cases were prepared on 25 December; they are not reported as executed here.

**Overall status:** revision required. No claim of complete regression or customer sign-off.

---
name: fix-issue
description: Diagnose and fix a reported bug or failing behavior in this repository. Use when asked to investigate, troubleshoot, or fix an issue.
---

# Fix an issue

1. **Understand:** inspect the report and relevant code; establish expected versus actual behavior. Reproduce when feasible, otherwise state what cannot be reproduced.
2. **Trace:** follow the real execution path and check likely causes such as state ownership, async timing, validation, type mismatches, stale cache, permissions, and error handling.
3. **Plan:** identify the root cause and smallest safe correction. Ask before broad or risky changes.
4. **Fix:** change the root cause, not merely the visible symptom. Preserve unrelated behavior.
5. **Verify:** run focused tests and relevant lint/type/framework checks. Add regression coverage when appropriate.
6. **Report:** summarize root cause, files changed, verification evidence, and remaining uncertainty.

Do not claim reproduction or test success without evidence. Do not expand into unrelated cleanup.

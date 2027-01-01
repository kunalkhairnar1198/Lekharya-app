---
description: Diagnose and fix a bug
argument-hint: "[description or issue link]"
---

Fix this issue: $ARGUMENTS

1. **Understand** — reproduce or clearly state the expected vs. actual behavior
2. **Diagnose** — check the common root causes first (state management,
   async timing, type mismatches, stale cache) before assuming something exotic
3. **Fix** — the smallest change that correctly addresses the root cause,
   not just the symptom
4. **Verify** — run relevant tests/lint; if none exist, say so

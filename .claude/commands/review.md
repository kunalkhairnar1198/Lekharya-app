---
description: Code-review checklist pass on a path
argument-hint: "[path]"
---

Review $ARGUMENTS against this checklist:

- [ ] TypeScript safety (no stray `any`, explicit return types)
- [ ] Props interfaces defined and used correctly
- [ ] `undefined`/`null` handled where lookups can fail
- [ ] No dead code or leftover console.logs
- [ ] Naming matches project conventions
- [ ] Nothing that silently swallows errors

Report findings as a short list — file:line, issue, suggested fix. Skip
nitpicks unless asked.

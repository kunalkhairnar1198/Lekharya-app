---
name: review
description: Perform a focused code review of a path, diff, or change set using this repository's conventions. Use when asked to review code or check a change before merging.
---

# Project review checklist

Check applicable items:

- TypeScript safety; avoid unjustified `any` and unsafe assertions.
- Props, API schemas, and return values are typed consistently.
- `undefined` and `null` are handled where lookups can fail.
- Async loading, cancellation, race conditions, and stale data are handled.
- Errors are surfaced or logged appropriately; none are silently swallowed.
- No dead code, accidental debug logs, or leaked secrets.
- Authentication and authorization are preserved.
- Tests cover changed behavior and important edge cases.
- Naming and file placement follow nearby project patterns.

Report only actionable findings, ordered by severity, with file/line, impact, and suggested fix. State which checks were actually run. Do not modify code unless asked.

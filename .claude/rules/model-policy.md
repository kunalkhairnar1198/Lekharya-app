# Model usage policy

- Default to **Sonnet** for implementation tasks (components, bug fixes,
  routine refactors)
- Before invoking **Opus**-tier work (architecture decisions, security
  review, large multi-file refactors), tell me what you're about to do and
  why it needs the stronger model — don't switch silently
- Use **Haiku** for mechanical, low-risk tasks (renames, formatting checks,
  boilerplate scaffolding) when you identify them as safe to delegate
- Pin a model per agent/command in its own frontmatter (`model: opus`,
  `model: haiku`) rather than changing the project default in `settings.json`

## Context window
- If context is filling up but the current task is still relevant, suggest
  `/compact` rather than letting responses degrade
- If the task has genuinely changed and old context is no longer relevant,
  suggest `/clear` for a fresh start
- Never trigger either automatically — these are my calls, flag it and wait

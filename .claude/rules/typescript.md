---
paths: ["**/*.ts", "**/*.tsx"]
---

# TypeScript rules

- No `any` without a comment explaining why it's unavoidable
- No unexplained `@ts-ignore` — leave a one-line reason above it
- Explicit return types on exported functions
- `interface` for object shapes that might be extended, `type` for unions/aliases
- String-literal unions over `enum`
- Named imports/exports only (no default exports)
- Handle the `undefined` case from `.find()`, `.get()`, etc. — don't assume presence

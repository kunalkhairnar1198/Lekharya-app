---
name: react-structure-refactor
description: Plan and carry out a React codebase migration from a type-based folder layout to a feature-based or vertical-slice structure. Use when asked to reorganize React folders or clean up feature ownership.
---

# React structure refactor

## Before changing files

- Inspect the complete relevant source tree, import aliases, route setup, tests, build configuration, and barrel exports.
- Identify feature ownership, shared components, shared hooks, utilities, and cross-feature dependencies.
- Propose the target structure and a staged move plan. Wait for approval before a broad multi-file move.

## During the refactor

- Prefer moving files over rewriting implementation; preserve runtime behavior.
- Move one feature at a time.
- Update imports, aliases, tests, stories, lazy imports, and route references after each move.
- Keep genuinely shared code in a shared/common area rather than assigning it arbitrarily to one feature.
- Avoid unrelated API or visual changes.

## Verification

- After each feature move, run the available type check, lint, and focused tests/build.
- Search for stale imports and references to old paths.
- Finish with a summary of moved files, any behavior changes, checks run, and unresolved dependencies.

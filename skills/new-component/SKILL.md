---
name: new-component
description: Create a React component or page that follows this repository's existing architecture, design system, and TypeScript conventions. Use when asked to scaffold or implement a new UI component or page.
---

# Create a component or page

1. Inspect the project structure and find the closest existing component/page example.
2. Confirm whether the request is a reusable component, feature component, route, or page; ask if this materially changes placement and is unclear.
3. Reuse existing UI primitives, design tokens, hooks, API clients, and state-management patterns.
4. Define typed props and explicit loading, empty, error, and success states when relevant.
5. Keep accessibility, responsive behavior, and existing styling conventions.
6. Add focused tests when the project has a test setup.
7. Run the relevant formatter, lint, type check, and tests.

Do not introduce a new UI library or state-management dependency without explaining why and obtaining approval.

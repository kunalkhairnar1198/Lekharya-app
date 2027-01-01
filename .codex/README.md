# Codex project configuration

Project-wide instructions are in the repository-root `AGENTS.md`; source-specific rules are in `src/AGENTS.md`. Reusable Codex workflows are in `.agents/skills/`, the repository-local skill directory Codex can discover.

This directory is reserved for optional Codex-specific configuration that is not already handled by `AGENTS.md` or `.agents/skills/`. Do not copy Claude Code settings or hooks here: Codex has separate user and project configuration formats, which vary by Codex surface and version. Check the current [Codex configuration reference](https://developers.openai.com/codex/config-reference) before adding settings or hooks.

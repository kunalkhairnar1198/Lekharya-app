#!/usr/bin/env bash
# PreToolUse hook: warns (does not block) when session context usage crosses
# a threshold, suggesting /compact. Never forces /clear — clearing context
# is a deliberate, destructive action the developer should trigger themselves.
#
# Reads hook event JSON from stdin. Claude Code passes token/context usage
# info in the event payload; field names may vary by version — adjust the
# jq path below to match what your Claude Code version actually sends
# (check with: claude --debug, or inspect a sample event payload).

set -euo pipefail

THRESHOLD_PERCENT=80

INPUT="$(cat)"

# Best-effort extraction; falls through silently if the field isn't present
USAGE_PERCENT=$(echo "$INPUT" | jq -r '.context.usagePercent // empty' 2>/dev/null || true)

if [ -n "${USAGE_PERCENT:-}" ] && [ "$USAGE_PERCENT" -ge "$THRESHOLD_PERCENT" ] 2>/dev/null; then
  echo "Context usage is at ${USAGE_PERCENT}% — consider running /compact to free up space, or /clear if this task is done." >&2
fi

# Always allow the tool call through — this hook only warns
exit 0

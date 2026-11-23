# Progress (main checkout)

Update at every clock-out (see `AGENTS.md`). Feature work in a worktree is
tracked in that worktree's `.harness/progress.md` (if it has one) and on its
Kanban card; this file only lists where it is.

## Current state

- 2026-11-23: chore/english-translation-and-security @ ec7a81e (harness
  onboarding). `bash scripts/check.sh` GREEN (oxlint --deny-warnings 0
  findings, 56/56 tests, tsc + vite build, py_compile, R001 pass).
- No CI in this repo: `scripts/check.sh` is the only definition of green.
- Known debt: none.

## In progress

- chore/english-translation-and-security: translate UI, docs, comments and
  AI prompts from Chinese to English (data values stay Chinese); remove the
  third-party analytics script; escape HTML in the ComfyUI extension.

## Next

- Optional: English versions of the data values (edit `scripts/i18n.py`
  mappings, regenerate `data/*-zh.json` and the skill catalogs).

## Blockers

- none

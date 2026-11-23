# Progress (main checkout)

Update at every clock-out (see `AGENTS.md`). Feature work in a worktree is
tracked in that worktree's `.harness/progress.md` (if it has one) and on its
Kanban card; this file only lists where it is.

## Current state

- 2026-11-23: chore/english-translation-and-security (not pushed).
  `bash scripts/check.sh` GREEN (oxlint --deny-warnings 0 findings, 56/56
  tests, tsc + vite build, py_compile, R001 pass). `/studio` and `/poses`
  load in the dev server with 0 console errors/warnings.
- Done on this branch: harness; security fix (removed u.authbox.cn
  analytics, escaped ComfyUI picker innerHTML); UI, docs, skills prose,
  comments and AI prompts translated to English.
- Data values (pose/costume/portrait names, categories, tags) are still
  Chinese by decision; UI shows them as-is. Re-running
  `scripts/apply_translation.py`, `import_gia_anime.py` and
  `import_shisei_costumes.py` reproduces data/ byte-identically.
- Breaking: ComfyUI combo values (`resize_mode`, `style_preset`) are now
  English, so workflows saved with the old Chinese values must re-pick them.
- No CI in this repo: `scripts/check.sh` is the only definition of green.
- Known debt: none.

## In progress

- none

## Next

- Optional: English versions of the data values (edit `scripts/i18n.py`
  mappings, regenerate `data/*-zh.json` and the skill catalogs).

## Blockers

- none

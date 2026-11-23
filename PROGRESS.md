# Progress (main checkout)

Update at every clock-out (see `AGENTS.md`). Feature work in a worktree is
tracked in that worktree's `.harness/progress.md` (if it has one) and on its
Kanban card; this file only lists where it is.

## Current state

- 2026-11-23: chore/english-translation-and-security @ 4fa2d58 (not pushed).
  `bash scripts/check.sh` GREEN (oxlint --deny-warnings 0 findings, 62/62
  tests, tsc + vite build, py_compile, data generators reproduce data/,
  R001 pass). Dev server: /poses, /costumes, /portraits, /studio load with 0
  console errors; counts unchanged (poses 765 + 674 locked, costumes 2505 +
  719 locked, Anime 1380, Real-world 1125); search works in EN and 中文;
  Randomize prompt has no CJK in either mode.
- Done on this branch: harness; security fix (removed u.authbox.cn
  analytics, escaped ComfyUI picker innerHTML); UI/docs/skills/AI prompts
  in English; SITE_URL build-time domain (canonical/OG/sitemap/robots) and
  links to this fork; English `en` fields in all generated data +
  `data/labels-en.json`; web EN/中文 switch for data labels (default EN);
  ComfyUI picker and node prompts use English data.
- Breaking: ComfyUI combo values (`resize_mode`, `style_preset`) are now
  English, so workflows saved with the old Chinese values must re-pick them.
- No CI in this repo: `scripts/check.sh` is the only definition of green.
- Known debt: none.

## In progress

- none

## Next

- Recipes saved in a browser before this change have no `en`, so they show
  Chinese (and feed Chinese names to prompts) until re-picked; optional fix:
  rehydrate saved recipe items by id from the loaded data.
- `_headers` caches `/data/*` for a day, so returning visitors may get the
  old data (Chinese labels via fallback) for up to 24 h after a deploy.
- The 8 non-anime `skills/*/references/catalog.csv` files have no generator
  and no English column (SKILL.md carries English glosses instead).
- ComfyUI plugin not yet tested inside a real ComfyUI install.

## Blockers

- none

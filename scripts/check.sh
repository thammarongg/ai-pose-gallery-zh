#!/usr/bin/env bash
# The repo's verification gate for agents and humans: bash scripts/check.sh
# Exit 0 = GREEN. Anything else = red base: fix it (or stop and report)
# before starting new work. Keep it equal to what CI runs, minus reinstalls.
#
# Fill in the STAGES section for this repo (see the examples). The script
# refuses to say GREEN when no stage ran, so an empty template can't pass.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
STAGES_RUN=0

step() { printf '\n== %s\n' "$1"; STAGES_RUN=$((STAGES_RUN + 1)); }

# Base for "what did this branch touch": merge-base with the remote default
# branch, falling back to HEAD.
default_remote_branch() {
  git symbolic-ref --quiet --short refs/remotes/origin/HEAD 2>/dev/null || echo origin/main
}
BASE="$(git merge-base HEAD "$(default_remote_branch)" 2>/dev/null || git rev-parse HEAD)"

# touched DIR REGEX -> prints files under DIR (relative to DIR) changed vs BASE,
# in the working tree, or untracked, that match REGEX and still exist.
# Use it for debt mode: gate lint on touched files while legacy debt remains.
touched() {
  local dir="$1" re="$2"
  ( cd "$ROOT/$dir" && {
      git diff --name-only --relative "$BASE"
      git diff --name-only --relative
      git ls-files --others --exclude-standard
    } | grep -E "$re" | sort -u | while IFS= read -r f; do [ -f "$f" ] && echo "$f"; done ) || true
}

# ---------------------------------------------------------------- STAGES ----
# Uncomment / adapt. One `step` per CI job step. Scope dummy env vars to the
# command (env VAR=... cmd); never export them.
#
# Node (npm workspaces / single package):
#   step "node: install check"
#   [ -d node_modules ] || npm ci --ignore-scripts --no-audit --no-fund
#   step "node: typecheck";  npm run typecheck --if-present
#   step "node: lint";       npm run lint --if-present
#   step "node: unit tests"; npm test --if-present -- --ci
#
# Lint in debt mode (legacy errors not yours; switch back once clean):
#   step "app: lint (touched files)"
#   files=(); while IFS= read -r f; do files+=("$f"); done < <(touched apps/app '^(src|test)/.*\.tsx?$')
#   if [ "${#files[@]}" -gt 0 ]; then (cd apps/app && npx eslint "${files[@]}"); else echo "no touched files"; fi
#
# Python (uv):
#   step "py: tests"; (cd apps/worker && uv sync --locked --quiet && uv run pytest -q)
#   step "py: lint";  (cd apps/worker && uv run ruff check .)
#
# Go:     step "go: vet+test"; go vet ./... && go test ./...
# Rust:   step "rust: test";   cargo clippy --all-targets -- -D warnings && cargo test
# Terraform (no plan/apply, no live creds):
#   step "tf: fmt+validate"; terraform fmt -check -recursive && terraform validate
# ---------------------------------------------------------------------------

# No CI in this repo: these stages are the only definition of green.
step "node: install check"
if [ ! -d node_modules ] || [ pnpm-lock.yaml -nt node_modules/.modules.yaml ]; then
  echo "node_modules missing or older than pnpm-lock.yaml; run: pnpm install --frozen-lockfile" >&2
  exit 1
fi
step "node: lint";        pnpm -s exec oxlint --deny-warnings
step "node: unit tests";  pnpm -s test
step "node: typecheck+build"; pnpm -s build >/dev/null
step "py: compile";       python3 -I -m py_compile __init__.py comfyui_plugin/*.py scripts/*.py
step "data: generators reproduce data/ (offline)"
GENERATED="data/pose-zh.json data/meta-zh.json data/costume-zh.json data/costume-meta-zh.json data/portrait-zh.json data/portrait-meta-zh.json data/translations.csv data/costume-gia-anime-zh.json data/costume-shisei-zh.json data/costume-anime-zh.json data/labels-en.json skills/costume-reference-anime/references/catalog.csv"
# shellcheck disable=SC2086
before="$(shasum $GENERATED)"
( cd scripts && python3 apply_translation.py >/dev/null && python3 import_gia_anime.py >/dev/null \
  && python3 import_shisei_costumes.py >/dev/null && python3 import_charadb.py >/dev/null && python3 build_labels_en.py >/dev/null )
# shellcheck disable=SC2086
if [ "$before" != "$(shasum $GENERATED)" ]; then
  echo "generated data was stale and has been regenerated; review 'git diff data skills' and commit it" >&2
  exit 1
fi

step "promoted rules (scripts/rules/)"
for rule in scripts/rules/R*.sh; do
  [ -e "$rule" ] || continue
  printf -- '-- %s\n' "$(basename "$rule")"
  bash "$rule"
done

if [ "$STAGES_RUN" -le 1 ]; then
  echo "check.sh: NOT CONFIGURED (only the rules stage ran; add this repo's CI stages)" >&2
  exit 4
fi
printf '\ncheck.sh: GREEN (%s @ %s)\n' "$(git branch --show-current)" "$(git rev-parse --short HEAD)"

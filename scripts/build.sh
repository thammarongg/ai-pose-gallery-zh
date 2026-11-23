#!/usr/bin/env bash
# Build the dist/ publish directory that Cloudflare Pages needs (React + Vite + static image data).
set -euo pipefail

cd "$(dirname "$0")/.."

if [ ! -d "node_modules" ]; then
  if command -v pnpm >/dev/null 2>&1; then
    pnpm install --frozen-lockfile
  else
    npm install
  fi
fi

if command -v pnpm >/dev/null 2>&1; then
  pnpm build
else
  npm run build
fi

cp -R _headers robots.txt sitemap.xml og-cover.jpg data thumbs img dist/

echo "dist ready:"
du -sh dist
find dist -type f | wc -l

#!/usr/bin/env bash
# Stages the redirect pages: out/pages (GitHub Pages root) and dist-cf/orbis (Cloudflare, path /orbis/...).
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf out dist-cf
for d in out/pages dist-cf/orbis; do
  mkdir -p "$d"
  cp redirect/index.html redirect/sw.js "$d/"
  # every other path (old previews, bookmarks to files) gets the same page
  cp redirect/index.html "$d/404.html"
done
touch out/pages/.nojekyll

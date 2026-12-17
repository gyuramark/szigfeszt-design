#!/usr/bin/env bash
# Cloudflare Pages build helper: copy env-specific _headers into the publish root.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BRANCH="${CF_PAGES_BRANCH:-}"
DEST="$ROOT/src/_headers"

if [[ "$BRANCH" == "main" ]]; then
  SRC="$ROOT/headers/production/_headers"
elif [[ "$BRANCH" == "staging" ]]; then
  SRC="$ROOT/headers/staging/_headers"
else
  # Preview deployments and local builds: treat as staging (noindex).
  SRC="$ROOT/headers/staging/_headers"
fi

cp "$SRC" "$DEST"
echo "select-headers: branch='${BRANCH:-local}' → $(basename "$(dirname "$SRC")")/_headers"

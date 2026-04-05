#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

VERSION="$(
  grep -oE '"version"[[:space:]]*:[[:space:]]*"[^"]*"' manifest.json \
    | head -1 \
    | sed -E 's/.*"([^"]+)".*/\1/'
)"
OUT="dist"
ZIP_NAME="sitecore-rte-profile-manager-${VERSION}.zip"

rm -rf "$OUT"
mkdir -p "$OUT"

cp manifest.json background.js app.html app.css app.js "$OUT/"
cp -R icons "$OUT/"

# Archive root must be manifest.json (not a parent folder). Build zip from inside dist.
(cd "$OUT" && zip -r -q "$ZIP_NAME" manifest.json background.js app.html app.css app.js icons)

echo "Wrote unpacked extension: ${OUT}/"
echo "Wrote store upload zip:   ${OUT}/${ZIP_NAME}"
ls -la "${OUT}/${ZIP_NAME}"

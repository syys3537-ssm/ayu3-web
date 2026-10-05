#!/bin/bash
# OGP 画像（1200×630・紙の地）を作り直す。scripts/ogp.html を Playwright で撮って public/ogp.png に置く（生成物はコミットする）。
# 写真・フォントは public/ の生成物を読むので、先に prepare-assets.sh と subset-fonts.sh を済ませておく。
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
npx --yes playwright screenshot --viewport-size="1200,630" --wait-for-timeout=1500 \
  "file://$ROOT/scripts/ogp.html" "$ROOT/public/ogp.png"
echo "done → public/ogp.png"

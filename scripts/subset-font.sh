#!/bin/bash
# 見出し用 Shippori Mincho のサブセットを作り直す。
# サイトの文言を変えたら実行すること（未収録グリフは豆腐ではなくフォールバック明朝で出るが、
# 混植は目立つのでサブセットを更新するのが正しい）。
#
# 必要: python3 / pip install fonttools brotli / ShipporiMincho-Regular.ttf
#   フォント: https://github.com/google/fonts/raw/main/ofl/shipporimincho/ShipporiMincho-Regular.ttf
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TTF="${1:?usage: subset-font.sh <ShipporiMincho-Regular.ttf>}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# サイト内の全文字 + ASCII + 記号類を対象にする
cat "$ROOT"/src/components/*.astro "$ROOT"/src/lib/*.ts "$ROOT"/src/layouts/Base.astro |
  python3 -c "
import sys, string
chars = set(sys.stdin.read()) | set(string.printable) | set('。、・？！「」〜ー ¥×→©0123456789：／ ’‘“”·—–')
sys.stdout.write(''.join(sorted(c for c in chars if not c.isspace() or c == ' ')))
" > "$TMP/chars.txt"

pyftsubset "$TTF" \
  --text-file="$TMP/chars.txt" \
  --flavor=woff2 \
  --layout-features='palt,kern,liga,vert' \
  --output-file="$ROOT/public/fonts/shippori-mincho-subset.woff2"

ls -la "$ROOT/public/fonts/"

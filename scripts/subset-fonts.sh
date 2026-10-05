#!/bin/bash
# 見出し・手書きのメモ用の書体 Yomogi（SIL OFL）を、サイトで使う字だけにサブセットして自己ホストする。
# （Google Fonts からは読み込まない: 外部リクエストなし・データ収集なしの方針。docs/REDESIGN_PLAN.md §5）
#
#   scripts/subset-fonts.sh           # public/fonts/yomogi-subset.woff2 を作り直す
#   scripts/subset-fonts.sh --check   # いまの文言の字が、コミット済みの woff2 に全部あるかだけ見る
#
# **手元で回す道具**（CI では回さない）。文言（src/lib/copy.ts など）を変えたら、`npm run build` のあとに作り直してコミットする。
# 字が欠けても丸ゴシックに落ちるだけで崩れはしないが、その字だけ書体が変わる。
# 必要: python3（venv）とネットワーク（初回だけ: FontTools / Brotli の導入と TTF の取得。.cache/ は gitignore）
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CACHE="$ROOT/.cache"
ENV="$CACHE/fontenv"
TTF="$CACHE/Yomogi-Regular.ttf"
OUT="$ROOT/public/fonts/yomogi-subset.woff2"
# google/fonts の main から取る（Yomogi は 2021 年から更新なし。取得した TTF は .cache/ に残る）
TTF_URL="https://raw.githubusercontent.com/google/fonts/main/ofl/yomogi/Yomogi-Regular.ttf"
OFL_URL="https://raw.githubusercontent.com/google/fonts/main/ofl/yomogi/OFL.txt"

mkdir -p "$CACHE" "$ROOT/public/fonts"
if [ ! -x "$ENV/bin/pyftsubset" ]; then
  python3 -m venv "$ENV"
  "$ENV/bin/pip" install --quiet fonttools brotli
fi
[ -f "$TTF" ] || curl -fsSL "$TTF_URL" -o "$TTF"
[ -f "$ROOT/public/fonts/OFL-Yomogi.txt" ] || curl -fsSL "$OFL_URL" -o "$ROOT/public/fonts/OFL-Yomogi.txt"

# 手書き書体で出す字を集める: **ビルドした HTML**（dist/）から、手書き書体を当てている要素の文字だけを拾う
# （見出し・小見出し・メモ・テープ・札など。本文・代替文・aria は入れない = サブセットを軽く保つ）。
# 手書きの class を増やしたら、下の HAND にも足すこと。数字と記号（署名・価格）は ASCII をまるごと入れる。
# 古い dist の字で判定しないよう、毎回ビルドし直す
(cd "$ROOT" && npx astro build >/dev/null)
CHARS="$CACHE/yomogi-chars.txt"
"$ENV/bin/python" - "$ROOT" > "$CHARS" <<'PY'
import pathlib, sys
from html.parser import HTMLParser

HAND = {"headline", "kicker", "sub", "handnote", "cap", "tape", "pill", "only", "limit", "meta", "rest",
        "someday", "tagline", "price", "once", "amount"}
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}

class Collect(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []   # 開いている要素ごとに「手書きの中か」
        self.text = []
    def handle_starttag(self, tag, attrs):
        if tag in VOID:
            return
        classes = set((dict(attrs).get("class") or "").split())
        inside = bool(self.stack and self.stack[-1]) or bool(classes & HAND) or (tag == "th" and dict(attrs).get("scope") == "col")
        self.stack.append(inside)
    def handle_endtag(self, tag):
        if tag not in VOID and self.stack:
            self.stack.pop()
    def handle_data(self, data):
        if self.stack and self.stack[-1]:
            self.text.append(data)

root = pathlib.Path(sys.argv[1])
c = Collect()
for page in ("dist/index.html", "dist/en/index.html"):
    c.feed((root / page).read_text(encoding="utf-8"))
text = "".join(c.text) + "".join(chr(i) for i in range(0x20, 0x7F))
sys.stdout.write("".join(sorted({ch for ch in text if not ch.isspace()})))
PY

if [ "${1:-}" = "--check" ]; then
  "$ENV/bin/python" - "$OUT" "$CHARS" "$TTF" <<'PY'
import sys
from fontTools.ttLib import TTFont
subset = set(TTFont(sys.argv[1]).getBestCmap())
source = set(TTFont(sys.argv[3]).getBestCmap())
chars = open(sys.argv[2], encoding="utf-8").read()
# 元の書体に無い字（絵文字・一部の記号）は、もともとフォールバックで出るので数えない
missing = [c for c in chars if ord(c) in source and ord(c) not in subset]
if missing:
    print("サブセットに無い字があります（scripts/subset-fonts.sh を回してコミットしてください）: " + "".join(missing))
    sys.exit(1)
print(f"OK: {len(chars)} 字のうち、Yomogi にある字はすべてサブセットに入っています")
PY
  exit 0
fi

"$ENV/bin/pyftsubset" "$TTF" --text-file="$CHARS" --flavor=woff2 --output-file="$OUT" \
  --layout-features='*' --no-hinting --desubroutinize
echo "done: $(wc -c < "$OUT" | tr -d ' ') bytes → public/fonts/yomogi-subset.woff2（$(wc -m < "$CHARS" | tr -d ' ') 字）"

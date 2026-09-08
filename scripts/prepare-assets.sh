#!/bin/bash
# AYU3公式サイト 素材パイプライン
# ../03sec の既存素材から、Web用に最適化した画像・動画を生成する。
# 生成物はリポジトリにコミットする（ビルド時にffmpeg等を要求しないため）。
#
# 必要ツール: ffmpeg (libx264 / libsvtav1), sips (macOS標準)
set -euo pipefail

SRC="$(cd "$(dirname "$0")/../../03sec" && pwd)"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/media"
PUB="$ROOT/public"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"

avif() { ffmpeg -y -hide_banner -loglevel error -i "$1" -frames:v 1 -c:v libsvtav1 -crf "${3:-34}" -preset 4 -pix_fmt yuv420p "$2"; }
jpegq() { sips -s format jpeg -s formatOptions "${3:-72}" "$1" --out "$2" >/dev/null; }

# ---- 写真 → AVIF + JPEGフォールバック（幅480 = 表示幅の約2倍）----
photo() { # $1=src $2=名前 $3=幅
  local w="$3" h
  h=$(( (w * 1672 + 470) / 941 )) # 941×1672 のアスペクトを維持
  sips -z "$h" "$w" "$1" --out "$TMP/$2.png" >/dev/null
  avif "$TMP/$2.png" "$OUT/$2-${w}w.avif" 33
  jpegq "$TMP/$2.png" "$OUT/$2-${w}w.jpg" 72
}

# ペルソナは混ぜない（ストアスクショと同じ作法）。
# シーン3 = 女性の1日、シーン4のフィルム = 男性の1日。判断は docs/DESIGN.md 参照
photo "$SRC/photo/Women_1.PNG" woman-1 480 # 8:12  朝の支度
photo "$SRC/photo/Women_2.PNG" woman-2 480 # 10:31 鏡の前で
photo "$SRC/photo/Women_3.PNG" woman-3 480 # 12:47 窓際のカフェ
photo "$SRC/photo/Women_4.PNG" woman-4 480 # 19:07 乾杯の夜
photo "$SRC/photo/Women_5.PNG" woman-5 480 # 21:26 夜の読書

photo "$SRC/photo/Man_2.PNG"   man-1 480 # 9:12  朝、机に向かう
photo "$SRC/photo/Man_1.PNG"   man-2 480 # 11:26 コーヒーをもう一杯
photo "$SRC/photo/Man_3.PNG"   man-3 480 # 17:31 夕方の公園
photo "$SRC/photo/Man_4.PNG"   man-4 480 # 19:41 焚き火を囲む
photo "$SRC/photo/Man_5.PNG"   man-5 480 # 21:54 夜の趣味部屋

# ---- 3秒クリップ（シーン2）: 実アプリのシードクリップと同じ「ごくゆっくり寄る」----
# 941×1672 → 720×1280 / 3.0s / 1.00→1.04ズーム / H.264（アプリ実測の~2Mbps帯に合わせる）
# zoompanは事前に2倍へ拡大してから使う（サブピクセルのガタつきを抑えるため）
clip() { # $1=src $2=名前
  ffmpeg -y -hide_banner -loglevel error -i "$1" \
    -vf "scale=1440:2560:flags=lanczos,zoompan=z='1+0.04*on/89':d=90:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=720x1280:fps=30,format=yuv420p" \
    -c:v libx264 -crf 23 -preset slow -movflags +faststart -an -t 3 "$OUT/$2.mp4"
  # posterは表示幅(≈264px)の2倍で足りる。動画本体より軽くする
  sips -z 960 540 "$1" --out "$TMP/$2-poster.png" >/dev/null
  avif "$TMP/$2-poster.png" "$OUT/$2-poster.avif" 36
  jpegq "$TMP/$2-poster.png" "$OUT/$2-poster.jpg" 60
}
clip "$SRC/photo/Women_5.PNG" clip-yoru

# ---- いつかの記憶（1.2.3）: 同じ画の「そのまま」と「描いた記憶」。
#      after = ストア素材 reel-ink.png（1320×2868・女性ペルソナ・同梱モデルで描画）の再生カード部分（約 x57..1263 / y400..2524）。
#      before = その描かれたクリップの元画像 photo/Women_5.PNG（夜の読書・手元だけ。広告素材は顔のない画で = 2026-09-08 ユーザー決定。
#      撮影は REEL_INK_FIRST=1 で Women_5 のクリップを先頭に回して最初のフレームで止める。シードは 1.00→1.04 に寄るだけなので同じ画）----
memoryframe() { # $1=src $2=名前 $3=ffmpeg の -vf
  ffmpeg -y -hide_banner -loglevel error -i "$1" -vf "$3" -frames:v 1 "$TMP/$2.png"
  avif "$TMP/$2.png" "$OUT/$2.avif" 32
  jpegq "$TMP/$2.png" "$OUT/$2.jpg" 74
}
memoryframe "$SRC/photo/Women_5.PNG" memory-before "scale=400:711:flags=lanczos,crop=400:706:0:2"
memoryframe "$SRC/store_screenshots/public/screenshots-woman/reel-ink.png" memory-after "crop=1206:2124:57:400,scale=400:706:flags=lanczos"

# ---- エフェクト帯（アプリ実エンジンで生成された本物の仕上がり）を4枚に分割 ----
# 1684×775 / フレーム幅400・間隔28。ラベル文字は自前で組むのでフレームのみ切り出す
for i in 0 1 2 3; do
  x=$((i * 428))
  ffmpeg -y -hide_banner -loglevel error -i "$SRC/store_screenshots/public/effects-strip-woman.png" \
    -vf "crop=400:706:$x:0" -frames:v 1 "$TMP/effect-$i.png"
  avif "$TMP/effect-$i.png" "$OUT/effect-$i.avif" 32
  jpegq "$TMP/effect-$i.png" "$OUT/effect-$i.jpg" 78
done

# ---- ブランド素材（白/赤 on 透過 → PNGのまま縮小。alpha付きAVIFは対応が割れるため）----
sips -Z 640 "$SRC/App/Assets.xcassets/BrandGlyph.imageset/brandglyph.png" --out "$OUT/brand-glyph.png" >/dev/null
sips -Z 512 "$SRC/App/Assets.xcassets/BrandDot.imageset/branddot.png" --out "$OUT/brand-dot.png" >/dev/null

# ---- アイコン（favicon / apple-touch / 構造化データ用）----
ICON="$SRC/store_screenshots/public/app-icon.png"
sips -Z 180 "$ICON" --out "$PUB/apple-touch-icon.png" >/dev/null
sips -Z 64  "$ICON" --out "$PUB/favicon.png" >/dev/null
sips -Z 512 "$ICON" --out "$OUT/app-icon-512.png" >/dev/null
sips -Z 232 "$ICON" --out "$OUT/app-icon-232.png" >/dev/null

# ---- アプリ実画面（1320×2868 → 幅560表示の2倍強）----
shot() { # $1=名前
  sips -Z 1200 "$SRC/store_screenshots/public/screenshots-woman/$1.png" --out "$TMP/shot-$1.png" >/dev/null
  avif "$TMP/shot-$1.png" "$OUT/app-$1.avif" 33
  jpegq "$TMP/shot-$1.png" "$OUT/app-$1.jpg" 75
}
shot timeline
shot home

echo "done: $(ls "$OUT" | wc -l | tr -d ' ') files in public/media"
du -sh "$OUT"

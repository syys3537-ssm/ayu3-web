#!/bin/bash
# AYU3公式サイト 素材パイプライン
# ../03sec の既存素材から、Web用に最適化した画像・動画を生成する。
# 生成物はリポジトリにコミットする（ビルド時にffmpeg等を要求しないため）。
#
# 2026-10-05（A 案「紙のスクラップ帳」。docs/REDESIGN_PLAN.md §4）:
# - 写真の出どころを App Store スクリーンショット B 案と同じ ../03sec/store_screenshots/public/patterns/ に寄せた
# - 公開リポジトリに入る写真（子どもの実写を含む）は**必ずメタデータを落とす**。
#   共通の中間 PNG（メタデータなし）を 1 枚作り、AVIF も JPEG もそこから作る。最後に exiftool で検査して、残っていたら失敗する
#
# 必要ツール: ffmpeg (libx264 / libsvtav1), sips (macOS標準・アイコンの縮小だけ), exiftool
set -euo pipefail

# 道具が無いまま進めない（とくに exiftool: 無いと最後のメタデータ検査が黙って通ってしまう）
for tool in ffmpeg ffprobe exiftool sips; do
  command -v "$tool" >/dev/null || { echo "$tool が必要です" >&2; exit 1; }
done

SRC="$(cd "$(dirname "$0")/../../03sec" && pwd)"
PAT="$SRC/store_screenshots/public/patterns"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/media"
PUB="$ROOT/public"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"

FF=(ffmpeg -y -hide_banner -loglevel error)
# メタデータを持たない中間 PNG（向きは ffmpeg が画素へ反映する）。$1=src $2=out.png $3=-vf
clean() { "${FF[@]}" -i "$1" -vf "$3" -map_metadata -1 -map_chapters -1 -frames:v 1 "$2"; }
avif() { "${FF[@]}" -i "$1" -frames:v 1 -c:v libsvtav1 -crf "${3:-34}" -preset 4 -pix_fmt yuv420p -map_metadata -1 "$2"; }
# JPEG も ffmpeg で（sips は元の EXIF を引き継ぐ）。$3 = mjpeg の q（2 が最良。4 ≒ 品質 80）
jpegq() { "${FF[@]}" -i "$1" -frames:v 1 -q:v "${3:-4}" -pix_fmt yuvj420p -map_metadata -1 "$2"; }

# ---- 写真カード → AVIF + JPEG フォールバック（幅 480 = 表示幅の約 2 倍。縦横比は元のまま）----
card() { # $1=src $2=名前 $3=幅
  clean "$1" "$TMP/$2.png" "scale=$3:-2:flags=lanczos"
  avif "$TMP/$2.png" "$OUT/$2-$3w.avif" 33
  jpegq "$TMP/$2.png" "$OUT/$2-$3w.jpg" 4
}

# 女性の 1 日（場面 3「今日は、何を残す？」。ヒーローの主役は乾杯の 1 枚）
card "$PAT/w1.jpg" w1 480 # 8:12  朝の支度
card "$PAT/w2.jpg" w2 480 # 9:40  鏡の前で
card "$PAT/w3.jpg" w3 480 # 12:47 窓際のカフェ
card "$PAT/w4.jpg" w4 480 # 20:05 乾杯
card "$PAT/w4.jpg" w4 720 # ヒーローの主役（広い画面で大きく出る）
card "$PAT/w5.jpg" w5 480 # 21:26 夜の読書

# 男性の 1 週間（場面 4「毎日が、たまっていく。」。表示が小さいので幅 320）
card "$PAT/m1.jpg" m1 320            # 月 在宅デスク
card "$PAT/gen/m_cooking.jpg" m-cooking 320 # 火 料理
card "$PAT/gen/travel.jpg" travel 320       # 水 旅行
card "$PAT/gen/stadium.jpg" stadium 320     # 金 観戦
card "$PAT/m4.jpg" m4 320            # 土 キャンプ
card "$PAT/m3.jpg" m3 320            # 日 公園
card "$PAT/m4.jpg" m4 480            # ヒーローの脇

# 終幕「記録は、あなたのもの。」（ストアの 6 枚目と同じ、ピアスを手に取る手元）
card "$PAT/gen/w_accessory.jpg" w-accessory 480

# 子ども（場面 5「つなげたら、映画。」・場面 8「見返すと、なつかしい。」・ヒーローの脇。掲載はユーザー了承 2026-10-05）
for k in k1 k2 k3 k4 k5; do card "$PAT/kids/$k.jpg" "$k" 480; done

# ---- 仕上がり 5 枚（場面 6）: アプリのエンジンで描いた実物。**1 枚ずつ別の写真**（ストアの 4 枚目と同じ考え方。
#      2026-10-05 ユーザー指摘: 同じ自撮りが 4 枚並ぶとバランスが悪い）。
#      そのまま = コーデ w2 / あたたかい記憶 = 乾杯 w4 / ひだまり = 机 m2（2026-10-07 モノクロの引退で差し替え）/ セピア = 夜のソファ w5 / トイカメラ = 公園 m3（1.5.0）。
#      元画像は ../03sec の NewEffectPreviewHarness で描いて patterns/looks/ に置いてある ----
card "$PAT/w2.jpg" look-original 480
card "$PAT/looks/w4-warmMemory.jpg" look-warm 480
card "$PAT/looks/m2-softDaylight.jpg" look-hidamari 480
card "$PAT/looks/w5-sepia.jpg" look-sepia 480
card "$PAT/looks/m3-toycamera.jpg" look-toy 480

# ---- 3秒クリップ（場面 2）: 実アプリのシードクリップと同じ「ごくゆっくり寄る」----
# 941×1672 → 720×1280 / 3.0s / 1.00→1.04ズーム / H.264（アプリ実測の~2Mbps帯に合わせる）
# zoompanは事前に2倍へ拡大してから使う（サブピクセルのガタつきを抑えるため）
clip() { # $1=src $2=名前
  "${FF[@]}" -i "$1" \
    -vf "scale=1440:2560:flags=lanczos,zoompan=z='1+0.04*on/89':d=90:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=720x1280:fps=30,format=yuv420p" \
    -c:v libx264 -crf 23 -preset slow -movflags +faststart -an -t 3 -map_metadata -1 "$OUT/$2.mp4"
  # posterは表示幅の2倍で足りる。動画本体より軽くする
  clean "$1" "$TMP/$2-poster.png" "scale=540:960:flags=lanczos"
  avif "$TMP/$2-poster.png" "$OUT/$2-poster.avif" 36
  jpegq "$TMP/$2-poster.png" "$OUT/$2-poster.jpg" 6
}
clip "$PAT/w5.jpg" clip-yoru

# ---- いつかの記憶（場面 7）: 同じ画の「そのまま」と「描いた記憶」。
#      after = ストア素材 reel-ink.png（1320×2868・女性ペルソナ・同梱モデルで描画）の再生カード部分（約 x57..1263 / y400..2524）。
#      before = その描かれたクリップの元画像 photo/Women_5.PNG（夜の読書・手元だけ。広告素材は顔のない画で = 2026-09-08 ユーザー決定）----
memoryframe() { # $1=src $2=名前 $3=ffmpeg の -vf
  clean "$1" "$TMP/$2.png" "$3"
  avif "$TMP/$2.png" "$OUT/$2.avif" 32
  jpegq "$TMP/$2.png" "$OUT/$2.jpg" 4
}
memoryframe "$SRC/photo/Women_5.PNG" memory-before "scale=400:711:flags=lanczos,crop=400:706:0:2"
memoryframe "$SRC/store_screenshots/public/screenshots-woman/reel-ink.png" memory-after "crop=1206:2124:57:400,scale=400:706:flags=lanczos"

# ---- アイコン（favicon / apple-touch / 構造化データ用 / 終幕）----
ICON="$SRC/store_screenshots/public/app-icon.png"
sips -Z 180 "$ICON" --out "$PUB/apple-touch-icon.png" >/dev/null
sips -Z 64  "$ICON" --out "$PUB/favicon.png" >/dev/null
sips -Z 512 "$ICON" --out "$OUT/app-icon-512.png" >/dev/null
sips -Z 232 "$ICON" --out "$OUT/app-icon-232.png" >/dev/null

# ---- 検査: 公開する写真・動画に、場所・機種・撮影日時のメタデータが残っていないこと ----
LEFT="$(exiftool -q -q -r -ext avif -ext jpg -ext mp4 \
  -if '$GPSLatitude or $GPSPosition or $Make or $Model or $DateTimeOriginal or $CreateDate =~ /^(19|20)\d\d:(?!00)/' \
  -p '$Directory/$FileName' "$OUT" 2>/dev/null || true)"
if [ -n "$LEFT" ]; then
  echo "メタデータが残っています:" >&2
  echo "$LEFT" >&2
  exit 1
fi

# ---- 寸法の一覧（<img width height> 用。レイアウトのがたつきを防ぐ）----
{
  echo "{"
  first=1
  for f in "$OUT"/*.jpg; do
    name="$(basename "$f" .jpg)"
    wh="$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=, "$f")"
    [ $first -eq 1 ] || echo ","
    first=0
    printf '  "%s": [%s]' "$name" "$wh"
  done
  echo
  echo "}"
} > "$ROOT/src/lib/media.json"

echo "done: $(ls "$OUT" | wc -l | tr -d ' ') files in public/media（メタデータ検査 OK）"
du -sh "$OUT"

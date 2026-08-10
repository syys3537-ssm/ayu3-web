# AYU3 公式Webサイト

iOSアプリ「AYU3」（3秒動画日記）の公式サイト。
アプリの「記憶の暗室」デザイン言語をそのままWebに翻訳した、
スクロールで「3秒 → 5つの瞬間 → 1日 → 1か月 → 思い出」と時間が積み重なる1ページ構成。

日本語（`/`）と英語（`/en/`）の2言語。コピーは `src/lib/copy.ts` に集約してあり、
英語は新規に書かず**出荷済みの英語**（アプリ内ローカリゼーション・App Store説明文・
ストアスライド）を正としている。hreflang・OGPロケール・sitemapも2言語対応。

デザインの判断記録は [docs/DESIGN.md](docs/DESIGN.md)、
最終スクリーンショットは [docs/screenshots/](docs/screenshots/) にある。

## 技術構成

- [Astro 5](https://astro.build)（静的出力・依存はastroのみ）
- 素のCSS（design tokenはCSS変数。`src/styles/global.css`）
- 最小限のvanilla JS（`src/scripts/main.ts` — 出現・スクロール進行・動画制御のみ）
- GitHub Pages + GitHub Actions 自動デプロイ

## ローカル開発

```bash
npm install
npm run dev       # http://localhost:4321/ayu3-web/
```

## ビルド

```bash
npm run build     # dist/ に静的出力
npm run preview   # ビルド結果の確認
```

## GitHub Pages 公開手順

1. GitHubに `ayu3-web` という名前でリポジトリを作成して push する
   （リポジトリ名を変える場合は `astro.config.mjs` の `base` 既定値か、
   workflow の環境変数 `BASE_PATH` を合わせる）
2. リポジトリの **Settings → Pages → Source** を **GitHub Actions** にする
3. `main` に push すると `.github/workflows/deploy.yml` がビルド・公開する
4. 公開URL: `https://<ユーザー名>.github.io/ayu3-web/`

独自ドメインへ移す場合は、DNS設定後に `SITE_URL`（例 `https://ayu3.app`）と
`BASE_PATH=''` を workflow の env で渡し、`public/robots.txt` と
`public/sitemap.xml` のURLを差し替えるだけでよい。

## 素材について

サイトの画像・動画はすべて隣接リポジトリ `../03sec` の既存素材から
`scripts/prepare-assets.sh` で生成している（生成物はコミット済み。
ビルド時に ffmpeg は不要）。

| サイト内の用途 | 元素材（../03sec） |
|---|---|
| Hero / 終幕のブランド | `App/Assets.xcassets` の BrandGlyph / BrandDot / AppIcon |
| 5つの瞬間・フィルム帯 | `photo/Women_1,3,5.PNG` `photo/Man_1,3.PNG` |
| 3秒クリップ（mp4） | `photo/Women_5.PNG` から生成（アプリのシードクリップと同じ「ごくゆっくり寄る」3秒） |
| 仕上がり4種 | `store_screenshots/public/effects-strip-woman.png`（アプリ実エンジンの出力）を分割 |
| コピー・価格 | `docs/APPSTORE.md` / `docs/PLUS_PLAN.md` / アプリ内文言 |

再生成:

```bash
scripts/prepare-assets.sh            # 画像・動画・アイコン（要 ffmpeg / macOS sips）
scripts/subset-font.sh <ShipporiMincho-Regular.ttf>  # 見出しフォントのサブセット（文言変更時）
```

### あると更に良い素材（任意）

- 実機で撮影した本物の3秒クリップ（mp4）数本
  — 現在は写真からの擬似クリップ1本。差し替えるなら `public/media/clip-yoru.mp4`
  と同じ 720×1280 / 3.0s / H.264 で

## 公開までに人間がやること

1. **App Store URLの差し替え** — `src/lib/site.ts` の `APP_STORE_URL` を
   実際のURL（`https://apps.apple.com/jp/app/ayu3/id…`）へ。現在はプレースホルダ
2. GitHubリポジトリ作成 → push → Pages を GitHub Actions に設定（上記手順）
3. 公開後、OGPの表示確認（X / LINEのカードプレビュー）
4. （任意）`robots.txt` / `sitemap.xml` のURLを実環境に合わせて再確認

## アクセシビリティ / パフォーマンス

- `prefers-reduced-motion` で全演出停止・全内容表示（動画は自動再生せずposter表示）
- JS無効でも全シーンが完成状態で読める
- 通信節約モード（Save-Data）では動画を自動再生しない
- Lighthouse（ローカル計測）: Performance 0.99 / Best Practices 1.0 /
  Accessibility はコントラスト修正済み。ページ総重量は約1.8MB
  （うちJPEGフォールバックはAVIF非対応ブラウザのみが取得）

# AYU3 公式Webサイト

iOSアプリ「AYU3」（3秒動画日記）の公式サイト。
App Store のスクリーンショット（B 案「スクラップ」）と同じ「紙のスクラップ帳」の文法（紙の地・白フチの写真カード・テープ・手書き）で、
スクロールで「3秒 → 5つの瞬間 → 1週間 → 1本の映画 → 思い出」と時間が積み重なる1ページ構成
（2026-10-05 に墨の地の「記憶の暗室」から作り替え。経緯は docs/DESIGN.md 追記と docs/REDESIGN_PLAN.md）。

日本語（`/`）と英語（`/en/`）の2言語。コピーは `src/lib/copy.ts` に集約してあり、
英語は新規に書かず**出荷済みの英語**（アプリ内ローカリゼーション・App Store説明文・
ストアスライド）を正としている。hreflang・OGPロケール・sitemapも2言語対応。

デザインの判断記録は [docs/DESIGN.md](docs/DESIGN.md)、
最終スクリーンショットは [docs/screenshots/](docs/screenshots/) にある。

## 技術構成

- [Astro 7](https://astro.build)（静的出力・依存はastroのみ）
- 素のCSS（design tokenはCSS変数。`src/styles/global.css`）
- 最小限のvanilla JS（`src/scripts/main.ts` — 出現・スクロール進行・動画制御のみ）
- GitHub Pages + GitHub Actions 自動デプロイ

## ローカル開発

Node 22.23.4 以上が要る（Astro 7。公開の GitHub Actions は 24）。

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
| 写真カード（ヒーロー・5つの瞬間・1週間・映画・見返すと） | `store_screenshots/public/patterns/`（ストアスクショ B 案と同じ素材。`w*` `m*` `gen/*` `kids/*`） |
| 3秒クリップ（mp4） | `patterns/w5.jpg` から生成（アプリのシードクリップと同じ「ごくゆっくり寄る」3秒） |
| 仕上がり5種 | `patterns/looks/`（**アプリ実エンジンの出力**。`NewEffectPreviewHarness` で描いたもの）+ `w1.jpg` |
| いつかの記憶 | `photo/Women_5.PNG` と `store_screenshots/public/screenshots-woman/reel-ink.png` |
| アイコン | `store_screenshots/public/app-icon.png` |
| コピー・価格 | `docs/APPSTORE.md` / `docs/PLUS_PLAN.md` / アプリ内文言 |

再生成:

```bash
npm run assets        # 画像・動画・アイコン（要 ffmpeg / exiftool / macOS sips）。メタデータを落として検査まで行う
npm run build && npm run fonts   # 手書き書体 Yomogi のサブセット（文言変更時。ビルドした HTML から字を拾う）
npm run fonts:check   # いまの文言の字がサブセットに全部あるか
scripts/make-ogp.sh   # OGP 画像（public/ogp.png）
# 公開前の機械チェックと撮影（docs/screenshots/）: scripts/verify-site.cjs の冒頭を参照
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
- Lighthouse（モバイル・ローカル計測 2026-10-05・ja / en とも）: Performance 0.99 / Accessibility 1.0 / Best Practices 1.0・CLS 0
  （JPEGフォールバックはAVIF非対応ブラウザのみが取得。公開する写真はメタデータを落としてある）

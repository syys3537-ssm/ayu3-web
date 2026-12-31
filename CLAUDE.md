# ayu3-web — AYU3 製品サイトの CLAUDE.md

親フォルダ `../CLAUDE.md`（製品全体・モデル使い分け・Codex レビュー）と併せて読む。
デザインの判断記録は `docs/DESIGN.md`、公開・素材の手順は `README.md`。

## 前提

- Astro 7 の静的サイト（Node 22.23.4 以上）。実行時の依存は astro のみ（開発依存に型検査の `@astrojs/check` `typescript`）。素の CSS（`src/styles/global.css` の CSS 変数がデザイントークン）
- **デザインは「紙のスクラップ帳」**（2026-10-05〜。App Store スクリーンショット B 案と同じ文法: 紙の地・白フチの写真カード・テープ・手書き Yomogi）。
  色は墨・紙・琥珀・茶と録画の赤（**赤は録画ボタンだけ**）。部品は `Card` / `Tape` / `Doodle` / `Headline`。
  **出現の `data-reveal` は傾かない入れ物に付ける**（カード自身に付けると傾きが消える）。スクロール連動は `main.ts` の `dots` / `days` / `film`（`film` は窓 `.film-window` と帯 `[data-strip]` を分ける）
- ストアのスクショ（`../03sec/store_screenshots/src/app/b/page.tsx`）の見出し・写真を変えたら、サイトの `copy.ts` / `moments.ts` も合わせる
- 2 言語: ja `/`（`src/pages/index.astro`）と en `/en/`。**コピーは `src/lib/copy.ts` に集約**。
  英語は新規に書かず、出荷済みの英語（アプリ内ローカリゼーション・App Store 説明文）を正とする
- 価格・Plus の内容・App Store URL（`src/lib/site.ts`）はアプリ側（`../03sec/docs/APPSTORE.md` / `PLUS_PLAN.md`）と同期。
  アプリの Paywall を変えたらここの Plus 比較表も変える
- 素材はすべて `../03sec` から `scripts/prepare-assets.sh` で生成し、**生成物はコミット済み**（ビルドに ffmpeg 不要）。
  素材を差し替えるときは元（03sec 側）を直してから再生成する

## コマンド

```bash
npm run dev       # http://localhost:4321/ayu3-web/
npm run build     # astro check（型検査）→ dist/ に出力（コミット前に通す）
npm run preview
npm run assets    # ../03sec の素材から画像・動画を作り直す（メタデータを落として検査）
npm run fonts     # 文言を変えたら: build のあとに手書き書体のサブセットを作り直す（fonts:check で抜けを確認）
```

## 公開

- **`main` に push すると GitHub Actions が即公開**（`.github/workflows/deploy.yml`。公開は main への push だけ・手動実行は置かない）。push はユーザーの合図を待つ
- 公開する写真（子どもの実写を含む）は `prepare-assets.sh` がメタデータを落として検査する。**`public/media` に手で写真を置かない**
- 公開 URL は App Store のマーケティング URL として登録済み。base パス `/ayu3-web/` とリポ名は変えない
- 文言・レイアウトを変えたら ja / en の両方を確認する（hreflang・OGP・sitemap も 2 言語）

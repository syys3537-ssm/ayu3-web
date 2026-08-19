# ayu3-web — AYU3 製品サイトの CLAUDE.md

親フォルダ `../CLAUDE.md`（製品全体・モデル使い分け・Codex レビュー）と併せて読む。
デザインの判断記録は `docs/DESIGN.md`、公開・素材の手順は `README.md`。

## 前提

- Astro 5 の静的サイト。依存は astro のみ。素の CSS（`src/styles/global.css` の CSS 変数がデザイントークン）
- 2 言語: ja `/`（`src/pages/index.astro`）と en `/en/`。**コピーは `src/lib/copy.ts` に集約**。
  英語は新規に書かず、出荷済みの英語（アプリ内ローカリゼーション・App Store 説明文）を正とする
- 価格・Plus の内容・App Store URL（`src/lib/site.ts`）はアプリ側（`../03sec/docs/APPSTORE.md` / `PLUS_PLAN.md`）と同期。
  アプリの Paywall を変えたらここの Plus 比較表も変える
- 素材はすべて `../03sec` から `scripts/prepare-assets.sh` で生成し、**生成物はコミット済み**（ビルドに ffmpeg 不要）。
  素材を差し替えるときは元（03sec 側）を直してから再生成する

## コマンド

```bash
npm run dev       # http://localhost:4321/ayu3-web/
npm run build     # dist/ に出力（コミット前に通す）
npm run preview
```

## 公開

- **`main` に push すると GitHub Actions が即公開**（`.github/workflows/deploy.yml`）。push はユーザーの合図を待つ
- 公開 URL は App Store のマーケティング URL として登録済み。base パス `/ayu3-web/` とリポ名は変えない
- 文言・レイアウトを変えたら ja / en の両方を確認する（hreflang・OGP・sitemap も 2 言語）

# サイトの作り替え — A 案「紙のスクラップ帳」実装プラン（改訂2・2026-10-05。Codex プランレビュー 2 ラウンドで GO・**実装済み**）

ユーザー決定（2026-10-05）: App Store のスクリーンショットを B 案「スクラップ」（紙の地・写真カード・テープ・手書き）に替えたので、
サイトもそれに合わせる。3 案の試作（`docs/redesign/proto.html?v=a|b|c`）から **A 案 = 全面が紙の地**を選択。
あわせてアプリ 1.5.0 の新しい仕上がり「トイカメラ」を載せる。子どもの写真（ストア 03 / 05 と同じ 5 枚）の掲載はユーザー了承済み。

`docs/DESIGN.md` §7 は「白地（当時の案 B）は不採用・墨一色の暗室」と決めていた。今回はその判断を**覆す**（ストアの棚が紙の世界に変わったため、
App Store → Web を同じ世界で通すほうを取る。アプリ本体は暗室のまま）。経緯は実装後に DESIGN.md へ追記する。

## 1. 変えるもの・変えないもの

| | 変える | 変えない |
|---|---|---|
| 見た目 | 地（墨 → 紙 `#f3ecde` + 点描）、見出し書体（明朝 → 手書き Yomogi）、写真の見せ方（白フチのカード・傾き・テープ・手描きの印） | 色のトークン 4 色（墨・紙・琥珀・録画の赤）。**赤は録画ボタンだけ**。時間は 3 秒の約数・倍数 |
| 構成 | 場面を 10 に組み直す（§2）。カレンダー（1 か月）→ 1 週間のカード。仕上がりは 3 秒の切り替え → 5 枚を並べる | 1 ページ・スクロールで時間が積もる筋。スクロールジャックなし |
| 文言 | 見出しをストア B 案の 6 枚に寄せる（§3） | コピーは `src/lib/copy.ts` に集約。英語は出荷済みの英語（アプリ・ストア説明文・**ストアスライド en**）を正とする |
| 技術 | `global.css` のトークン、全コンポーネントの markup / style、`prepare-assets.sh`、フォント。**開発依存に `@astrojs/check` と `typescript` を足す**（§3。実行時の依存は astro のみのまま） | Astro 5・素の CSS・最小限の vanilla JS（`main.ts` の出現・スクロール進行・動画制御の仕組みは流用） |
| 公開物 | OGP 画像（紙の地で作り直す）・`theme-color` | URL・base パス `/ayu3-web/`・hreflang・sitemap・JSON-LD・App Store / プライバシーのリンク・Plus の比較表の行（アプリの Paywall と同一） |

## 2. 場面（試作 A と同じ並び）

| # | コンポーネント | 見出し（ja） | 絵 | 動き（reduced-motion では最終状態を静止） |
|---|---|---|---|---|
| 1 | `Hero` | きょうも、3秒。 | 3 枚の重なり（子ども・キャンプ・乾杯）+ 録画ボタン「これだけ」+ 5 つの点 + CTA | 録画ボタンが 3 秒周期で呼吸（既存）。カードは読み込み時に 1 回だけ置かれる |
| 2 | `SceneClip` | 残したい瞬間だけ、3秒。 | カード 1 枚の中で 3 秒の動画（既存 `clip-yoru.mp4`）+ 録画表示 00:03 | 既存の動画制御（視界内だけ再生・タイムコード） |
| 3 | `SceneFive` | 今日は、何を残す？ | 5 つの点 + 女性の 1 日 5 枚の扇 | 既存 `data-progress="dots"`（点が 1 つずつ灯り、カードが 1 枚ずつ置かれる） |
| 4 | `SceneWeek`（新。`SceneMonth` を置き換え） | 毎日が、たまっていく。 | 男性の 1 週間（7 日・木曜はおやすみ・本数ぶんの重ね紙と点） | 既存 `data-progress="days"` を流用（日が 1 つずつ置かれる） |
| 5 | `SceneFilm` | つなげたら、映画。 | 子どもの 5 枚が横に並ぶ帯 | 既存 `data-progress="film"`（スクロールで横へ流れる） |
| 6 | `SceneFinish` | 色は、おまかせ。 | 仕上がり 5 枚を**1 枚ずつ別の写真**で: コーデ = そのまま / 乾杯 = あたたかい記憶 / 机 = モノクロ / 夜のソファ = セピア / 公園 = **トイカメラ**（テープ「あたらしい」）。当初は同じ自撮り 4 枚 + 公園だったが、2026-10-05 ユーザー指摘で変更 | 出現だけ。3 秒周期の切り替え（`data-finishes`）は**やめる**（5 枚を並べて見せる。JS が 1 つ減る） |
| 7 | `SceneMemory` | いつもの記録が、いつかの記憶に。 | 2 枚（そのままの記録 / いつかの記憶）+ テープのラベル | 出現だけ |
| 8 | `SceneLookback`（新） | 見返すと、なつかしい。 | 2 年前 ↔ きょう（子ども 2 枚） | 出現だけ |
| 9 | `ScenePlus` | もっと残したい日もある。 | 白い紙 1 枚に比較表（行は現行と同一）+ 価格 | 既存の ●→★ |
| 10 | `SceneEnd` | 記録は、あなたのもの。/ 3秒ずつ、人生を歩む。 | 札 3 つ + 錠 + アイコン + CTA + フッター | 出現だけ |

`SceneMonth.astro` は削除（カレンダーの文は 8 の本文へ移す）。場面内でペルソナを混ぜない（3 = 女性の 1 日、4 = 男性の 1 週間、5・8 = 子ども）は維持。
6 はストアの 4 枚目と同じく 1 枚ずつ別の写真（当初の「同じ 1 枚の 4 つの顔」は、同じ写真が 4 つ並んでバランスが悪いとユーザー指摘 → 変更）。

## 3. 文言（`copy.ts`）

- 見出しはストア B 案（`../03sec/store_screenshots/src/app/b/page.tsx` の `COPY`）と揃える。en もストアスライドの en をそのまま使う
  （"3 seconds a day." / "Days add up." / "Join them: a film." / "The look? Automatic." / "Look back. Feel it again." / "Your diary is yours alone."）。
- タグライン「3秒ずつ、人生を歩む。」は終幕と `<title>`・OGP に残す（meta は変更なし）。
- `finish.names` に「トイカメラ」/ "Toy Camera"（アプリの表示名 = `Localizable.xcstrings`）。本文に 1 行「ときどき、偶然かわいく撮れたトイカメラ。」。
  en は App Store の What's New 1.5.0 の en（`../03sec/docs/APPSTORE.md` §4）から取る。
- 型 `SceneCopy` は場面に合わせて組み直す（`month` → `week`、`lookback` を追加、手書きのメモ `note` を各場面に）。**ja と en は同じ型**。
  ただし現行の `npm run build` は `astro build` だけで**型検査をしていない**（Codex R1）。`package.json` の `build` を `astro check && astro build` にする
  （開発依存 `@astrojs/check` `typescript`。GitHub Actions の `withastro/action` も `npm run build` を呼ぶので CI でも落ちる）。
  配列の要素数（見出しの文節・比較表の行・週の 7 日）は型で縛れないので、要素数が決まっているものはタプル型にする（`[string, string]` など）。
- 見出しの折り返しは文節単位（`headline: string[]` の各要素を `inline-block` にする。現行の「2 要素なら間に改行」と同じ流儀）。
- 「あたらしい」のテープは 1.5.0 の間だけの札。次の機能版で外す（`copy.ts` の `finish.newLabel` を空にすれば消える作りにする）。

## 4. 素材（`scripts/prepare-assets.sh`）

- 写真の出どころをストアと同じ `../03sec/store_screenshots/public/patterns/`（`w1〜w5` `m1〜m5` `gen/*` `kids/*`）に寄せる。
  `card()` = 幅 480 の AVIF + JPEG（主役の 1 枚だけ 720 も）。**メタデータを落とした共通の中間 PNG を 1 枚作り、AVIF も JPEG もそこから作る**
  （ffmpeg が向きを画素に反映してからデコード → `-map_metadata -1 -map_chapters -1` で PNG に。JPEG も `sips` ではなく ffmpeg で中間 PNG から。Codex R1: 現行の JPEG は `sips` で作っていて AVIF 側だけ落としても効かない）。
  生成後に `exiftool` で AVIF / JPEG の両方に GPS・機種・日時のタグが無いことを確かめる（`prepare-assets.sh` の最後で検査し、残っていたら失敗させる）。
  子どもの写真を公開リポに入れるための保険（現状の素材に位置情報が無いことは確認済み）。
- 仕上がり 5 枚は**アプリのエンジンで描いた実物**。03sec 側に元画像を置く: `store_screenshots/public/patterns/looks/`
  （`w1-warmMemory.png` `w1-monochrome.png` `w1-sepia.png`。そのままは `w1.jpg`、トイカメラは追加済みの `m3-toycamera.jpg`）。
  作り方（`NewEffectPreviewHarness`）を 03sec の `APPSTORE.md` §3 に 1 行。現行の `effect-0..3`（エフェクト帯の切り出し）は使わなくなるので生成をやめる。
- 既存の `clip-yoru.mp4`・`memory-before/after`・アイコン類はそのまま。使わなくなる `app-home` `app-timeline` `woman-*` `man-*` `effect-*` は `public/media` から削除（参照が無いことを grep で確認してから）。
- **OGP**: 紙の地の 1200×630 を作り直す（ヒーローと同じ 3 枚 + 見出し。`scripts/make-ogp.sh` が Playwright で `docs/ogp.html` を撮る。生成物 `public/ogp.png` はコミット）。

## 5. フォント

- 見出し・手書きのメモ = **Yomogi**（SIL OFL。ストア B 案と同じ）。Google Fonts から読み込まず、**サブセットを自己ホスト**（現行の Shippori Mincho と同じ作法。外部リクエストなし・データ収集なしの方針を守る）。
- `scripts/subset-fonts.sh`（**手元で回す道具。CI では回さない**）: Python の FontTools + Brotli を `.cache/fontenv`（gitignore）の venv に入れ、
  Yomogi の TTF（google/fonts から取得。`public/fonts/OFL-Yomogi.txt` を同梱）を `pyftsubset` でサブセットして `public/fonts/yomogi-subset.woff2` を作る（ja / en 共通の 1 本）。
  文字は**手書き書体で出すもの**から集める。実装で変えた点: 文言の辞書を丸ごと入れると 128KB になったので、**ビルドした HTML（`dist/`）の手書き要素**（見出し・小見出し・メモ・テープ・札…。スクリプトの `HAND` の class）から拾う形にした → 236 字・54KB。手書きの class を増やしたら `HAND` にも足す。
- 抜けの検出は同じスクリプトの `--check`（生成済み woff2 の cmap に、いまの文字集合が全部あるか。**コミット前に手で回す** — `CLAUDE.md` に 1 行）。
  ビルドの必須段にはしない（CI に Python の道具立てを持ち込まない。字が欠けても丸ゴシック `Hiragino Maru Gothic ProN` → システムに落ちるだけで崩れない）。
- 本文はシステムゴシックのまま。Shippori Mincho は使わなくなるので preload と woff2 を外す。

## 6. スタイル

- `global.css` のトークン: `--paper: #f3ecde`（地）/ `--ink: #0b0a09`（文字）/ `--brown: #7a5a2e`（小見出し・メモ。地に対して 5.6:1）/ `--amber`（飾りだけ。文字には使わない）/ `--red`（録画ボタンだけ）。
  本文は墨 72%（地に対して 7:1 以上）。Plus 列の強調は琥珀の濃い側 `#8a5613`（白い紙に対して 4.5:1 以上を実測で確かめる）。`color-scheme: light`・`theme-color` は紙の色。
- 部品は Astro コンポーネントにする: `Card.astro`（白フチ・角丸・影・傾き・署名・`<picture>`）、`Tape.astro`、`Doodle.astro`（sparkle / heart / arrow / squiggle / lock の SVG。`aria-hidden`）。
  カードの位置と傾きは CSS 変数（`--x --y --w --r`）。**舞台の高さは `aspect-ratio`**（カード幅が % なので、固定の rem だと広い画面で重なる — 試作で踏んだ）。
- 幅: 〜899px は 1 段（最大 26rem）。900px〜 は文と絵の 2 段（試作のとおり）。375 / 390 / 768 / 1280 で横スクロールが出ないことを確かめる。
- 動き: 出現は現行の `data-reveal`（0.6s）。カードは「傾き 0 → 自分の角度」へ置かれる（transform だけ）。hover で拡大しない（レイアウトを動かさない）。
- タップ領域 44px 以上（言語切替・フッターのリンク）。フォーカスは墨の 2px リング。

## 7. JS（`main.ts`）

流用: 出現 / `dots` / `film` / `days` / 動画制御。削る: `data-finishes` の切り替え。足すものは無い。no-JS では全部表示（現行の `html.js` ゲートのまま）。
流用が成り立つための **DOM と CSS の決まり**（Codex R1。試作はここが違う）:

- **出現と傾きを同じ要素に掛けない**。`[data-reveal].on` は `transform: none` に戻すので、カード自身に付けると傾きが消える。
  `data-reveal` は場面の舞台（`.stage` など**傾かない入れ物**）に付け、カード（`Card.astro` の根）は自分の `rotate(var(--r))` を持つ。
  「置かれる」動きは入れ物の `.on` を親セレクタで受ける（`.stage.on .card { transform: rotate(var(--r)) }`、未出現は `rotate(0) translateY(8px)`）。
- **`film` は「窓」と「帯」を分ける**。`main.ts` は `[data-strip]` の**親**を表示窓として帯を `translate3d` で動かす。試作の `.strip` は自分がスクロール領域なので、
  `<div class="film-window"><div class="strip" data-strip>…</div></div>` にする。`html.js` かつ動きありのときだけ窓を `overflow: hidden`、
  **no-JS / reduced-motion では窓を `overflow-x: auto`（手で横スクロールできる）・帯の transform なし**。
- `dots`: `.dot` ×5・`.moment` ×5・`[data-count]`・`[data-moments]`（現行と同じクラス名）。扇のカードを `.moment` にし、`.on` で置かれる。
- `days`: 週の 7 日それぞれに `.rec`（おやすみの日も 1 つ。`.on` で置かれる）。
- 動画: `video[data-clip]` と `[data-timecode]` を `Card` の中に置く（`Card.astro` は `<slot>` で中身を受けられる）。
- `Card.astro` は `class` `style` `data-*` を根の要素へ渡す（`{...Astro.props}` の残りを展開）。親のスコープ付き CSS から触る箇所は `:global(.card)` で書く。

## 8. 進め方

1. ブランチ `redesign-scrapbook`。公開は main への push だけにする: 現行の `deploy.yml` は `workflow_dispatch` でどのブランチからでも公開できてしまうので、
   **`workflow_dispatch` を外す**（Codex R1 → R2: deploy ジョブを main 限定にするだけでは、別ブランチの手動実行が共通の concurrency で進行中の本番公開を取り消しうる。手動公開は使っていないので外すのが最小）。
2. 03sec: 仕上がりの元画像 3 枚を `patterns/looks/` に追加（ローカルコミット）。
3. ayu3-web: 素材とフォント → `global.css` と `Base.astro` → 部品（Card / Tape / Doodle）→ 場面を上から順に → `copy.ts`（ja / en）→ `main.ts` → OGP。
4. 検証（§9）→ Codex の diff レビュー（2 ラウンドまで）→ `docs/DESIGN.md` 追記・`README.md`・`CLAUDE.md`・`docs/screenshots/` 更新。試作 `docs/redesign/` は比較画像 2 枚だけ `docs/screenshots/redesign/` に残して削除。
5. **main への取り込みと push はユーザーの合図**。トイカメラを載せているので、公開は 1.5.0 の公開に合わせる（03sec の `HANDOVER.md` の手順に入っている）。

## 9. 検証

- `npm run build`（= `astro check && astro build`）が通る。わざと en の 1 項目を消して**落ちること**も 1 回確かめる。
- 生成された `dist/index.html` と `dist/en/index.html` で、canonical / hreflang（ja・en・x-default）/ OGP（og:image が絶対 URL）/ JSON-LD が現行と同じ形で出ている。
  `astro preview` を Playwright で開き、**画像・フォント・動画のリクエストに 404 が無い**（`withBase()` の付け忘れを捕まえる）。
- Playwright で ja / en × 375 / 390 / 768 / 1280 の全画面を撮って目で見る（`docs/screenshots/`）。`scrollWidth <= innerWidth` を機械で確かめる。
- `prefers-reduced-motion: reduce` と JS 無効の両方で、全場面が最終状態で読める。
- コントラスト: 本文・小見出し・表の強調を計算で確かめる（4.5:1 以上）。
- Lighthouse（モバイル）: Performance / Accessibility が現行の水準（0.99 / 1.00 付近）から大きく落ちない。LCP の要素は**実測で確かめてから**優先読み込みを付ける（見出しの文字か主役カードか）。
- 全画面の撮影だけでなく、途中までスクロールした状態（`dots` が 3 つ灯ったところ・帯が半分流れたところ）も撮る。
- 比較表は `<table>` の見出しセル（`<th scope>`）・写真の代替文（意味のある写真だけ。飾りは `alt=""`）を確かめる。
- 公開リポに入る写真に EXIF（位置情報）が無いことを、生成後のファイルで機械的に確かめる。

## 10. 受け入れる制約・やらないこと

- ダークモードの切り替えは作らない（紙の世界 1 つ）。アプリを開くと暗い世界に変わる差は受け入れる（ユーザーが A を選択）。
- 仕上がりの「同じ 1 本が静かに表情を変える」演出は無くなる（5 枚を並べるほうがトイカメラを足しやすく、動きに頼らない）。
- カレンダー（1 か月が満ちる）の場面は無くなる（1 週間のカードに置き換え）。
- 子どもの写真は公開リポの履歴に残る（あとで外しても履歴には残る。ユーザー了承済み。外すなら履歴の書き換えが要る）。

## 11. Codex レビュー記録

| R | 指摘 | 等級 | 採否 | 対応 |
|---|---|---|---|---|
| 1 | `npm run build` は型検査をしない。ja / en の欠けが出荷されうる | A | 採用 | `astro check && astro build`（開発依存 2 つ）。要素数はタプル型（§3） |
| 1 | `main.ts` の流用に DOM / CSS の決まりが抜けている（帯の窓・出現と傾きの衝突） | A | 採用 | §7 に明記 |
| 1 | フォント検査を Node でやるのは非現実的。対象も絞る | B | 採用 | FontTools の venv に寄せ、手元の `--check` に（§5） |
| 1 | JPEG は `sips` で作っていて EXIF が落ちない | B | 採用 | 共通の中間 PNG から両形式 + `exiftool` の検査（§4） |
| 1 | `workflow_dispatch` はブランチからでも公開できる | B | 採用 | deploy ジョブを main 限定に（§8） |
| 1 | 生成 HTML の canonical / hreflang / OGP・404・LCP の実測・途中スクロールの確認 | 提案 | 採用 | §9 |
| 2 | A なし。deploy ジョブを main 限定にしても、別ブランチの手動実行が進行中の公開を取り消しうる | B | 採用 | `workflow_dispatch` を外した（§8） |

**プランは R2 で GO: YES**（gpt-6-astra・high・2026-10-05）。

### 実装の記録（2026-10-05）

- ブランチ `redesign-scrapbook`。場面 10・部品 4（`Card` `Tape` `Doodle` `Headline`）・`copy.ts` / `moments.ts` 全面書き換え・`main.ts` は仕上がりの切り替えを削り、reduced motion で帯を動かさない 1 行だけ足した。
- プランからの差分: ①フォントの字の集め方（上）②`@astrojs/check` は 0.9.4 に固定し `@astrojs/language-server` を 2.15.4 に override
  （最新は `require(esm)` を使い、手元の Node 20.12 で動かない。CI の Node が上がったら外してよい）③ CSS を HTML に埋める（`inlineStylesheets: 'always'`。描画を止めるリクエストを無くす）
  ④ ヒーローの主役だけ `srcset`（480w / 720w）⑤ 見出しの上限を 2.7rem に（768px 幅で文節が 1 段の幅を超えた）。
- 検証（`scripts/verify-site.cjs`）: ja / en × 375 / 390 / 768 / 1280 で横はみ出しなし・404 なし・JS なしで全要素表示・canonical / hreflang ×3 / og:image 絶対 URL・Yomogi 読み込み。
  動きありで点 5 / カード 5・帯の translate を確認。Lighthouse（モバイル）: Performance 0.99 / Accessibility 1.0 / Best Practices 1.0・CLS 0（ja / en）。
  公開する写真のメタデータは `prepare-assets.sh` の検査で 0 件。

### 実装 diff のレビュー（2026-10-05・**Opus 5.5（Codex が利用上限のため）**。R1）

Codex（gpt-6-astra）は読み進めた途中で利用上限に当たった（2026-10-06 2:19 まで）。決まりどおり Opus 5.5 のサブエージェントで同じ観点を読み取り専用でレビュー。

| 指摘 | 等級 | 採否 | 対応 |
|---|---|---|---|
| 場面 2 の録画中の赤い点が、JS ありの全環境で消えている（週の場面用に足した共通ルール `html.js .rec { opacity: 0 }` に巻き込まれた。headless で実測） | A | 採用 | 共通ルールを**その場面の中だけ**に絞った（`[data-progress='days'] .rec` / `[data-progress='dots'] .moment`）。場面 2 の点は `.live` に改名。`verify-site.cjs` に「JS ありで点が見える」を追加 |
| 帯の窓 `tabindex="0"` が、動きあり（`overflow: hidden`）でも止まり先のまま = 何も起きない tab 停止 | B | 採用 | `main.ts` が帯を握るときに `tabindex` を外す（reduced motion / JS なしでは残す） |
| トイカメラの英文は 1.5.0 の What's New 原稿からで、1.5.0 の公開までは「出荷済みの英語」ではない | B | 対応不要 | 公開を 1.5.0 の公開に合わせる（§8-5）ので解消する |
| `exiftool` が無い環境ではメタデータ検査が黙って通る | B | 採用 | `prepare-assets.sh` の冒頭で道具の有無を確かめて止める |
| `subset-fonts.sh --check` が古い dist の字で判定する | B | 採用 | 毎回ビルドし直す |
| 320px 幅で手書きのメモが画面の外へ切れる見込み | B | 採用 | 右寄せのメモは右端からの距離で置く（`.handnote.end`）。`verify-site.cjs` に 320px と「メモ・テープ・札が画面の外へ出ていない」を追加 → 問題なし |
| `dots` の横スクロール（空振りするだけ）/ aspect-ratio 非対応（Safari 14 以前で舞台が潰れる。アプリは iOS 18 以上）/ 字集めの拾いすぎ / 検査対象のタグ | C | 一部採用 | 字集めは終幕の class を `.someday` に変えて拾いすぎを解消（222 字・52KB）。コメントの食い違いを訂正。ほかは見送り |

確認できたこと（レビュー側の実測）: Plus の比較表は変更前と完全一致 / `main.ts` と markup の対応 / 出現と傾きの衝突なし / メタデータ検査は注入した 6 種を検出 / 手書きの class 一覧と `HAND` の一致。
修正後に `verify-site.cjs` を再実行: **問題なし**（ja / en × 320〜1280）。diff レビューは 1 ラウンドで終了（致命は実測つきの 1 件で、番人を足して解消）。

### ユーザー確認での修正（2026-10-05・スマホのプレビューで）

| 指摘 | 対応 |
|---|---|
| 最初の録画ボタンを、水平方向で真ん中に | ボタンだけを流れに置いて中央へ。矢印と「これだけ」は右に添える（流れの外）。2 段の幅では従来どおり左から。番人: `verify-site.cjs`「1 段のとき録画ボタンは左右の真ん中」 |
| 「色は、おまかせ。」の写真が 2 種類しかなく、同じのが 4 つでバランスが悪い | 5 枚とも別の写真に（上の表）。見本はすべてアプリのエンジンで描き直した（`../03sec/store_screenshots/public/patterns/looks/`） || 「つなげたら、映画。」で、いちばん左の写真がすぐ左へ流れて見えない（2026-10-06） | 帯の進み具合を**写真の列の位置**から測る形に（`main.ts` の `film` に `progress`）。列の上端が画面の高さの 45% まで上がってから動き出し、5% に着くまでに流し切る。それまでは 1 枚目が見えたまま。番人: `verify-site.cjs`「列が画面に入った時点では帯が動いていない」 |
| サイトのいちばん冒頭に、アプリアイコンを示したい（2026-10-06） | 左上の印を「赤い点 + AYU3」→「アプリアイコン + AYU3」に（OGP 画像も同じ）。赤い点が減り、赤は録画ボタン（と録画中の表示）だけになった || 終幕にも、ストアの 6 枚目と同じ写真（ピアスを手に取る手元）を（2026-10-06） | 「記録は、あなたのもの。」の見出しの下にカード 1 枚 + テープ。`moments.ts` の `KEEPSAKE` |


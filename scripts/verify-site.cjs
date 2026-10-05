// 公開前の機械チェックと撮影（docs/REDESIGN_PLAN.md §9）。`npm run build` → `npx astro preview --port 4329` を立ててから:
//   PW_PATH="$(ls -d ~/.npm/_npx/*/node_modules/playwright | head -1)" node scripts/verify-site.cjs http://localhost:4329/ayu3-web/ docs/screenshots
// 見るもの: 横スクロールが出ない / 画像・フォント・動画に 404 が無い / JS なし・reduced motion でも全場面が見える /
// canonical・hreflang・OGP が出ている。全画面と、途中までスクロールした状態を撮る。
const { chromium } = require(process.env.PW_PATH || 'playwright');
const fs = require('fs');

(async () => {
  const [base, outDir] = process.argv.slice(2);
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const problems = [];
  const note = (m) => { problems.push(m); console.log('NG ' + m); };

  async function open(url, opts) {
    const ctx = await browser.newContext({ deviceScaleFactor: 2, ...opts });
    const page = await ctx.newPage();
    page.on('response', (r) => { if (r.status() >= 400) note(`${r.status()} ${r.url()}`); });
    page.on('requestfailed', (r) => note(`failed ${r.url()}`));
    await page.goto(url, { waitUntil: 'networkidle' });
    return { ctx, page };
  }
  const scrollThrough = (page) => page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.5) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); }
    scrollTo(0, 0);
  });

  for (const lang of ['ja', 'en']) {
    const url = base + (lang === 'en' ? 'en/' : '');
    for (const width of [320, 375, 390, 768, 1280]) {
      const { ctx, page } = await open(url, { viewport: { width, height: width < 700 ? 812 : 900 }, reducedMotion: 'reduce' });
      await scrollThrough(page); await page.waitForTimeout(500);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (over > 0) note(`${lang} ${width}px: 横に ${over}px はみ出している`);
      // 手書きのメモ・テープが画面の外へ切れていないか（body は overflow-x: hidden なので scrollWidth では分からない）
      const cut = await page.evaluate(() => [...document.querySelectorAll('.handnote, .tape, .cap, .pill, .only')].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1); }).map((el) => el.textContent.trim() || el.className));
      if (cut.length) note(`${lang} ${width}px: 画面の外へ切れている: ${cut.join(' / ')}`);
      // 1 段のとき、ヒーローの録画ボタンは左右の真ん中
      if (width < 900) {
        const off = await page.evaluate(() => { const r = document.querySelector('.hero .recdot').getBoundingClientRect(); return Math.abs((r.left + r.right) / 2 - innerWidth / 2); });
        if (off > 1.5) note(`${lang} ${width}px: 録画ボタンが真ん中から ${off.toFixed(1)}px ずれている`);
      }
      // 見出しが 3 行以上に折れていないか（文節の途中で折れた兆候）
      const tall = await page.evaluate(() => [...document.querySelectorAll('.headline')].filter((h) => h.getBoundingClientRect().height > parseFloat(getComputedStyle(h).lineHeight) * 2.6).map((h) => h.textContent.trim()));
      if (tall.length) note(`${lang} ${width}px: 見出しが 3 行以上: ${tall.join(' / ')}`);
      if (width === 390 || width === 1280) await page.screenshot({ path: `${outDir}/${lang}-${width}.png`, fullPage: true });
      await ctx.close();
    }
    // 動きあり: 途中までスクロールした状態（点が灯る・帯が流れる）
    {
      const { ctx, page } = await open(url, { viewport: { width: 390, height: 812 } });
      // 帯は、写真の列が画面に入りきった時点ではまだ動いていない（1 枚目が見える）
      await page.evaluate(() => { const el = document.querySelector('.film-window'); scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight * 0.55); });
      await page.waitForTimeout(500);
      const early = await page.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('[data-strip]')).transform).m41);
      if (Math.abs(early) > 1) note(`${lang}: 帯が、列が画面に入った時点でもう ${early.toFixed(0)}px 流れている`);
      await page.screenshot({ path: `${outDir}/${lang}-390-film-enter.png` });
      for (const sel of ['.five', '.week', '.film']) {
        await page.evaluate((s) => { const el = document.querySelector(s); scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight * 0.35); }, sel);
        await page.waitForTimeout(900);
        await page.screenshot({ path: `${outDir}/${lang}-390-mid-${sel.slice(1)}.png` });
      }
      const state = await page.evaluate(() => ({
        dots: document.querySelectorAll('.five .dot.on').length,
        moments: document.querySelectorAll('.five .moment.on').length,
        strip: getComputedStyle(document.querySelector('[data-strip]')).transform,
      }));
      console.log(`${lang} 動きあり:`, JSON.stringify(state));
      if (state.dots === 0) note(`${lang}: 点が灯っていない（dots）`);
      // 場面をまたいだ巻き込みの番人: 録画中の赤い点は JS ありでも見えている
      const live = await page.evaluate(() => getComputedStyle(document.querySelector('.clip .live')).opacity);
      if (live === '0') note(`${lang}: 場面 2 の録画中の点が見えない`);
      if (await page.evaluate(() => document.querySelector('.film-window').hasAttribute('tabindex'))) note(`${lang}: 動きありなのに帯の窓がキーボードの止まり先のまま`);
      await ctx.close();
    }
    // JS なし: すべて見えること
    {
      const { ctx, page } = await open(url, { viewport: { width: 390, height: 812 }, javaScriptEnabled: false });
      const hidden = await page.evaluate(() => [...document.querySelectorAll('[data-reveal], .moment, .rec')].filter((el) => getComputedStyle(el).opacity !== '1').length);
      if (hidden) note(`${lang} JS なし: 見えない要素が ${hidden} 個`);
      await page.screenshot({ path: `${outDir}/${lang}-390-nojs.png`, fullPage: true });
      await ctx.close();
    }
    // head の公開物
    {
      const { ctx, page } = await open(url, { viewport: { width: 390, height: 812 } });
      const head = await page.evaluate(() => ({
        canonical: document.querySelector('link[rel=canonical]')?.href,
        hreflang: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map((l) => l.hreflang + '=' + l.href),
        ogImage: document.querySelector('meta[property="og:image"]')?.content,
        title: document.title,
        lang: document.documentElement.lang,
        font: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family),
      }));
      console.log(`${lang} head:`, JSON.stringify(head));
      if (!head.canonical || head.hreflang.length !== 3 || !/^https:\/\//.test(head.ogImage || '')) note(`${lang}: canonical / hreflang / og:image を確認`);
      if (!head.font.some((f) => /Yomogi/.test(f))) note(`${lang}: Yomogi が読み込まれていない`);
      await ctx.close();
    }
  }
  await browser.close();
  console.log(problems.length ? `\n問題 ${problems.length} 件` : '\nOK: 問題なし');
  process.exit(problems.length ? 1 : 0);
})();

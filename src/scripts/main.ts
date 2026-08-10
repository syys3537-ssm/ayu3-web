/**
 * ページ全体のふるまい。
 * - [data-reveal]      … 視界に入ったら .on（出現はCSS側）
 * - [data-progress]    … スクロール進行を各シーンの演出へ変換
 * - video[data-clip]   … 視界内だけ再生・タイムコード更新
 * - [data-finishes]    … 仕上がりの3秒周期の切り替え
 * スクロールジャックはしない。読むこと・止めることを常に優先する。
 */

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData =
  'connection' in navigator &&
  (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData === true;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/* ---------- 出現 ---------- */
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduced) {
  revealEls.forEach((el) => el.classList.add('on'));
} else {
  const io = new IntersectionObserver(
    (entries, obs) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('on');
          obs.unobserve(e.target);
        }
      }
    },
    { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
  );
  revealEls.forEach((el) => io.observe(el));
}

/* ---------- スクロール進行 ---------- */
interface ProgressScene {
  el: HTMLElement;
  kind: string;
  apply: (p: number) => void;
}

const scenes: ProgressScene[] = [];

for (const el of document.querySelectorAll<HTMLElement>('[data-progress]')) {
  const kind = el.dataset.progress!;

  if (kind === 'dots') {
    const dots = el.querySelectorAll<HTMLElement>('.dot');
    const moments = el.querySelectorAll<HTMLElement>('.moment');
    const count = el.querySelector<HTMLElement>('[data-count]');
    const row = el.querySelector<HTMLElement>('[data-moments]');
    let last = -1;
    scenes.push({
      el,
      kind,
      apply(p) {
        // 20%までは0本のまま「間」を作り、その後1本ずつ
        const lit = clamp(Math.floor((p - 0.12) / 0.15) + 1, 0, 5);
        if (lit === last) return;
        last = lit;
        dots.forEach((d, i) => d.classList.toggle('on', i < lit));
        moments.forEach((m, i) => m.classList.toggle('on', i < lit));
        if (count) count.textContent = `${lit} / 5`;
        // 現れた1枚を列の中央へ（横スクロールが必要な幅のときだけ）
        if (row && !reduced && lit > 0 && row.scrollWidth > row.clientWidth) {
          const item = moments[lit - 1]!;
          row.scrollTo({
            left: item.offsetLeft - (row.clientWidth - item.clientWidth) / 2,
            behavior: 'smooth',
          });
        }
      },
    });
  }

  if (kind === 'film') {
    const strip = el.querySelector<HTMLElement>('[data-strip]');
    const wrap = strip?.parentElement;
    if (strip && wrap) {
      let shift = 0;
      const measure = () => {
        shift = Math.max(0, strip.scrollWidth - wrap.clientWidth);
      };
      measure();
      addEventListener('resize', measure, { passive: true });
      scenes.push({
        el,
        kind,
        apply(p) {
          strip.style.transform = `translate3d(${(-p * shift).toFixed(1)}px, 0, 0)`;
        },
      });
    }
  }

  if (kind === 'days') {
    const recs = el.querySelectorAll<HTMLElement>('.rec');
    let last = -1;
    scenes.push({
      el,
      kind,
      apply(p) {
        const lit = clamp(Math.floor(p * (recs.length + 1.5)), 0, recs.length);
        if (lit === last) return;
        last = lit;
        recs.forEach((r, i) => r.classList.toggle('on', i < lit));
      },
    });
  }
}

if (reduced) {
  // 動きなしでも内容が完全に伝わる最終状態へ
  for (const s of scenes) s.apply(1);
} else if (scenes.length > 0) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight;
    for (const s of scenes) {
      const r = s.el.getBoundingClientRect();
      const p =
        s.el.dataset.pin !== undefined
          ? clamp(-r.top / (r.height - vh), 0, 1) // pinされた尺の消化率
          : clamp((vh * 0.82 - r.top) / Math.min(r.height, vh * 0.85), 0, 1);
      s.apply(p);
    }
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  update();
}

/* ---------- 3秒クリップ ---------- */
const video = document.querySelector<HTMLVideoElement>('video[data-clip]');
if (video) {
  const figure = video.closest('figure');
  const tc = document.querySelector<HTMLElement>('[data-timecode]');
  if (reduced || saveData) {
    // 自動再生しない。posterと「00:03」で内容は伝わる
    if (tc) tc.textContent = '00:03';
  } else {
    const vio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            void video.play().catch(() => {});
            figure?.classList.add('playing');
          } else {
            video.pause();
            figure?.classList.remove('playing');
          }
        }
      },
      { threshold: 0.4 },
    );
    vio.observe(video);
    if (tc) {
      video.addEventListener('timeupdate', () => {
        const s = clamp(Math.ceil(video.currentTime || 0.001), 1, 3);
        tc.textContent = `00:0${s}`;
      });
    }
  }
}

/* ---------- 仕上がりの切り替え（3秒ごと・視界内のみ） ---------- */
const stage = document.querySelector<HTMLElement>('[data-finishes]');
if (stage && !reduced) {
  const variants = stage.querySelectorAll<HTMLElement>('.variant');
  let cur = 0;
  let timer: ReturnType<typeof setInterval> | undefined;
  const step = () => {
    variants[cur]!.classList.remove('cur');
    cur = (cur + 1) % variants.length;
    variants[cur]!.classList.add('cur');
  };
  const sio = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting && timer === undefined) {
          timer = setInterval(step, 3000);
        } else if (!e.isIntersecting && timer !== undefined) {
          clearInterval(timer);
          timer = undefined;
        }
      }
    },
    { threshold: 0.3 },
  );
  sio.observe(stage);
}

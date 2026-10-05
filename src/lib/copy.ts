/**
 * 2言語のコピー辞書。
 * 英語は新規に書き起こさず、出荷済みの文言を正とする:
 * アプリ内ローカリゼーション（Localizable.xcstrings）、App Store説明文（docs/APPSTORE.md）、
 * ストアスライド B 案「スクラップ」（../03sec/store_screenshots/src/app/b/page.tsx の COPY）。
 *
 * 2026-10-05: サイトを A 案「紙のスクラップ帳」に作り替えた（docs/REDESIGN_PLAN.md）。
 * 見出しはストアの 6 枚と同じ言葉。場面は Hero → Clip → Five → Week → Film → Finish → Memory → Lookback → Plus → End。
 *
 * 型の決まり: 要素数が決まっているものはタプルにする（`npm run build` = `astro check && astro build` が、
 * ja / en の片方の入れ忘れ・数の食い違いを落とす）。
 */
export type Lang = 'ja' | 'en';

/** 見出しの文節。各要素は途中で折り返さない（ja は詰めて、en は空白でつなぐ） */
export type Phrases = [string, ...string[]];

export interface SceneCopy {
  meta: { title: string; description: string };
  hero: {
    headline: Phrases;
    sub: string;
    /** 録画ボタンの横の手書き「これだけ」 */
    only: string;
    /** 5 つの点の下「1日5本まで」 */
    limit: string;
    recAria: string;
    dotsAria: string;
    cardsAria: string;
    cta: string;
    fine: string;
    ariaLabel: string;
  };
  clip: {
    kicker: string;
    headline: Phrases;
    body: string[];
    note: string;
    videoAria: string;
  };
  five: {
    kicker: string;
    headline: Phrases;
    dotsAria: string;
    body: string[];
  };
  week: {
    headline: Phrases;
    sub: string;
    days: [string, string, string, string, string, string, string];
    rest: string;
    tape: string;
    note: string;
    aria: string;
    /** 「2本」のように、その日の本数を読み上げる（{n} を数字に置き換える） */
    countAria: string;
  };
  film: { kicker: string; headline: Phrases; note: string; body: string[]; aria: string };
  finish: {
    kicker: string;
    headline: Phrases;
    sub: string;
    /** アプリのエフェクト表示名（そのまま / あたたかい記憶 / モノクロ / セピア / トイカメラ） */
    names: [string, string, string, string, string];
    /** 新しい仕上がりに貼るテープ。空文字にすると出ない（次の機能版で外す） */
    newLabel: string;
    altPrefix: string;
    body: string[];
  };
  /** リールを手描きの絵のように描き直す「いつかの記憶」。画像はアプリ同梱のモデルで描いた本物 */
  memory: {
    kicker: string;
    headline: Phrases;
    beforeLabel: string;
    afterLabel: string;
    pairAria: string;
    body: string[];
  };
  lookback: {
    headline: Phrases;
    ago: string;
    today: string;
    pairAria: string;
    body: string[];
  };
  plus: {
    marksAria: string;
    kicker: string;
    headline: Phrases;
    /** Free / Plus の比較表。行はアプリの Paywall（PlusView）の実物と同一に保つ */
    compareAria: string;
    featureHeader: string;
    compare: { name: string; detail?: string; free: string; plus: string }[];
    /** null = 金額を出さない（priceLineだけを静かに置く）。
     * アプリはStoreKitのdisplayPriceでストアフロント価格を出すため、
     * 通貨が確定しない英語版ではWebに金額を固定しない */
    price: string | null;
    priceLine: string;
    small: string[];
  };
  end: {
    headline: Phrases;
    pills: [string, string, string];
    iconAlt: string;
    memory: string;
    tagline: string;
    cta: string;
    fine: string;
    privacy: string;
    navAria: string;
    privacyLink: string;
    supportLink: string;
  };
  skipLink: string;
  langSwitch: { label: string; href: string; hrefLang: Lang };
}

export const COPY: Record<Lang, SceneCopy> = {
  ja: {
    meta: {
      title: 'AYU3 — 3秒ずつ、人生を歩む。 編集なしの3秒動画日記',
      description:
        '今日を3秒だけ残す動画日記アプリ。撮ったら終わり、編集はありません。' +
        '見返すときには、その日の空気に合わせた仕上がりがついています。' +
        'ときどき、リールに特別なエフェクトがかかって、遠い日の思い出のような「いつかの記憶」になります。iPhone向け・無料。',
    },
    hero: {
      headline: ['きょうも、', '3秒。'],
      sub: '撮るだけ。編集も、保存ボタンもない',
      only: 'これだけ',
      limit: '1日5本まで',
      recAria: '録画ボタン',
      dotsAria: '今日の5本のうち、3本を撮ったところ',
      cardsAria: '3秒の記録が3枚。とうもろこしを食べる子ども、焚き火を囲む夜、乾杯の笑顔',
      cta: 'App Store で手に入れる',
      fine: 'iPhone向け・無料',
      ariaLabel: 'AYU3 — きょうも、3秒。編集なしの3秒動画日記',
    },
    clip: {
      kicker: '編集なしの3秒動画日記',
      headline: ['残したい瞬間だけ、', '3秒。'],
      body: ['長く残さなくていい。編集も、保存ボタンもいらない。'],
      note: '撮ったら、おしまい',
      videoAria: '3秒のクリップの例。夜のソファで本を読んでいる手元',
    },
    five: {
      kicker: '1日にとれるのは、5本まで',
      headline: ['今日は、', '何を残す？'],
      dotsAria: '今日の5つの点。撮るたびにひとつ灯る',
      body: [
        'かぎりがあるから、なんでもない瞬間が選ばれていく。',
        '撮り逃した日を、責めたりはしない。',
      ],
    },
    week: {
      headline: ['毎日が、', 'たまっていく。'],
      sub: '撮り逃した日は、空いたまま。それでいい',
      days: ['月', '火', '水', '木', '金', '土', '日'],
      rest: 'おやすみ',
      tape: '9月 1週目',
      note: 'カレンダーが、埋まっていく',
      aria: 'ある1週間の記録。撮った日には写真が置かれ、撮らなかった木曜は空いたまま',
      countAria: '{n}本',
    },
    film: {
      kicker: '3秒 × 5本 = 15秒の日記',
      headline: ['つなげたら、', '映画。'],
      note: '勝手に、できあがる',
      body: ['つなぎ合わせるのは、アプリの仕事。', '3日つづけると、はじめての1本ができあがる。'],
      aria: '5本の記録がひと続きに並ぶ。赤ちゃんの昼寝から、歩けるようになった今まで',
    },
    finish: {
      kicker: '開くまで、わからない',
      headline: ['色は、', 'おまかせ。'],
      sub: '明るさや時間に合わせて、勝手に仕上がる',
      names: ['そのまま', 'あたたかい記憶', 'モノクロ', 'セピア', 'トイカメラ'],
      newLabel: 'あたらしい',
      altPrefix: '仕上がり',
      body: [
        '夜の帰り道、昼のひだまり、いつかのセピア。',
        'ときどき、偶然かわいく撮れたトイカメラ。',
        '同じ毎日が、すこしずつ違う顔で残っていく。',
      ],
    },
    memory: {
      kicker: '毎日が、遠い日の思い出のように',
      headline: ['いつもの記録が、', 'いつかの記憶に。'],
      beforeLabel: 'そのままの記録',
      afterLabel: 'いつかの記憶',
      pairAria: '同じリールの2つの見え方。左はそのままの記録、右は遠い日の思い出のような手触りになった「いつかの記憶」',
      body: [
        'ときどき、週や月のリールに、特別なエフェクトがかかる。',
        '開くと、いつもの記録が、ずっと昔の思い出みたいに見える。',
        'Plus なら、どのリールも好きなときに「いつかの記憶」で見られる。すべて iPhone の中で。',
      ],
    },
    lookback: {
      headline: ['見返すと、', 'なつかしい。'],
      ago: '2年前',
      today: 'きょう',
      pairAria: '同じ子の2年前と今日。昼寝をしていた赤ちゃんが、手をつないで歩いている',
      body: [
        '3秒でも、あの日の思い出まで戻ってくる。',
        'カレンダーから日を選べば、その日がひとつづきに再生。',
        '1か月をまとめれば、あなたの短編映画になる。',
      ],
    },
    plus: {
      marksAria: '5つの点に、5つの星が加わる',
      kicker: 'AYU3 Plus',
      headline: ['もっと残したい', '日もある。'],
      compareAria: 'Free と Plus の機能比較',
      featureHeader: '機能',
      compare: [
        { name: '3秒撮影', free: '○', plus: '○' },
        { name: '1日の記録', free: '5本', plus: '10本' },
        { name: '自動仕上げ', free: '○', plus: '○' },
        { name: 'あとから仕上がり変更', free: '−', plus: '○' },
        { name: '選んでつくるリール', free: '−', plus: '○' },
        { name: 'リールに含めない動画を選ぶ', free: '−', plus: '○' },
        { name: 'リールの仕上がりを揃える', free: '−', plus: '○' },
        { name: 'いつかの記憶', detail: '（特別なエフェクト）', free: 'ときどき届く', plus: 'いつでも' },
        { name: '今後追加される Plus 機能', free: '−', plus: '○' },
      ],
      price: '¥2,800',
      priceLine: '・一度きり',
      small: [
        'サブスクリプションではありません。ファミリー共有に対応。',
        '無料のまま、ずっと使えます。Plusは、もっと残したい人のための拡張です。',
      ],
    },
    end: {
      headline: ['記録は、', 'あなたのもの。'],
      pills: ['アカウントなし', 'オフラインでも撮れる', '写真にも保存できる'],
      iconAlt: 'AYU3のアプリアイコン',
      memory: '何気ない今日も、いつか大切な記憶になる。',
      tagline: '3秒ずつ、人生を歩む。',
      cta: 'App Store で手に入れる',
      fine: 'iPhone向け・無料（AYU3 Plusはアプリ内購入）',
      privacy: '記録は端末の中と、あなたの iCloud だけ。AYU3 のサーバーはありません。iCloud バックアップ（任意）をオンにすれば、機種を変えても記録はそのまま。',
      navAria: '関連リンク',
      privacyLink: 'プライバシーポリシー',
      supportLink: 'サポート',
    },
    skipLink: '本文へスキップ',
    langSwitch: { label: 'EN', href: 'en/', hrefLang: 'en' },
  },

  en: {
    meta: {
      title: 'AYU3 — Walking through life, 3 seconds at a time. A 3-second video diary',
      description:
        'A video diary that keeps just 3 seconds of your day. Record and you’re done — ' +
        'no editing. Each clip comes back with its own finish, and now and then a special effect ' +
        'turns a reel into a distant memory. For iPhone. Free.',
    },
    hero: {
      headline: ['3 seconds', 'a day.'],
      sub: 'Just record. No editing, no saving.',
      only: 'That’s it',
      limit: 'Up to 5 a day',
      recAria: 'The record button',
      dotsAria: 'Three of today’s five clips recorded',
      cardsAria: 'Three 3-second clips: a child eating corn, a night by the campfire, a smile over a toast',
      cta: 'Download on the App Store',
      fine: 'For iPhone · Free',
      ariaLabel: 'AYU3 — 3 seconds a day. A video diary with no editing',
    },
    clip: {
      kicker: 'A 3-second video diary',
      headline: ['Keep today,', 'in 3 seconds.'],
      body: ['You don’t have to keep much. No editing, no save button.'],
      note: 'Record, and you’re done.',
      videoAria: 'A sample 3-second clip: reading a book on the sofa at night',
    },
    five: {
      kicker: 'Five clips a day. That’s the limit.',
      headline: ['What will you', 'keep today?'],
      dotsAria: 'Today’s five dots. One lights up with every clip.',
      body: [
        'Because there’s a limit, the ordinary moments get chosen.',
        'And a missed day is never held against you.',
      ],
    },
    week: {
      headline: ['Days', 'add up.'],
      sub: 'Missed a day? Leave it blank.',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      rest: 'rest',
      tape: 'Sept, week 1',
      note: 'The calendar fills in',
      aria: 'One week of clips. Recorded days carry a photo; the Thursday that was missed stays blank',
      countAria: '{n} clips',
    },
    film: {
      kicker: '3 sec × 5 clips = a 15-second diary',
      headline: ['Join them:', 'a film.'],
      note: 'Made on its own',
      body: ['Stitching them together is the app’s job.', 'Record on three days, and your first little film appears.'],
      aria: 'Five clips in one strip, from a napping baby to a toddler walking hand in hand',
    },
    finish: {
      kicker: 'You won’t know until you watch.',
      headline: ['The look?', 'Automatic.'],
      sub: 'Matched to the light and time of day',
      names: ['Original', 'Warm memory', 'Monochrome', 'Sepia', 'Toy Camera'],
      newLabel: 'New',
      altPrefix: 'A clip with the finish',
      body: [
        'A night walk home, a sunlit noon, a sudden sepia —',
        'and now and then, a lucky shot from a toy camera.',
        'The same everyday life, kept in slightly different faces.',
      ],
    },
    memory: {
      kicker: 'Everyday life, like a memory from long ago',
      headline: ['Your everyday,', 'as a distant memory.'],
      beforeLabel: 'As recorded',
      afterLabel: 'Distant Memory',
      pairAria: 'The same reel two ways: as recorded on the left, and with the feel of a memory from long ago as a “Distant Memory” on the right',
      body: [
        'Every so often, a special effect settles on your weekly or monthly reel.',
        'Open it, and your everyday clips feel like a memory from long ago.',
        'With Plus, watch any reel as a Distant Memory whenever you like. All on your iPhone.',
      ],
    },
    lookback: {
      headline: ['Look back.', 'Feel it again.'],
      ago: '2 years ago',
      today: 'today',
      pairAria: 'The same child two years ago and today: a napping baby, and a toddler walking hand in hand',
      body: [
        'Even 3 seconds bring the day back.',
        'Pick a day on the calendar to play it in one piece.',
        'Play a whole month, and it becomes your own short film.',
      ],
    },
    plus: {
      marksAria: 'Five stars join the five dots',
      kicker: 'AYU3 Plus',
      headline: ['Some days,', 'you want to keep more.'],
      compareAria: 'Feature comparison between Free and Plus',
      featureHeader: 'Feature',
      compare: [
        { name: '3-second clips', free: '○', plus: '○' },
        { name: 'Clips per day', free: '5', plus: '10' },
        { name: 'Automatic finish', free: '○', plus: '○' },
        { name: 'Change the finish later', free: '−', plus: '○' },
        { name: 'Reels you pick (dates or clips)', free: '−', plus: '○' },
        { name: 'Choose clips to leave out of reels', free: '−', plus: '○' },
        { name: 'One look for a whole reel', free: '−', plus: '○' },
        { name: 'Distant Memory', detail: '(a special effect)', free: 'Arrives sometimes', plus: 'Anytime' },
        { name: 'Future Plus features', free: '−', plus: '○' },
      ],
      price: null,
      priceLine: 'One-time purchase',
      small: [
        'Your local price is shown on the App Store. Not a subscription.',
        'Family Sharing supported. Free stays free, forever —',
        'Plus is for the days you want to keep more.',
      ],
    },
    end: {
      headline: ['Your diary', 'is yours alone.'],
      pills: ['No account', 'Works offline', 'Save to Photos too'],
      iconAlt: 'The AYU3 app icon',
      memory: 'Even an ordinary today will someday be a treasured memory.',
      tagline: 'Walking through life, 3\u00a0seconds at a time.',
      cta: 'Download on the App Store',
      fine: 'For iPhone · Free (AYU3 Plus is an in-app purchase)',
      privacy: 'Your recordings stay on your device and in your own iCloud. AYU3 has no servers. Turn on the optional iCloud backup and your diary follows you to a new phone.',
      navAria: 'Related links',
      privacyLink: 'Privacy Policy',
      supportLink: 'Support',
    },
    skipLink: 'Skip to content',
    langSwitch: { label: '日本語', href: '', hrefLang: 'ja' },
  },
};

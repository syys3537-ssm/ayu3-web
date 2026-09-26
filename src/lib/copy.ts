/**
 * 2言語のコピー辞書。
 * 英語は新規に書き起こさず、出荷済みの文言を正とする:
 * アプリ内ローカリゼーション（Localizable.xcstrings）、App Store説明文（docs/APPSTORE.md Part 2-EN）、
 * ストアスライド（store_screenshots）。
 */
export type Lang = 'ja' | 'en';

export interface SceneCopy {
  meta: { title: string; description: string };
  hero: { tagline: string; sub: string; ariaLabel: string };
  clip: {
    kicker: string;
    headline: string[]; // 2要素なら間にモバイル用改行が入る
    body: string[];
    videoAria: string;
  };
  five: {
    kicker: string;
    headline: string[];
    dotsAria: string;
    body: string[];
  };
  film: { kicker: string; headline: string[]; body: string[] };
  finish: {
    kicker: string;
    headline: string[];
    names: string[]; // アプリのエフェクト表示名（そのまま/Original の順で4種）
    altPrefix: string;
    body: string[];
  };
  /** 1.3.0: リールを手描きの絵のように描き直す「いつかの記憶」。画像はアプリ同梱のモデルで描いた本物 */
  memory: {
    kicker: string;
    headline: string[];
    beforeLabel: string;
    afterLabel: string;
    pairAria: string;
    body: string[];
  };
  month: {
    kicker: string;
    headline: string[];
    calTitle: string;
    calDescription: string;
    body: string[];
  };
  plus: {
    marksAria: string;
    kicker: string;
    headline: string[];
    /** Free / Plus の比較表。行はアプリの Paywall（PlusView）の実物と同一に保つ */
    compareAria: string;
    compare: { name: string; detail?: string; free: string; plus: string }[];
    /** null = 金額を出さない（priceLineだけを静かに置く）。
     * アプリはStoreKitのdisplayPriceでストアフロント価格を出すため、
     * 通貨が確定しない英語版ではWebに金額を固定しない */
    price: string | null;
    priceLine: string;
    small: string[];
  };
  end: {
    iconAlt: string;
    memory: string;
    headline: string;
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
      tagline: '3秒ずつ、人生を歩む。',
      sub: '編集なしの、3秒動画日記。',
      ariaLabel: 'AYU3 — 3秒ずつ、人生を歩む。',
    },
    clip: {
      kicker: '編集なしの3秒動画日記',
      headline: ['残したい瞬間だけ、', '3秒。'],
      body: ['長く残さなくていい。編集も、保存ボタンもいらない。', '撮ったら、その場でおしまい。'],
      videoAria: '3秒のクリップの例。夜のソファで本を読んでいる手元',
    },
    five: {
      kicker: '1日にとれるのは、5本まで',
      headline: ['今日は、何を残す？'],
      dotsAria: '今日の5つの点。撮るたびにひとつ灯る',
      body: [
        'かぎりがあるから、なんでもない瞬間が選ばれていく。',
        '撮り逃した日を、責めたりはしない。',
      ],
    },
    film: {
      kicker: '3秒 × 5本が、ひと続きに',
      headline: ['毎日が、1本の映画に。'],
      body: ['つなぎ合わせるのは、アプリの仕事。', '3日つづけると、はじめての1本ができあがる。'],
    },
    finish: {
      kicker: 'エフェクトは自動・毎回抽選',
      headline: ['開くまで、わからない。'],
      names: ['そのまま', 'あたたかい記憶', 'モノクロ', 'セピア'],
      altPrefix: '仕上がり',
      body: [
        '明るさや時間帯に合わせて、仕上がりは自動で決まる。',
        '夜の帰り道、昼のひだまり、いつかのセピア。',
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
    month: {
      kicker: '動画が、日記になる',
      headline: ['今日の3秒は、', '今日しか撮れない。'],
      calTitle: '2026年8月',
      calDescription:
        '2026年8月のカレンダー。撮った日にだけ、その日の記録の数だけ琥珀色の点が灯る。',
      body: [
        'カレンダーから日を選べば、その日がひとつづきに再生。',
        '1か月をまとめれば、あなたの短編映画になる。',
      ],
    },
    plus: {
      marksAria: '5つの点に、5つの星が加わる',
      kicker: 'AYU3 Plus',
      headline: ['もっと残したい日もある。'],
      compareAria: 'Free と Plus の機能比較',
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
      iconAlt: 'AYU3のアプリアイコン',
      memory: '何気ない今日も、いつか大切な記憶になる。',
      headline: '3秒ずつ、人生を歩む。',
      cta: 'App Store で手に入れる',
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
      // 「3 seconds」で泣き別れしないようNBSPで結ぶ
      tagline: 'Walking through life, 3 seconds at a time.',
      sub: 'A video diary. No editing.',
      ariaLabel: 'AYU3 — Walking through life, 3 seconds at a time.',
    },
    clip: {
      kicker: 'A 3-second video diary',
      headline: ['Keep today,', 'in 3 seconds.'],
      body: ['You don’t have to keep much. No editing, no save button.', 'Record, and you’re done.'],
      videoAria: 'A sample 3-second clip: reading a book on the sofa at night',
    },
    five: {
      kicker: 'Five clips a day. That’s the limit.',
      headline: ['What will you keep today?'],
      dotsAria: 'Today’s five dots. One lights up with every clip.',
      body: [
        'Because there’s a limit, the ordinary moments get chosen.',
        'And a missed day is never held against you.',
      ],
    },
    film: {
      kicker: '5 clips × 3 sec, in one piece',
      headline: ['Every day, a little film.'],
      body: ['Stitching them together is the app’s job.', 'Record on three days, and your first little film appears.'],
    },
    finish: {
      kicker: 'Effects picked automatically',
      headline: ['You won’t know until you watch.'],
      names: ['Original', 'Warm memory', 'Monochrome', 'Sepia'],
      altPrefix: 'The same clip with the finish',
      body: [
        'Each clip is finished to match its light and time of day.',
        'A night walk home, a sunlit noon, a sudden sepia —',
        'the same everyday life, kept in slightly different faces.',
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
    month: {
      kicker: 'Videos become a diary',
      headline: ['Today’s 3 seconds', 'can only be recorded today.'],
      calTitle: 'August 2026',
      calDescription:
        'A calendar of August 2026. Only the days you recorded carry amber dots — one per clip.',
      body: [
        'Pick a day on the calendar to play it in one piece.',
        'Play a whole month, and it becomes your own short film.',
      ],
    },
    plus: {
      marksAria: 'Five stars join the five dots',
      kicker: 'AYU3 Plus',
      headline: ['Some days, you want to keep more.'],
      compareAria: 'Feature comparison between Free and Plus',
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
      iconAlt: 'The AYU3 app icon',
      memory: 'Even an ordinary today will someday be a treasured memory.',
      headline: 'Walking through life, 3 seconds at a time.',
      cta: 'Download on the App Store',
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

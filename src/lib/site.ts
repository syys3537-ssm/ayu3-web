/** サイト全体で共有する定数。コピーは各シーンのコンポーネントに置く。 */

/** App StoreのURL。公開後に実IDへ差し替えること（README「公開までにやること」参照） */
// ストアフロント指定（/jp/）を入れない: 訪問者の国の App Store へ自動で振り分けられる
// （ja/en 両ページがこの1本を共有しているため）。
export const APP_STORE_URL = 'https://apps.apple.com/app/ayu3/id6797904970';

/** 公開済みのプライバシーポリシー（サポートページを兼ねる） */
export const PRIVACY_URL = 'https://syys3537-ssm.github.io/ayu3-privacy/';

export const SITE_NAME = 'AYU3';
export const TAGLINE = '3秒ずつ、人生を歩む。';
export const DESCRIPTION =
  '今日を3秒だけ残す動画日記アプリ。撮ったら終わり、編集はありません。' +
  '見返すときには、その日の空気に合わせた仕上がりがついています。' +
  '1週間もすれば、毎日が1本の映画の予告編みたいになる。iPhone向け・無料。';

/** base（サブパス配信）を考慮したURLを作る */
export const withBase = (path: string): string =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

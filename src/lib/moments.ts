import type { Lang } from './copy';

/**
 * 写真カードの中身（どの写真を・どの署名で・どう読み上げるか）。
 * 写真は App Store スクリーンショット B 案と同じ素材（scripts/prepare-assets.sh）。
 * 場面の中でペルソナは混ぜない: 「今日は、何を残す？」= 女性の 1 日 / 「毎日が、たまっていく。」= 男性の 1 週間 /
 * 「つなげたら、映画。」「見返すと、なつかしい。」= 子ども（ストアの 03・05 と同じ時間軸）。
 * 署名はアプリが映像に焼き込む形（yyyy/M/d H:mm）。場面の中で日付が分かっているものは時刻だけ。
 */
export interface Moment {
  /** public/media の名前（`-480w.avif` の手前まで） */
  id: string;
  /** 用意してある幅 */
  w: 320 | 480 | 720;
  sig: string;
  alt: Record<Lang, string>;
  /** 写真の見せる位置（object-position） */
  pos?: string;
}

/** ヒーローの 3 枚（左・右・主役の順） */
export const HERO_CARDS: [Moment, Moment, Moment] = [
  { id: 'k5', w: 480, sig: '2026/9/7 18:40', pos: 'center 40%', alt: { ja: 'とうもろこしを食べる子ども', en: 'A child eating corn on the cob' } },
  { id: 'm4', w: 480, sig: '2026/9/6 19:10', alt: { ja: '焚き火を囲む夜', en: 'A night around the campfire' } },
  { id: 'w4', w: 720, sig: '2026/9/8 20:05', pos: 'center 30%', alt: { ja: '乾杯の笑顔', en: 'A smile over a toast' } },
];

export const WOMAN_DAY: Moment[] = [
  { id: 'w1', w: 480, sig: '8:12', alt: { ja: '朝、鏡の前で支度をする', en: 'Morning, getting ready at the mirror' } },
  { id: 'w2', w: 480, sig: '9:40', alt: { ja: '出かける前、姿見の前で', en: 'Checking the outfit before heading out' } },
  { id: 'w3', w: 480, sig: '12:47', alt: { ja: '昼、窓ぎわのカフェでノートを開く', en: 'Noon, an open notebook at a café window' } },
  { id: 'w4', w: 480, sig: '20:05', pos: 'center 30%', alt: { ja: '夜、乾杯するひととき', en: 'Evening, raising a glass' } },
  { id: 'w5', w: 480, sig: '21:26', alt: { ja: '夜、ソファで本を読む', en: 'Night, reading on the sofa' } },
];

/** 1 週間（月〜日）。photo が null の日は撮り逃した日。n = その日の本数（重ねた紙と点で見せる） */
export const MAN_WEEK: { photo: Moment | null; n: number }[] = [
  { photo: { id: 'm1', w: 320, sig: '9/1 9:02', alt: { ja: '朝、机に向かう', en: 'Morning at the desk' } }, n: 2 },
  { photo: { id: 'm-cooking', w: 320, sig: '9/2 20:15', alt: { ja: '夜、鍋をふるう', en: 'Cooking dinner' } }, n: 1 },
  { photo: { id: 'travel', w: 320, sig: '9/3 14:20', alt: { ja: '車窓の田んぼと山', en: 'Rice fields from a train window' } }, n: 3 },
  { photo: null, n: 0 },
  { photo: { id: 'stadium', w: 320, sig: '9/5 19:45', alt: { ja: '夕暮れの球場', en: 'A ballpark at dusk' } }, n: 2 },
  { photo: { id: 'm4', w: 320, sig: '9/6 19:10', alt: { ja: '焚き火を囲む', en: 'Around the campfire' } }, n: 3 },
  { photo: { id: 'm3', w: 320, sig: '9/7 15:33', alt: { ja: '公園を走る子ども', en: 'A child running in the park' } }, n: 1 },
];

/** 子どもの 5 本（0 歳 → 2 歳。日付は季節に合わせてある） */
export const KIDS_FILM: Moment[] = [
  { id: 'k1', w: 480, sig: '2024/10/3 13:02', pos: 'center 70%', alt: { ja: '昼寝をする赤ちゃん', en: 'A napping baby' } },
  { id: 'k5', w: 480, sig: '2025/8/18 18:40', pos: 'center 40%', alt: { ja: 'とうもろこしを食べる', en: 'Eating corn on the cob' } },
  { id: 'k4', w: 480, sig: '2025/11/2 9:15', pos: 'center 30%', alt: { ja: 'ボールを持って立つ', en: 'Standing with a ball' } },
  { id: 'k3', w: 480, sig: '2026/1/25 10:24', pos: 'center 30%', alt: { ja: '雪の日', en: 'A snowy day' } },
  { id: 'k2', w: 480, sig: '2026/10/3 16:30', pos: 'center 40%', alt: { ja: '手をつないで歩く', en: 'Walking hand in hand' } },
];

/**
 * 仕上がり 5 枚。アプリのエンジンで描いた実物で、**1 枚ずつ別の写真**（ストアの 4 枚目と同じ考え方）。
 * 順番は copy の finish.names と同じ（そのまま / あたたかい記憶 / ひだまり / セピア / トイカメラ。モノクロは 2026-10-07 に引退）。
 * alt は場面の説明（仕上がりの名前は SceneFinish が前に付ける）。
 */
export const LOOKS: [Moment, Moment, Moment, Moment, Moment] = [
  { id: 'look-original', w: 480, sig: '2026/9/3 9:40', alt: { ja: '鏡の前で今日の服を撮る', en: 'An outfit check in the mirror' } },
  { id: 'look-warm', w: 480, sig: '2026/9/8 20:05', pos: 'center 30%', alt: { ja: '乾杯の笑顔', en: 'A smile over a toast' } },
  { id: 'look-hidamari', w: 480, sig: '2026/9/1 10:02', alt: { ja: '窓辺の机とキーボード', en: 'A desk and keyboard by the window' } },
  { id: 'look-sepia', w: 480, sig: '2026/9/6 23:10', alt: { ja: '夜のソファで開いた本', en: 'An open book on the sofa at night' } },
  { id: 'look-toy', w: 480, sig: '2026/9/7 15:33', alt: { ja: '公園を走る子ども', en: 'A child running in the park' } },
];

/** 終幕「記録は、あなたのもの。」の 1 枚（ストアの 6 枚目と同じ） */
export const KEEPSAKE: Moment = {
  id: 'w-accessory',
  w: 480,
  sig: '2026/9/8 8:40',
  alt: { ja: 'お店でピアスを手に取る手元', en: 'Holding up a pair of earrings in a shop' },
};


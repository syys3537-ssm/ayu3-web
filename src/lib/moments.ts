import type { Lang } from './copy';

/**
 * 「ある一日」の5つの瞬間。
 * ペルソナは混ぜない（ストアスクショと同じ作法）:
 * シーン3(選ぶ)は女性の1日、シーン4(つながる)は男性の1日。
 * 時刻はアプリのリールの規則（2時間以上あいたら時刻を出す）を満たす間隔にしてある。
 */
export interface Moment {
  id: string;
  time: string;
  alt: Record<Lang, string>;
}

export const WOMAN_DAY: Moment[] = [
  {
    id: 'woman-1',
    time: '8:12',
    alt: { ja: '朝、鏡の前で支度をする', en: 'Morning, getting ready at the mirror' },
  },
  {
    id: 'woman-2',
    time: '10:31',
    alt: { ja: '出かける前、姿見の前で', en: 'Checking the outfit before heading out' },
  },
  {
    id: 'woman-3',
    time: '12:47',
    alt: { ja: '昼、窓ぎわのカフェでノートを開く', en: 'Noon, an open notebook at a café window' },
  },
  {
    id: 'woman-4',
    time: '19:07',
    alt: { ja: '夜、乾杯するひととき', en: 'Evening, raising a glass' },
  },
  {
    id: 'woman-5',
    time: '21:26',
    alt: { ja: '夜、ソファで本を読む', en: 'Night, reading on the sofa' },
  },
];

export const MAN_DAY: Moment[] = [
  {
    id: 'man-1',
    time: '9:12',
    alt: { ja: '朝、机に向かってキーボードを打つ', en: 'Morning, typing at the desk' },
  },
  {
    id: 'man-2',
    time: '11:26',
    alt: { ja: 'デスクでコーヒーに手を伸ばす', en: 'Reaching for coffee at the desk' },
  },
  {
    id: 'man-3',
    time: '17:31',
    alt: {
      ja: '夕方、公園でボールを抱えて走る子ども',
      en: 'Late afternoon, a child running through the park with a ball',
    },
  },
  {
    id: 'man-4',
    time: '19:41',
    alt: { ja: '夕暮れ、焚き火を囲む', en: 'Dusk, around a campfire' },
  },
  {
    id: 'man-5',
    time: '21:54',
    alt: { ja: '夜、趣味の棚に手を伸ばす', en: 'Night, reaching for the hobby shelf' },
  },
];

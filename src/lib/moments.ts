/**
 * 「ある一日」の5つの瞬間。
 * ペルソナは混ぜない（ストアスクショと同じ作法）:
 * シーン3(選ぶ)は女性の1日、シーン4(つながる)は男性の1日。
 * 時刻はアプリのリールの規則（2時間以上あいたら時刻を出す）を満たす間隔にしてある。
 */
export interface Moment {
  id: string;
  time: string;
  alt: string;
}

export const WOMAN_DAY: Moment[] = [
  { id: 'woman-1', time: '8:12', alt: '朝、鏡の前で支度をする' },
  { id: 'woman-2', time: '10:31', alt: '出かける前、姿見の前で' },
  { id: 'woman-3', time: '12:47', alt: '昼、窓ぎわのカフェでノートを開く' },
  { id: 'woman-4', time: '19:07', alt: '夜、乾杯するひととき' },
  { id: 'woman-5', time: '21:26', alt: '夜、ソファで本を読む' },
];

export const MAN_DAY: Moment[] = [
  { id: 'man-1', time: '9:12', alt: '朝、机に向かってキーボードを打つ' },
  { id: 'man-2', time: '11:26', alt: 'デスクでコーヒーに手を伸ばす' },
  { id: 'man-3', time: '17:31', alt: '夕方、公園でボールを抱えて走る子ども' },
  { id: 'man-4', time: '19:41', alt: '夕暮れ、焚き火を囲む' },
  { id: 'man-5', time: '21:54', alt: '夜、趣味の棚に手を伸ばす' },
];

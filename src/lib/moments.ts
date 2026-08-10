/** 「ある一日」の5つの瞬間。シーン3(選ぶ)とシーン4(つながる)で共有する */
export interface Moment {
  id: string;
  time: string;
  alt: string;
}

export const MOMENTS: Moment[] = [
  { id: 'moment-1', time: '8:12', alt: '朝、鏡の前で支度をする' },
  { id: 'moment-2', time: '12:47', alt: '昼、窓ぎわのカフェでノートを開く' },
  { id: 'moment-3', time: '15:03', alt: '午後、デスクでコーヒーに手を伸ばす' },
  { id: 'moment-4', time: '17:31', alt: '夕方、公園でボールを抱えて走る子ども' },
  { id: 'moment-5', time: '21:26', alt: '夜、ソファで本を読む' },
];

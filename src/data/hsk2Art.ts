import { hsk2Sheets } from './hsk2Sheets';

type Tile = readonly [sheet: keyof typeof hsk2Sheets, cell: number];
type Panel = { tile: Tile | 'forecast'; caption?: string };

// Giữ nguyên thứ tự tranh và câu điền khuyết trên các trang luyện tập.
export const pictureGroups = {
  runningSwimming: [{ tile: ['sports', 2] }, { tile: ['sports', 3] }],
  sportsOverview: [
    { tile: ['birthday', 6] }, { tile: ['sports', 2] },
    { tile: ['sports', 3] }, { tile: ['sports', 1] },
  ],
  danceEyes: [{ tile: ['reunion', 4] }, { tile: ['reunion', 5] }],
  practice4: [
    { tile: ['practice-a', 1], caption: '她们____北京。' },
    { tile: ['practice-a', 2], caption: '这两个书包，我喜欢____，你呢？' },
    { tile: ['practice-a', 3], caption: '____，所以她没去上班。' },
    { tile: ['practice-a', 4], caption: '你看，学校就在那儿，____吧。' },
  ],
  practice7: [
    { tile: ['practice-a', 5], caption: '她喜欢画画，____。' },
    { tile: ['practice-a', 6], caption: '她____有时间就____。' },
    { tile: ['practice-a', 7], caption: '我的____是唱歌，一有时间我就去唱歌。' },
    { tile: ['practice-a', 8], caption: '你们____这里____前走，那边更漂亮。' },
  ],
  practice10: [
    { tile: ['practice-a', 9], caption: '往左边走____往右边走？' },
    { tile: ['practice-a', 10], caption: '____我都____了。' },
    { tile: ['practice-a', 11], caption: '____下雨____，别玩了，我们回家吧。' },
    { tile: ['practice-a', 12], caption: '电影____开始____，你到哪儿了？' },
  ],
  practice12: [
    { tile: ['practice-b', 1], caption: '____我比弟弟高多了，但现在没有他高了。' },
    { tile: 'forecast', caption: '明天的天气会____今天____得多。' },
    { tile: ['practice-b', 2], caption: '弟弟跑得____姐姐____。' },
    { tile: ['practice-b', 3], caption: '她____唱得____。' },
  ],
  practice13: [
    { tile: ['new-year', 4], caption: '老师____我们新的汉字。' },
    { tile: ['practice-b', 4], caption: '哥哥比我大____，我喜欢跟他玩。' },
    { tile: ['practice-b', 5], caption: '妻子游得____丈夫快____。' },
    { tile: ['practice-b', 6], caption: '我们一起高高兴兴地过____。' },
  ],
  practice14: [
    { tile: ['practice-b', 7], caption: '上课前，她____给大家唱了个歌。' },
    { tile: ['practice-b', 8], caption: '跟好朋友一起玩，他____高兴啊！' },
    { tile: ['practice-b', 9], caption: '他的本子上____一个房子。' },
    { tile: ['practice-b', 10], caption: '房子____站着几个人。' },
  ],
} satisfies Record<string, Panel[]>;

export type Hsk2Picture = {
  page: number;
  alt: string;
  art: Tile | 'classmates' | keyof typeof pictureGroups;
};

// Các đường chia trong tranh vẽ tay có thể lệch vài pixel giữa các hàng.
// Hàng lưu mép dưới và các mốc chia cột. Ô được đếm từ 1, trái sang phải.
export function getHsk2Frame([sheet, cell]: Tile, square = false) {
  const { width, rows } = hsk2Sheets[sheet];
  const columns = rows[0].length;
  const row = Math.floor((cell - 1) / columns);
  const column = (cell - 1) % columns;
  const height = rows[rows.length - 1][0];
  const [bottom, ...dividers] = rows[row];
  const edges = [0, ...dividers, width];
  const top = row === 0 ? 0 : rows[row - 1][0];
  const inset = sheet === 'cast' ? 3 : 6;
  const w = edges[column + 1] - edges[column] - inset * 2;
  const h = bottom - top - inset * 2;
  const frameWidth = square ? Math.min(w, h) : w;
  const frameHeight = square ? frameWidth : h;
  const x = edges[column] + inset + (w - frameWidth) / 2;
  const y = top + inset + (h - frameHeight) / 2;
  return {
    src: sheet === 'cast' ? '/lessons/hsk1-art/cast.webp' : `/lessons/hsk2-art/${sheet}.webp`,
    aspect: frameWidth / frameHeight,
    style: {
      width: `${100 * width / frameWidth}%`,
      height: `${100 * height / frameHeight}%`,
      left: `${-100 * x / frameWidth}%`,
      top: `${-100 * y / frameHeight}%`,
    },
  };
}

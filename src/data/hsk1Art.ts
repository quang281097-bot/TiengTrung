import type { CropRect } from './hsk1Lesson1Data';

export type Hsk1Graphic =
  | { kind: 'clock'; hour: number; minute: number; style?: 'morning' | 'night' | 'alarm' | 'blue' }
  | { kind: 'calendar'; month: number; day?: number }
  | { kind: 'bonus'; lesson: number }
  | { kind: 'monday' | 'tuesday' | 'september' | 'breakfast' | 'timetable' | 'location' };

type Illustration = CropRect & { image: { src: string; aspectRatio: number } };
export type Hsk1Picture = Illustration | { page: number; alt: string; graphic: Hsk1Graphic };

// Giữ số trang để đối chiếu với bài học. Tọa độ được tính theo tranh mới.
export function illustrationSheet(src: string, width: number, height: number) {
  const image = { src, aspectRatio: width / height };
  return (page: number, x: number, y: number, w: number, h: number, alt: string): Illustration => ({
    page, image, alt,
    x: (x / width) * 100,
    y: (y / height) * 100,
    w: (w / width) * 100,
    h: (h / height) * 100,
  });
}

const artRoot = '/lessons/hsk1-art';

function panelSheet(name: string, columns = 2, rows = 3, inset = 0.005) {
  const sheet = illustrationSheet(`${artRoot}/${name}.webp`, 1, 1);
  return (page: number, cell: number, alt: string) => {
    const x = ((cell - 1) % columns) / columns;
    const y = Math.floor((cell - 1) / columns) / rows;
    return sheet(page, x + inset, y + inset, 1 / columns - inset * 2, 1 / rows - inset * 2, alt);
  };
}

// Lề trắng của tranh vẽ tay lệch nhẹ giữa các hàng. Mỗi hàng ghi mép dưới và 3 vạch chia cột.
type CardRow = [bottom: number, first: number, second: number, third: number];
function cardSheet(name: string, width: number, rows: CardRow[]) {
  const height = rows[rows.length - 1][0];
  const src = name === 'vocabulary' ? '/lessons/hsk1-wb-lesson1/vocabulary.webp' : `${artRoot}/${name}.webp`;
  const sheet = illustrationSheet(src, width, height);
  return (page: number, cell: number, alt: string) => {
    const row = Math.floor((cell - 1) / 4);
    const col = (cell - 1) % 4;
    const [bottom, a, b, c] = rows[row];
    const edges = [0, a, b, c, width];
    const y = row === 0 ? 0 : rows[row - 1][0];
    return sheet(page, edges[col] + 1, y + 1, edges[col + 1] - edges[col] - 2, bottom - y - 2, alt);
  };
}

const sheets = {
  supermarket: (page: number, _cell: number, alt: string) =>
    illustrationSheet(`${artRoot}/supermarket.webp`, 1536, 1024)(page, 0, 0, 1536, 1024, alt),
  cast: panelSheet('cast', 4, 4, 0.003),
  campus: panelSheet('campus'),
  family: panelSheet('family'),
  outings: panelSheet('outings'),
  leisure: panelSheet('leisure'),
  shopping: panelSheet('shopping'),
  health: panelSheet('health'),
  travel: panelSheet('travel'),
  vocabulary: cardSheet('vocabulary', 1122, [
    [274, 280, 550, 828], [567, 271, 547, 837], [842, 281, 540, 848],
    [1121, 277, 559, 829], [1402, 279, 558, 844],
  ]),
  words01: cardSheet('words01', 1122, [
    [283, 287, 551, 839],
    [560, 284, 561, 839],
    [842, 292, 561, 841],
    [1119, 280, 552, 837],
    [1402, 282, 558, 838],
  ]),
  words02: cardSheet('words02', 1122, [
    [280, 278, 571, 836],
    [562, 280, 553, 841],
    [831, 277, 560, 839],
    [1098, 276, 560, 843],
    [1402, 268, 560, 840],
  ]),
  words03: cardSheet('words03', 1122, [
    [283, 277, 560, 851],
    [559, 282, 562, 838],
    [837, 282, 560, 840],
    [1107, 282, 560, 839],
    [1402, 283, 566, 827],
  ]),
  words04: cardSheet('words04', 1122, [
    [282, 285, 565, 836],
    [561, 285, 563, 839],
    [842, 283, 561, 838],
    [1115, 284, 563, 838],
    [1402, 283, 561, 838],
  ]),
  words05: cardSheet('words05', 1122, [
    [282, 281, 558, 838],
    [563, 281, 560, 841],
    [842, 279, 559, 838],
    [1120, 281, 561, 838],
    [1402, 281, 559, 842],
  ]),
  words06: cardSheet('words06', 1122, [
    [275, 277, 561, 848],
    [562, 279, 557, 838],
    [842, 280, 554, 837],
    [1121, 280, 558, 838],
    [1402, 280, 559, 837],
  ]),
  words07: cardSheet('words07', 1122, [
    [281, 280, 561, 841],
    [560, 285, 557, 841],
    [840, 280, 561, 842],
    [1118, 282, 561, 839],
    [1402, 281, 561, 841],
  ]),
  words08: cardSheet('words08', 1122, [
    [281, 286, 563, 830],
    [561, 286, 561, 836],
    [841, 286, 561, 841],
    [1119, 285, 565, 835],
    [1402, 286, 561, 837],
  ]),
  words09: cardSheet('words09', 1122, [
    [282, 281, 561, 840],
    [560, 280, 560, 840],
    [842, 281, 561, 842],
    [1114, 276, 560, 841],
    [1402, 282, 560, 842],
  ]),
  words10: cardSheet('words10', 1122, [
    [282, 280, 563, 844],
    [564, 276, 560, 841],
    [839, 284, 561, 840],
    [1119, 281, 560, 840],
    [1402, 281, 567, 830],
  ]),
  words11: cardSheet('words11', 1122, [
    [281, 280, 561, 839],
    [561, 281, 571, 830],
    [839, 274, 561, 842],
    [1118, 281, 561, 840],
    [1402, 281, 561, 840],
  ]),
  words12: cardSheet('words12', 1122, [
    [290, 275, 558, 822],
    [561, 277, 558, 832],
    [833, 279, 558, 842],
    [1115, 286, 555, 822],
    [1402, 273, 548, 822],
  ]),
  words13: cardSheet('words13', 1122, [
    [282, 282, 563, 836],
    [561, 280, 560, 839],
    [838, 282, 561, 836],
    [1110, 282, 560, 836],
    [1402, 280, 560, 838],
  ]),
  words14: cardSheet('words14', 1122, [
    [281, 277, 560, 840],
    [561, 281, 560, 840],
    [839, 281, 560, 840],
    [1114, 281, 560, 839],
    [1402, 281, 560, 840],
  ]),
  words15: cardSheet('words15', 1122, [
    [282, 286, 560, 836],
    [563, 285, 561, 837],
    [835, 285, 560, 837],
    [1108, 284, 560, 839],
    [1402, 279, 559, 847],
  ]),
};

// Đếm từ 1 theo thứ tự từ trái sang phải, từ trên xuống dưới.
export function picture(page: number, sheet: keyof typeof sheets, cell: number, alt: string) {
  return sheets[sheet](page, cell, alt);
}

export function diagram(page: number, graphic: Hsk1Graphic, alt: string): Hsk1Picture {
  return { page, alt, graphic };
}

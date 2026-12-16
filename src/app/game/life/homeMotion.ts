import { rooms } from './home';
import { word, type Step } from './model';
import { distance, mapSize, walkableArea, type Point, type Rect } from './walkMap';

// Walkable floor in home.webp. The gaps in the central walls connect all four rooms.
export const houseArea = walkableArea(mapSize, [
  // Bedroom, and the passage past the wardrobe
  [138, 399, 730, 439],
  [267, 278, 569, 424],
  [363, 240, 562, 293],
  [556, 294, 731, 438],
  [147, 365, 188, 420],
  [250, 358, 294, 421],
  [704, 360, 849, 428],
  // Bathroom
  [805, 283, 1282, 438],
  [1111, 240, 1282, 295],
  [1267, 364, 1386, 437],
  // Vertical corridors
  [566, 410, 654, 554],
  [846, 407, 924, 544],
  // Living room
  [552, 501, 726, 601],
  [596, 576, 729, 833],
  [222, 704, 725, 721],
  [223, 667, 303, 947],
  [217, 862, 628, 955],
  [504, 705, 713, 847],
  [486, 816, 629, 939],
  [147, 918, 316, 956],
  [368, 940, 493, 967],
  [688, 784, 837, 850],
  // Kitchen
  [810, 529, 926, 803],
  [836, 501, 917, 544],
  [811, 729, 1064, 954],
  [927, 721, 1227, 757],
  [1186, 723, 1350, 741],
  [1338, 735, 1442, 765],
  [1436, 746, 1449, 863],
  [1440, 842, 1493, 959],
  [1050, 948, 1145, 959],
  [1360, 948, 1458, 959],
]);
export const foyer = { x: 545, y: 891 };
export const doorstep = { x: 430, y: 947 };
export const homeRooms = {
  bedroom: { phrase: word('卧室|Phòng ngủ'), x: 423, y: 355 },
  bathroom: { phrase: word('卫生间|Phòng tắm'), x: 1058, y: 359 },
  living: { phrase: word('客厅|Phòng khách'), x: 566, y: 813 },
  kitchen: { phrase: word('厨房|Nhà bếp'), x: 981, y: 822 },
};
export type HomeRoom = keyof typeof homeRooms;
export const roomIds = Object.keys(homeRooms) as HomeRoom[];
export function roomAt({ x, y }: Point): HomeRoom {
  return y < 472 ? (x < 768 ? 'bedroom' : 'bathroom') : x < 768 ? 'living' : 'kitchen';
}
export const isHomeRoom = (id: string): id is HomeRoom => Object.hasOwn(homeRooms, id);

// Each station has a safe spot to stand and one or more clickable objects.
// The first target is the main object. Smaller items on top get hit priority.
function station(room: HomeRoom, x: number, y: number, ...items: [number | string, Rect][]) {
  return {
    x,
    y,
    room,
    items: items.map(([index, box]) => ({
      phrase: word(typeof index === 'string' ? index : rooms[room]![index]),
      box,
    })),
  };
}
export const furniture = [
  station('bedroom', 269, 390, [0, [43, 105, 251, 357]], [1, [56, 134, 243, 187]], [2, [48, 203, 245, 286]]),
  station('bedroom', 323, 290, [3, [302, 148, 354, 209]], [8, [252, 87, 323, 194]]),
  station('bedroom', 447, 261, [4, [366, 30, 530, 191]], [5, [515, 30, 565, 208]], [5, [337, 29, 379, 168]]),
  station('bedroom', 642, 311, [6, [576, 59, 731, 278]]),
  station('bedroom', 212, 416, [7, [181, 350, 246, 397]]),
  station(
    'bathroom',
    992,
    303,
    [4, [909, 147, 1099, 273]],
    [3, [936, 31, 1085, 145]],
    [0, [911, 112, 962, 190]],
    [1, [1045, 148, 1097, 196]],
  ),
  station('bathroom', 1193, 272, [2, [1144, 61, 1267, 176]]),
  station('bathroom', 1264, 314, [8, [1290, 183, 1499, 352]], [9, [1382, 38, 1500, 143]]),
  station(
    'bathroom',
    1268,
    251,
    [5, [1309, 129, 1346, 192]],
    [6, [1346, 128, 1375, 192]],
    [7, [1375, 124, 1405, 192]],
    [10, [1405, 143, 1450, 195]],
  ),
  station('living', 253, 795, [0, [30, 615, 202, 898]]),
  station('living', 259, 707, [5, [68, 503, 246, 617]]),
  station('living', 496, 713, [1, [379, 523, 571, 693]]),
  station(
    'living',
    423,
    878,
    [2, [317, 728, 485, 849]],
    [4, [418, 730, 478, 799]],
    [5, [336, 733, 413, 796]],
  ),
  station('living', 346, 714, [6, [313, 622, 375, 697]]),
  station('kitchen', 898, 673, [0, [943, 508, 1042, 711]]),
  station('kitchen', 1145, 738, [9, [1097, 542, 1216, 695]]),
  station('kitchen', 1252, 732, [8, [1224, 579, 1365, 700]], [1, [1236, 545, 1317, 609]]),
  station('kitchen', 1372, 753, [7, [1375, 579, 1506, 661]], [6, [1437, 589, 1505, 650]]),
  station(
    'kitchen',
    1210,
    750,
    [2, [1160, 775, 1233, 830]],
    [3, [1224, 799, 1301, 874]],
    [4, [1167, 830, 1224, 891]],
    [5, [1300, 815, 1356, 890]],
  ),
  station('kitchen', 1045, 908, [rooms.living![3], [1071, 780, 1150, 937]]),
  station('kitchen', 1466, 905, [rooms.living![3], [1356, 776, 1431, 935]]),
];
export type Furniture = (typeof furniture)[number];
export type HomeItem = Furniture['items'][number];
export function closestStation(p: Point) {
  let nearest: Furniture | undefined;
  for (const f of furniture) {
    if (roomAt(p) === f.room && distance(p, f) <= (nearest ? distance(p, nearest) : 65)) nearest = f;
  }
  return nearest;
}

// Do not reveal answers to object-finding questions. Guide to the room, not the answer.
export function nextRoom(before: Step | undefined, after: Step | undefined) {
  if (!before || !after || before.room === after.room || !isHomeRoom(before.room) || !isHomeRoom(after.room))
    return;
  if (!['find', 'comb', 'breakfast', 'chore', 'event', 'living-object', 'leave'].includes(after.id)) return;
  return after.room;
}

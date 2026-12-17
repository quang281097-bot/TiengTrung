import {
  addTime,
  clamp,
  clock,
  level,
  money,
  pick,
  step,
  word,
  type Game,
  type Mode,
  type Step,
} from './model';
import { debit } from './wallet';
import { nearby, onPath, type Point } from './cityMotion';

export const locations: Record<string, [number, number, string, number]> = {
  home: [14, 23, '家|Nhà', 1],
  market: [50, 23, '超市|Siêu thị', 3],
  tea: [86, 23, '饮品店|Quán nước', 5],
  station: [14, 55, '公交车站|Bến xe', 2],
  road: [50, 55, '人民路|Đường Nhân Dân', 2],
  cafe: [86, 55, '咖啡店|Quán cà phê', 2],
  store: [14, 87, '待出租店铺|Mặt bằng', 9],
  street: [50, 87, '街道|Phố', 2],
  restaurant: [86, 87, '餐厅|Nhà hàng', 5],
};
export const place = (key: string) => word(locations[key][2]);
export const lines = [
  ['home', 'market', 'road', 'cafe', 'restaurant'],
  ['store', 'station', 'home', 'market', 'tea', 'cafe', 'restaurant', 'street'],
];
export const stop = (key: string) =>
  key === 'home' ? '小区站' : key === 'station' ? '中心站' : place(key).text + '站';
export const lineFor = (from: string, to: string) =>
  lines.findIndex((l) => l.includes(from) && l.includes(to));
export const directions = ['直走|Đi thẳng', '向右转|Rẽ phải', '掉头|Quay đầu', '向左转|Rẽ trái'];
const edges = (at: string) =>
  Object.keys(locations).filter((k) => {
    const x = Math.abs(locations[at][0] - locations[k][0]),
      y = Math.abs(locations[at][1] - locations[k][1]);
    return (x === 36 && !y) || (y === 32 && !x);
  });
function bearing(a: string, b: string) {
  const [x, y] = locations[a],
    [nx, ny] = locations[b];
  return x === nx ? (ny < y ? 0 : 2) : nx > x ? 1 : 3;
}
function distance(a: string, b: string) {
  return Math.abs(locations[a][0] - locations[b][0]) + Math.abs(locations[a][1] - locations[b][1]);
}
const street: Partial<Step> = { room: 'street', type: 'turn', speaker: '导航 · Chỉ đường' };
const offenses: Record<string, [string, number]> = {
  red: ['Vượt đèn đỏ', 200],
  slow: ['Không giảm tốc trước cổng trường', 100],
  park: ['Đỗ xe sai nơi quy định', 100],
  crossing: ['Qua đường khi đèn đỏ', 50],
};

export function onUnsafeChoice(g: Game, s: Step) {
  const wrong = g.attempt.misses - Number(g.attempt.late);
  const offense = s.room === 'street' && offenses[s.id];
  if (offense && wrong === 1) {
    const [reason, fine] = offense;
    const paid = debit(g, reason, fine);
    g.unpaidFines = (g.unpaidFines || 0) + fine - paid;
    g.feedback =
      'Biên bản · ' +
      reason +
      ' · Phạt ' +
      money(fine) +
      (paid < fine ? ' · Còn nợ ' + money(fine - paid) : '');
  } else if (s.id === 'lock' || s.id === 'lock-bike') {
    if (wrong === 2) g.feedback = 'Cẩn thận! Chọn sai lần nữa có thể bị mất trộm.';
    if (wrong !== 3) return;
    const label = s.id === 'lock' ? 'Mất trộm ở nhà' : 'Mất đồ trong giỏ xe';
    const lost = debit(g, label, (1 + pick(g, 3)) * 50);
    g.mood = clamp(g.mood - 10);
    g.feedback = label + (lost ? ' · Mất ' + money(lost) : '') + ' · Tâm trạng −10';
  } else return;
  g.today.incidents.push(clock(g.time) + ' · ' + g.feedback);
}

const green = () =>
  step(
    'green',
    '绿灯亮了，现在可以走了。|Đèn xanh rồi, bây giờ có thể đi.',
    '安全通过|Đi qua an toàn',
    ['闯红灯|Vượt đèn đỏ', '掉头|Quay đầu'],
    street,
  );
export function crossing(g: Game) {
  if (g.route?.mode === 'walk' && !g.route.lost && g.at === 'market') {
    g.queue.unshift(
      step(
        'crossing',
        '行人红灯亮了。|Đèn cho người đi bộ đang đỏ.',
        '等绿灯|Chờ đèn xanh',
        ['跑过去|Chạy qua', '直接过马路|Băng qua ngay'],
        street,
      ),
      green(),
    );
  }
}
function turns(g: Game) {
  const r = g.route!;
  const neighbors = edges(g.at);
  const best = [...neighbors].sort((a, b) => distance(a, r.dest) - distance(b, r.dest))[0];
  const label = (to: string) => directions[(bearing(g.at, to) - r.heading + 4) % 4];
  const correct = label(best);
  g.queue.push(
    step(
      'turn-' + g.at,
      '请在路口' + word(correct).text + '。|' + word(correct).vi + ' tại giao lộ.',
      correct,
      neighbors.filter((n) => n !== best).map(label),
      {
        ...street,
        effect: 'move',
        clue:
          'Hướng hiện tại là ' +
          ['bắc', 'đông', 'nam', 'tây'][r.heading] +
          '. Đi đến ' +
          place(best).vi +
          '.',
      },
    ),
  );
}
export function depart(g: Game, dest: string, mode: Mode) {
  if (
    g.route ||
    !locations[dest] ||
    g.at === dest ||
    level(g) < Math.max(2, locations[dest][3], { walk: 2, bike: 4, bus: 5 }[mode])
  )
    return;
  const line = lineFor(g.at, dest);
  if (mode === 'bus' && line < 0) return;
  delete g.teaTable;
  g.route = { dest, mode, heading: 1, lost: false, line, boarded: false };
  if (mode === 'bus') {
    const phrase = (k: string) => '我去' + place(k).text + '。|Tôi đến ' + place(k).vi + '.';
    g.queue.push(
      step(
        'destination',
        '你去哪儿？|Bạn đi đâu?',
        phrase(dest),
        Object.keys(locations)
          .filter((k) => k !== dest)
          .slice(0, 3)
          .map(phrase),
        { ...street, type: 'talk', speaker: '陈师傅' },
      ),
      step(
        'line',
        '坐' + (101 + line) + '路公交车吧。|Hãy đi xe số ' + (101 + line) + '.',
        101 + line + '路|Tuyến ' + (101 + line),
        ['103路|Tuyến 103', '105路|Tuyến 105'],
        { ...street, speaker: '陈师傅', effect: 'board' },
      ),
    );
  } else {
    if (mode === 'bike')
      g.queue.push(
        step('red', '红灯亮了。|Đèn đỏ rồi.', '停车|Dừng xe', ['加速|Tăng tốc', '直走|Đi thẳng'], street),
        green(),
        step(
          'slow',
          '前面是学校，请减速。|Trước cổng trường phải giảm tốc.',
          '减速|Giảm tốc',
          ['加速|Tăng tốc', '保持原速|Giữ nguyên tốc độ'],
          street,
        ),
      );
    turns(g);
  }
}
// Free walking charges the same time and energy per city block as a guided walk.
// Moving the camera or inspecting a locked door is not a journey.
const entranceAt = (p: Point) => onPath(p) ? nearby(p) : undefined;
export function enterOnFoot(g: Game, dest: string, point: Point, findDoor = entranceAt) {
  if (
    g.report || g.route || g.bill || g.queue.length || dest === g.at ||
    findDoor(point) !== dest || level(g) < Math.max(2, locations[dest][3])
  ) return false;
  const [x, y] = locations[g.at];
  const [tx, ty] = locations[dest];
  const blocks = Math.abs(x - tx) / 36 + Math.abs(y - ty) / 32;
  addTime(g, blocks * 9);
  g.energy = clamp(g.energy - blocks * 2);
  delete g.teaTable;
  g.at = dest;
  arrive(g);
  return true;
}

function arrive(g: Game) {
  if (g.route?.mode === 'bike')
    g.queue.push(
      step(
        'park',
        '自行车应该停在哪儿？|Nên đỗ xe đạp ở đâu?',
        '停车区|Khu đỗ xe',
        ['路口|Giữa giao lộ', '店门口|Chặn cửa quán'],
        street,
      ),
      step(
        'lock-bike',
        '别忘了锁车。|Đừng quên khóa xe.',
        '锁车|Khóa xe',
        ['开锁|Mở khóa', '上车|Lên xe'],
        street,
      ),
    );
  g.feedback = '我到了！ Đã tới ' + place(g.at).vi + '.';
  g.route = null;
}
function lost(g: Game, bus: boolean) {
  const r = g.route!;
  r.lost = true;
  if (bus) {
    r.mode = 'walk';
    r.boarded = false;
  }
  g.today.turns++;
  addTime(g, 8);
  g.queue.push(
    step(
      'lost',
      bus ? '糟糕，坐过站了！|Xuống nhầm bến rồi!' : '好像走错路了。|Hình như đi nhầm đường rồi.',
      '问路|Hỏi đường',
      ['查看地图|Xem bản đồ', '重新规划路线|Tìm đường lại', ...(bus ? [] : ['掉头|Quay đầu'])],
      { ...street, free: true, effect: 'lost', xp: 0 },
    ),
  );
}
export function move(g: Game, answer: string, right: boolean) {
  const r = g.route!;
  const turn = directions.findIndex((t) => word(t).text === answer);
  const heading = (r.heading + turn) % 4;
  const next = edges(g.at).find((k) => bearing(g.at, k) === heading);
  if (!next) return;
  g.at = next;
  r.heading = heading;
  addTime(g, r.mode === 'bike' ? 3 : 9);
  g.energy = clamp(g.energy - 2);
  if (next === r.dest) arrive(g);
  else if (!right) lost(g, false);
  else turns(g);
}
export function recover(g: Game, answer: string) {
  const r = g.route!;
  r.lost = false;
  if (answer === '掉头') {
    move(g, answer, true);
    return;
  }
  if (answer === '问路')
    g.queue.push(
      step(
        'ask',
        '你需要帮忙吗？|Bạn cần giúp không?',
        '请问，' + place(r.dest).text + '怎么走？|Xin hỏi đường đến ' + place(r.dest).vi + '?',
        ['这个多少钱？|Cái này bao nhiêu tiền?', '请问，你叫什么名字？|Xin hỏi bạn tên gì?'],
        { ...street, speaker: '小李', type: 'talk' },
      ),
    );
  turns(g);
  if (answer === '查看地图') g.queue[g.queue.length - 1].showMap = true;
  if (answer === '问路') g.queue[g.queue.length - 1].speaker = '小李';
}
export function board(g: Game) {
  g.route!.boarded = true;
  g.queue.push(
    step(
      'seat',
      '请问，这里有人坐吗？|Xin hỏi chỗ này có ai ngồi chưa?',
      '没有人，请坐。|Chưa, mời ngồi.',
      ['我想喝咖啡。|Tôi muốn uống cà phê.', '一共两块钱。|Tổng hai tệ.'],
      { ...street, type: 'talk', speaker: '张阿姨' },
    ),
  );
  nextStop(g);
}
function nextStop(g: Game, missed = false) {
  const r = g.route!,
    line = lines[r.line],
    i = line.indexOf(g.at);
  let dir = Math.sign(line.indexOf(r.dest) - i);
  if (missed) dir = r.heading === 1 ? 1 : -1;
  if (!line[i + dir]) dir = -dir;
  r.heading = dir === 1 ? 1 : 3;
  g.at = line[i + dir];
  addTime(g, 5);
  if (missed) {
    lost(g, true);
    return;
  }
  const here = g.at === r.dest;
  const off = '下车|Xuống xe',
    stay = '继续坐车|Đi tiếp';
  g.queue.push(
    step(
      'bus-' + g.at,
      stop(g.at) + '到了。|Đã đến trạm ' + place(g.at).vi + '.',
      here ? off : stay,
      [here ? stay : off, '上车|Lên xe', '买票|Mua vé'],
      {
        ...street,
        type: 'stop',
        speaker: '陈师傅',
        effect: 'stop',
        cue: level(g) >= 7 ? 'listen' : undefined,
      },
    ),
  );
}
export function busChoice(g: Game, answer: string) {
  const here = g.at === g.route!.dest;
  if (answer === '下车') {
    if (here) arrive(g);
    else lost(g, true);
  } else nextStop(g, here);
}

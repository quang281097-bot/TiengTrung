import { actions, chapters, type Action } from '../story';
import { daily, level, pick, profile, step, word, type Game, type Room, type Step } from './model';

export const rooms: Partial<Record<Room, string[]>> = {
  bedroom: [
    '床|Giường',
    '枕头|Gối',
    '被子|Chăn',
    '闹钟|Đồng hồ báo thức',
    '窗户|Cửa sổ',
    '窗帘|Rèm cửa',
    '衣柜|Tủ quần áo',
    '拖鞋|Dép',
    '台灯|Đèn bàn',
  ],
  bathroom: [
    '牙刷|Bàn chải đánh răng',
    '牙膏|Kem đánh răng',
    '毛巾|Khăn',
    '镜子|Gương',
    '洗手池|Bồn rửa mặt',
    '沐浴露|Sữa tắm',
    '洗发水|Dầu gội đầu',
    '护发素|Dầu xả',
    '浴缸|Bồn tắm',
    '花洒|Vòi hoa sen',
    '浴球|Bông tắm',
  ],
  kitchen: [
    '冰箱|Tủ lạnh',
    '锅|Nồi',
    '碗|Bát',
    '盘子|Đĩa',
    '筷子|Đũa',
    '勺子|Thìa',
    '菜刀|Dao bếp',
    '菜板|Thớt',
    '炉灶|Bếp',
    '水槽|Bồn rửa',
  ],
  living: [
    '沙发|Sofa',
    '电视|Tivi',
    '桌子|Bàn',
    '椅子|Ghế',
    '手机|Điện thoại',
    '书|Sách',
    '垃圾桶|Thùng rác',
  ],
};
const pair = (a: Action) => actions[a].text + '|' + actions[a].vi;
function routine(art: Action, prompt?: string): Step {
  const moment = chapters.flatMap((c) => c.moments).find((m) => m.action === art)!;
  return step(
    art,
    prompt || moment.prompt.text + '|' + moment.prompt.vi,
    pair(art),
    moment.alternatives.map(pair),
    {
      room: moment.place,
      art,
      clue: moment.clue,
      xp: 55,
    },
  );
}
const events: [string, string, string[]][] = [
  ['今天下雨了。|Hôm nay trời mưa.', '雨伞|Ô', ['枕头|Gối', '毛巾|Khăn', '拖鞋|Dép']],
  ['牙膏用完了。|Hết kem đánh răng rồi.', '买牙膏|Mua kem đánh răng', ['洗衣服|Giặt đồ', '锁门|Khóa cửa']],
  ['我的钥匙在哪儿？|Chìa khóa của tôi ở đâu?', '找钥匙|Tìm chìa khóa', ['看书|Đọc sách', '喝茶|Uống trà']],
  ['今天很冷。|Hôm nay rất lạnh.', '穿外套|Mặc áo khoác', ['吃冰淇淋|Ăn kem', '开窗|Mở cửa sổ']],
  [
    '糟糕，我睡过头了！|Ôi, mình ngủ quên mất!',
    '赶快出门|Mau ra khỏi nhà',
    ['继续睡|Ngủ tiếp', '看电视|Xem tivi'],
  ],
];
function wake(g: Game) {
  const s = routine('wake');
  s.choices = [actions.sleep, actions.wake, actions.eat, actions.wash];
  const stage = g.words['起床']?.stage || 1;
  if (stage === 2) s.prompt = word('该起床了！|Đến giờ dậy rồi!');
  if (stage === 5) s.prompt = word('太阳出来了，别迟到！|Mặt trời lên rồi, đừng đến muộn!');
  if (stage === 6)
    return step(
      'wake',
      '你起床了吗？|Cậu dậy chưa?',
      '还没呢，我现在就起床。|Chưa, tớ dậy ngay đây.',
      [
        '我已经到咖啡店了。|Tớ đã đến quán.',
        '我正在吃午饭。|Tớ đang ăn trưa.',
        '我已经下班了。|Tớ đã tan ca.',
      ],
      { art: 'wake', room: 'bedroom', type: 'talk', word: '起床', speaker: '小美' },
    );
  if (stage === 7) s.choices = ['躺下|Nằm xuống', '睡觉|Ngủ', '起床|Thức dậy', '坐下|Ngồi xuống'].map(word);
  if (stage === 8) s.prompt = word('起床以后，先刷牙，再洗脸。|Dậy rồi đánh răng trước, sau đó rửa mặt.');
  return s;
}
export function morning(g: Game) {
  const lv = level(g);
  g.today = daily();
  g.today.priceRound = g.day - 1;
  g.report = false;
  g.weather = g.day === 1 ? 0 : pick(g, 6);
  g.time = g.weather === 5 ? 465 : 390;
  const first = wake(g);
  const bathroom = [
    routine('brush', '该刷牙了。|Đến giờ đánh răng rồi.'),
    routine('wash', '我要洗脸。|Mình muốn rửa mặt.'),
  ];
  g.queue = [first];
  g.queue.push(
    routine('alarm', '闹钟太吵了。|Chuông báo thức ồn quá!'),
    step(
      'stretch',
      '伸个懒腰吧。|Vươn vai nào.',
      '伸懒腰|Vươn vai',
      ['睡觉|Đi ngủ', '换衣服|Thay đồ', '吃饭|Ăn cơm'],
      { room: 'bedroom', art: 'fold' },
    ),
    routine('fold', '被子还没叠好。|Chăn vẫn chưa gấp.'),
    routine('slippers', '我的拖鞋在哪儿？|Dép mình đâu rồi?'),
    routine('curtains', '房间里太暗了。|Trong phòng tối quá.'),
  );
  const objects = rooms.bathroom!;
  const find = (id: string, target: string) =>
    step(
      id,
      '请拿' + word(target).text + '。|Hãy lấy ' + word(target).vi.toLowerCase() + '.',
      target,
      objects.filter((o) => o !== target),
      { room: 'bathroom', art: 'brush', type: 'object', spots: true },
    );
  const memory = g.words['起床']?.stage === 8;
  g.queue.push(
    find('find', objects[0]),
    find('find-paste', objects[1]),
    ...bathroom.map((s) => (memory ? { ...s, type: 'sequence' as const, cue: 'memory' as const } : s)),
  );
  if (lv >= 3) {
    const target = objects[2 + ((g.day - 1) % (objects.length - 2))];
    g.queue.push(
      step(
        'find-bath',
        '请找' + word(target).text + '。|Hãy tìm ' + word(target).vi.toLowerCase() + '.',
        target,
        objects.filter((o) => o !== target),
        { room: 'bathroom', art: 'wash', type: 'object', spots: true },
      ),
    );
  }
  if (lv >= 3)
    g.queue.push(
      step(
        'hands',
        '吃饭前要做什么？|Trước khi ăn cần làm gì?',
        '洗手|Rửa tay',
        ['睡觉|Ngủ', '开窗|Mở cửa sổ'],
        { room: 'bathroom', art: 'wash' },
      ),
    );
  g.queue.push(
    step(
      'comb',
      '头发有点儿乱。|Tóc hơi rối rồi.',
      '梳头|Chải tóc',
      ['穿鞋|Đi giày', '洗碗|Rửa bát', '喝茶|Uống trà'],
      { room: 'bedroom', art: 'change' },
    ),
    routine('change'),
    step(
      'breakfast',
      '今天早饭想吃什么？|Sáng nay bạn muốn ăn gì?',
      '煎鸡蛋|Trứng ốp la',
      ['鸡蛋面|Mì trứng', '饺子|Sủi cảo', '蛋炒饭|Cơm rang trứng'],
      { room: 'kitchen', art: 'breakfast', type: 'order', free: true, effect: 'breakfast' },
    ),
  );
  if (lv >= 4) {
    const chores = [
      '洗衣服|Giặt đồ',
      '洗碗|Rửa bát',
      '扫地|Quét nhà',
      '拖地|Lau sàn',
      '收拾房间|Dọn phòng',
      '整理衣柜|Sắp xếp tủ',
    ];
    const task = chores[pick(g, lv === 4 ? 4 : 6)];
    g.queue.push(
      step(
        'chore',
        '别忘了' + word(task).text + '。|Đừng quên ' + word(task).vi.toLowerCase() + '.',
        task,
        chores.filter((t) => t !== task).slice(0, 3),
        { room: task.startsWith('洗碗') ? 'kitchen' : 'living' },
      ),
    );
  }
  if (g.weather) {
    const [prompt, answer, opts] = events[g.weather - 1];
    g.queue.push(
      step('event', prompt, answer, opts, {
        type: 'object',
        effect: g.weather === 2 ? 'toothpaste' : 'item',
      }),
    );
  }
  if (lv >= 4) {
    const options = rooms.living!;
    const target = options[(g.day - 1) % options.length];
    g.queue.push(
      step(
        'living-object',
        '请找' + word(target).text + '。|Tìm ' + word(target).vi.toLowerCase() + ' trong phòng khách.',
        target,
        options.filter((item) => item !== target).slice(0, 3),
        { room: 'living', type: 'object', spots: true },
      ),
    );
  }
  if (lv >= 2 || g.day === 1)
    g.queue.push(
      step('leave', '我要出门了。|Mình sắp ra ngoài.', '出门|Ra ngoài', ['睡觉|Đi ngủ', '坐下|Ngồi xuống']),
      step('lock', '别忘了锁门。|Đừng quên khóa cửa.', '锁门|Khóa cửa', ['开门|Mở cửa', '开窗|Mở cửa sổ']),
    );
  const due = Object.values(g.words)
    .filter((e) => e.due <= g.day && !g.queue.some((s) => s.answer === e.term.text))
    .sort((a, b) => b.wrong - a.wrong)
    .slice(0, 2);
  for (const entry of due) {
    const distract = Object.values(g.words)
      .filter((e) => e !== entry)
      .slice(-3)
      .map((e) => e.term.text + '|' + e.term.vi);
    g.queue.push(
      step(
        'review-' + entry.term.text,
        '还记得吗？|Còn nhớ cách nói “' + entry.term.vi + '” không?',
        entry.term.text + '|' + entry.term.vi,
        distract,
        { speaker: 'Ôn lại', clue: entry.example.vi, word: entry.term.text },
      ),
    );
  }
}
export const sleep = () => ({ ...routine('sleep'), effect: 'sleep' as const });
export function start(seed: number) {
  const g = profile(seed);
  morning(g);
  return g;
}

import { clamp, level, money, step, teaTables, word, type Game, type Step } from './model';
import { charge, spending } from './payment';

export const meals: [string, number][] = [
  ['蛋炒饭|Cơm rang trứng', 150],
  ['牛肉面|Mì bò', 250],
  ['饺子|Sủi cảo', 200],
  ['米饭|Cơm', 30],
  ['炒青菜|Rau xào', 120],
  ['西红柿鸡蛋汤|Canh cà chua trứng', 150],
  ['红烧肉|Thịt kho', 350],
  ['火锅|Lẩu', 1200],
];
export const teas: [string, number][] = [
  ['奶茶|Trà sữa', 150],
  ['珍珠奶茶|Trà sữa trân châu', 250],
  ['柠檬茶|Trà chanh', 120],
  ['水果茶|Trà trái cây', 180],
  ['绿茶|Trà xanh', 90],
  ['橙汁|Nước cam', 100],
  ['矿泉水|Nước khoáng', 30],
];
export function invite(g: Game) {
  if (g.today.invited || level(g) < 5 || g.queue.length) return;
  const options =
    g.today.paid || g.career === 6
      ? [
          ...(spending(g) >= 30 ? ['好啊，一起去吧！|Được, đi cùng nhé!'] : []),
          '我们在哪儿见？|Gặp ở đâu?',
          '几点见？|Mấy giờ gặp?',
          '今天不方便。|Hôm nay tớ bận.',
        ]
      : ['还没下班。|Tớ chưa tan ca.', '今天不方便。|Hôm nay tớ bận.'];
  const invitation = g.favorite
    ? '今天还喝' + g.favorite + '吗？|Hôm nay cậu vẫn uống ' + g.favorite + ' chứ?'
    : '你下班了吗？一起去喝奶茶吧！|Cậu tan ca chưa? Đi uống trà sữa nhé!';
  g.queue.push(
    step('invite', invitation, options[0], options.slice(1), {
      room: 'tea',
      art: 'chat',
      speaker: '小美 · Điện thoại',
      type: 'talk',
      free: true,
      effect: 'invite',
    }),
  );
}
export function answerInvite(g: Game, a: string) {
  if (a === '我们在哪儿见？' || a === '几点见？') {
    const p = a === '几点见？' ? '下班后见吧！|Gặp sau giờ làm nhé!' : '在饮品店见吧！|Gặp ở quán nước nhé!';
    g.queue.push(
      step(
        'confirm-meet',
        p,
        '今天不方便。|Hôm nay tớ bận.',
        spending(g) >= 30 ? ['好啊，一起去吧！|Được, đi cùng nhé!'] : [],
        {
          room: 'tea',
          art: 'chat',
          speaker: '小美 · Điện thoại',
          free: true,
          type: 'talk',
          effect: 'invite',
        },
      ),
    );
    return;
  }
  g.today.meeting = a.startsWith('好啊');
  g.today.invited = a !== '还没下班。';
  g.feedback = g.today.meeting
    ? '饮品店见！ Hẹn cậu ở quán nước!'
    : g.today.invited
      ? '那下次吧！ Để lần sau nhé!'
      : '下班后联系我。 Tan ca gọi tớ nhé.';
}
export function consumed(g: Game, name: string) {
  const { consumed, tea, meal } = g.today;
  return consumed.includes(name) || [tea, meal].some((item) => item.split(' · ')[0] === name);
}
export function order(g: Game, i: number) {
  const tea = g.at === 'tea',
    menu = tea ? teas : meals;
  if (
    (!tea && g.at !== 'restaurant') ||
    level(g) < 5 ||
    !menu[i] ||
    spending(g) < menu[i][1] ||
    g.queue.length ||
    consumed(g, word(menu[i][0]).text)
  )
    return;
  const [name, price] = menu[i],
    item = word(name);
  const opts: Partial<Step> = {
    room: tea ? 'tea' : 'restaurant',
    art: tea ? 'coffee' : 'eat',
    type: 'talk',
    speaker: tea ? '店员' : '服务员',
  };
  const together = tea && g.today.meeting;
  if (tea) g.teaTable ??= teaTables[0];
  if (!tea)
    g.queue.push(
      step(
        'people',
        '请问，几位？|Mấy người ạ?',
        together ? '两位。|Hai người.' : '一位。|Một người.',
        [together ? '一位。|Một người.' : '两位。|Hai người.', '三位。|Ba người.'],
        opts,
      ),
    );
  g.queue.push(
    step(
      'order-out',
      tea ? '您想喝什么？|Bạn muốn uống gì?' : '您想吃什么？|Bạn muốn ăn gì?',
      '我要' +
        (tea ? '一杯' : '一份') +
        item.text +
        '。|Cho tôi một ' +
        (tea ? 'ly ' : 'phần ') +
        item.vi.toLowerCase() +
        '.',
      menu
        .filter(([n]) => n !== name)
        .slice(0, 2)
        .map(([n]) => '我要' + word(n).text + '。|Cho tôi ' + word(n).vi + '.'),
      { ...opts, clue: item.vi },
    ),
  );
  if (tea) {
    g.queue.push(
      step(
        'size',
        '您要多大的？|Bạn chọn cỡ nào?',
        '中杯|Vừa',
        ['小杯|Nhỏ', ...(spending(g) >= price + 30 ? ['大杯|Lớn +¥3'] : [])],
        { ...opts, free: true, effect: 'size' },
      ),
    );
    if (i < 6)
      g.queue.push(
        step(
          'sweet',
          '要几分糖？|Bạn muốn mức đường nào?',
          '半糖|50% đường',
          ['少糖|Ít đường', '无糖|Không đường'],
          { ...opts, free: true, effect: 'spice' },
        ),
      );
    g.queue.push(
      step(
        'cold',
        '要加冰吗？|Bạn có muốn thêm đá?',
        '少冰|Ít đá',
        ['去冰|Không đá', '正常冰|Đá bình thường'],
        { ...opts, free: true, effect: 'spice' },
      ),
    );
  } else {
    g.queue.push(
      step(
        'spicy',
        '您能吃辣吗？|Bạn ăn cay được không?',
        '微辣|Hơi cay',
        ['不辣|Không cay', '很辣|Rất cay'],
        { ...opts, free: true, effect: 'spice' },
      ),
      step(
        'service',
        '还需要什么？|Cần gì thêm?',
        '请给我一杯水。|Cho tôi một cốc nước.',
        ['请给我一双筷子。|Cho tôi đôi đũa.', '不用了，谢谢。|Không cần, cảm ơn.'],
        { ...opts, free: true },
      ),
    );
  }
  if (together) {
    const friend: Partial<Step> = { ...opts, art: 'chat', speaker: '小美' };
    if ((g.friends['小美'] || 0) >= 5)
      g.queue.push(
        step(
          'remember',
          '还记得我喜欢喝什么吗？|Còn nhớ tớ thích uống gì không?',
          '珍珠奶茶|Trà sữa trân châu',
          ['咖啡|Cà phê', '牛奶|Sữa'],
          friend,
        ),
      );
    g.queue.push(
      step(
        'mood',
        '我喜欢珍珠奶茶。今天工作怎么样？|Tớ thích trà sữa trân châu. Hôm nay làm việc thế nào?',
        '挺好的！|Khá tốt!',
        ['有点儿累。|Hơi mệt.', '今天很忙。|Hôm nay rất bận.'],
        { ...friend, free: true, effect: 'meet' },
      ),
    );
  }
  g.queue.push(
    step(
      'bill',
      '一共' + price / 10 + '元，另算加价。|Giá gốc ' + money(price) + ', cộng phụ phí nếu có.',
      '请结账。|Tính tiền giúp tôi.',
      ['请等一下。|Đợi một lát.', '明天见。|Hẹn mai.'],
      { ...opts, effect: tea ? 'drink' : 'dine', value: String(i) },
    ),
  );
}
export function respond(g: Game, s: Step, a: string) {
  if (s.effect === 'invite') answerInvite(g, a);
  if (s.effect === 'meet') {
    g.mood = clamp(g.mood + 5);
    const busy = a !== '挺好的！';
    g.feedback = busy ? '好好休息吧！ Nghỉ ngơi nhé!' : '太好了！ Tuyệt quá!';
    const next = busy
      ? '喝点儿茶，休息一下吧。|Uống trà rồi nghỉ một chút nhé.'
      : level(g) >= 8
        ? '以后想开店吗？|Sau này cậu muốn mở quán không?'
        : '周末想做什么？|Cuối tuần cậu muốn làm gì?';
    const replies = busy
      ? ['好，谢谢你！|Ừ, cảm ơn cậu!', '我想早点回家。|Tớ muốn về sớm.']
      : level(g) >= 8
        ? ['我在存钱。|Tớ đang tiết kiệm.', '我还没想好。|Tớ chưa quyết định.']
        : ['我想去购物。|Tớ muốn đi mua sắm.', '我想在家做饭。|Tớ muốn ở nhà nấu ăn.'];
    g.queue.unshift(
      step('reply', next, replies[0], replies.slice(1), {
        room: s.room,
        art: 'chat',
        speaker: '小美',
        type: 'talk',
        free: true,
      }),
    );
  }
  if (s.effect === 'size' || s.effect === 'spice') {
    g.today.preference = s.effect === 'size' ? a : [g.today.preference, a].filter(Boolean).join(' · ');
    g.feedback = '好的！ ' + g.today.preference;
  }
  if (s.effect === 'dine' || s.effect === 'drink') {
    const tea = s.effect === 'drink',
      [name, base] = (tea ? teas : meals)[Number(s.value)];
    charge(
      g,
      tea ? 'tea' : 'food',
      base + (tea && g.today.preference.startsWith('大杯') ? 30 : 0),
      word(name).text + ' · ' + g.today.preference,
    );
    g.today.preference = '';
  }
}

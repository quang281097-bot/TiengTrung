import { menu, menuGroupsByName } from '../life/counter';
import { word, type Game } from '../life/model';
import { shuffled } from '../life/recall';

// Keep purchase IDs stable. Spread the pastries over the whole course.
const cakes = menu.filter(row => row[3] === 'cake');
const drinks = menu.filter(row => row[3] !== 'cake');
const lessons = cakes.map(([cake], i) => [
  cake, ...drinks.slice(i * 4, i * 4 + 4).map(([name]) => name),
]);
export const lessonSize = 5;
export const reviewingMenu = (g: Game) => g.shifts >= lessons.length;
export const lessonItems = (g: Game) => lessons[g.shifts % lessons.length];
export const menuReady = (g: Game) => g.today.service.learned === lessonSize;

const requests = [
  ['您好，我想点*。', 'Xin chào, tôi muốn gọi *.'],
  ['麻烦给我来*。', 'Phiền bạn cho tôi *.'],
  ['请问，可以给我*吗？', 'Cho tôi * được không?'],
  ['就要*吧，谢谢！', 'Cho tôi * nhé, cảm ơn!'],
  ['能帮我准备*吗？', 'Bạn chuẩn bị giúp tôi * được không?'],
  ['我今天想试试*。', 'Hôm nay tôi muốn thử *.'],
  ['来*，谢谢！', 'Cho tôi *, cảm ơn!'],
  ['我要*，堂食。', 'Tôi lấy *, dùng tại đây.'],
  ['那我选*吧。', 'Vậy tôi chọn * nhé.'],
  ['请给我*，打包带走。', 'Cho tôi * mang đi.'],
  ['先给我来*吧。', 'Cho tôi * trước nhé.'],
  ['我可以点*吗？', 'Tôi gọi * được không?'],
];

// The same guest keeps their order and situation after leaving the counter.
export function guestPlan(g: Game) {
  const { seed, guests, completed } = g.today.service;
  const lesson = lessonItems(g);
  const unlocked = lessons.slice(0, g.shifts + 1).flat();
  const old = unlocked.filter(name => !lesson.includes(name));
  const review = shuffled(old.length ? old : lesson, seed).slice(0, Math.max(0, guests - lessonSize));
  const orders = shuffled([...lesson, ...review], seed + 1);
  const format = shuffled(requests, seed + 2)[completed % requests.length];
  const special = shuffled(Array.from({ length: guests - 1 }, (_, i) => i + 1), seed + 3)
    .slice(0, Math.ceil(guests / 10)).indexOf(completed);
  return {
    order: orders[completed % orders.length], unlocked, format,
    situation: special < 0 ? undefined : situations[(seed + special) % situations.length],
  };
}

const spokenOptions: Record<string, string> = {
  少冰: '冰少放一点', 去冰: '别加冰', 正常冰: '冰量正常就好',
  无糖: '不要加糖', 五分糖: '半糖就好', 全糖: '正常甜度',
  加珍珠: '帮我加点珍珠', 不加料: '什么料都不用加', 加椰果: '再加点椰果',
  大杯: '我要大杯的', 中杯: '中杯就好', 小杯: '小杯就行',
};

export function requestLine(order: string, correct: string, [zh, vi]: string[], conversational: boolean) {
  const cake = menuGroupsByName.get(order) === 'cake';
  const wanted = word(correct);
  const [name, ...extras] = wanted.text.split('，');
  const portion = cake ? (correct === order ? '一份' + name : name) : '一杯' + name;
  const options = extras.map(part => conversational ? spokenOptions[part] ?? part : part);
  const note = options.length ? options.join('，') + '。' : '';
  return zh.replace('*', portion) + note + '|' + vi.replace('*', wanted.vi.toLowerCase());
}

// One appropriate response followed by two plausible misunderstandings.
const situations = [
  ['我赶时间，还要等多久？|Tôi đang vội, còn phải đợi bao lâu?',
    '我帮您问一下要等多久。|Để tôi hỏi xem cần chờ bao lâu.',
    '您可以慢慢选。|Anh chị cứ từ từ chọn.',
    '请您重新排队。|Mời anh chị xếp hàng lại.'],
  ['这张桌子怎么这么脏？|Sao bàn này bẩn thế?',
    '不好意思，我马上擦干净。|Xin lỗi, tôi sẽ lau sạch ngay.',
    '请您自己擦一下。|Anh chị tự lau nhé.',
    '我们快打烊了。|Chúng tôi sắp đóng cửa rồi.'],
  ['上次你们多收了我五块钱！|Lần trước quán thu thừa của tôi năm tệ!',
    '抱歉，我帮您核对一下小票。|Xin lỗi, để tôi kiểm tra lại hóa đơn.',
    '那您再付五块吧。|Vậy anh chị trả thêm năm tệ nhé.',
    '我们从来不会算错。|Chúng tôi không bao giờ tính sai.'],
  ['这里太吵了，能换个座位吗？|Ở đây ồn quá, tôi đổi chỗ được không?',
    '可以，里面有个安静的位子。|Được, bên trong có chỗ yên tĩnh.',
    '请您说话大声一点。|Anh chị nói to hơn một chút.',
    '您坐在门口等吧。|Anh chị ngồi đợi ở cửa nhé.'],
  ['上次袋子破了，这次能装好一点吗？|Lần trước túi bị rách, lần này gói kỹ giúp tôi được không?',
    '好的，我给您套两个袋子。|Vâng, tôi sẽ lồng hai túi cho chắc.',
    '好的，这次就不用袋子了。|Vâng, lần này khỏi dùng túi.',
    '您应该自己带袋子。|Anh chị nên tự mang túi.'],
  ['我叫了好几次，怎么没人理我？|Tôi gọi mấy lần rồi, sao chẳng ai để ý?',
    '抱歉，让您久等了。请问您要点什么？|Xin lỗi đã để anh chị chờ lâu. Anh chị muốn gọi gì ạ?',
    '您再等一会儿吧。|Anh chị đợi thêm một chút nhé.',
    '您刚才没叫我吧？|Lúc nãy anh chị đâu có gọi tôi?'],
];

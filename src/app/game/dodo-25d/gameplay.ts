import type { Phrase } from '../gameWords';

export type SpotId = 'dodo' | 'counter' | 'lin' | 'cat' | 'peach' | 'lantern' | 'bridge';

export type OrderItem = {
  id: 'greentea' | 'oolong' | 'baozi' | 'cake';
  phrase: Phrase;
  icon: string;
};

export type SimOrder = {
  id: number;
  title: string;
  request: Phrase;
  items: OrderItem['id'][];
  serveChoices: { phrase: Phrase; correct: boolean; feedback: string }[];
  thanks: Phrase;
  xp: number;
  yuan: number;
};

export type WorldSpot = {
  id: SpotId;
  x: number;
  z: number;
  labelY: number;
  radius: number;
  phrase: Phrase;
  kind: 'npc' | 'station' | 'prop';
  note: string;
};

export const MENU_ITEMS: OrderItem[] = [
  { id: 'greentea', icon: '🍵', phrase: { text: '绿茶', pinyin: 'lǜchá', vi: 'Trà xanh' } },
  { id: 'oolong', icon: '🫖', phrase: { text: '乌龙茶', pinyin: 'wūlóngchá', vi: 'Trà ô long' } },
  { id: 'baozi', icon: '🥟', phrase: { text: '包子', pinyin: 'bāozi', vi: 'Bánh bao nóng' } },
  { id: 'cake', icon: '🥮', phrase: { text: '茶点', pinyin: 'chádiǎn', vi: 'Bánh trà' } },
];

export const ORDERS: SimOrder[] = [
  {
    id: 1,
    title: 'Đơn đầu ngày cho Bà Lâm',
    request: {
      text: '林奶奶想要一杯绿茶和一个包子！',
      pinyin: 'Lín nǎinai xiǎng yào yì bēi lǜchá hé yí gè bāozi!',
      vi: 'Bà Lâm muốn một tách trà xanh và một chiếc bánh bao nóng!',
    },
    items: ['greentea', 'baozi'],
    serveChoices: [
      {
        phrase: { text: '林奶奶，这是您的绿茶和包子，请慢用！', pinyin: 'Lín nǎinai, zhè shì nín de lǜchá hé bāozi, qǐng mànyòng!', vi: 'Bà Lâm ơi, trà xanh và bánh bao của bà đây ạ, mời bà dùng từ từ!' },
        correct: true,
        feedback: 'Chuẩn lịch sự! Bà Lâm cười rất vui.',
      },
      {
        phrase: { text: '这里没有茶，明天再来吧。', pinyin: 'Zhèlǐ méiyǒu chá, míngtiān zài lái ba.', vi: 'Ở đây không có trà đâu, mai quay lại nhé.' },
        correct: false,
        feedback: 'Ôi, câu này là từ chối khách rồi! Hãy thử câu mời trà lịch sự nhé.',
      },
      {
        phrase: { text: '请问，去超市怎么走？', pinyin: 'Qǐngwèn, qù chāoshì zěnme zǒu?', vi: 'Xin hỏi, đi siêu thị đi đường nào ạ?' },
        correct: false,
        feedback: 'Câu này là hỏi đường đi siêu thị. Hãy chọn câu bưng trà mời bà nhé!',
      },
    ],
    thanks: {
      text: '谢谢小雪！绿茶真香，包子也很热乎！',
      pinyin: 'Xièxie Xiǎoxuě! Lǜchá zhēn xiāng, bāozi yě hěn rèhu!',
      vi: 'Cảm ơn Tiểu Tuyết! Trà xanh thơm quá, bánh bao cũng nóng hổi nữa!',
    },
    xp: 60,
    yuan: 12,
  },
  {
    id: 2,
    title: 'Trà chiều thơm ngát',
    request: {
      text: '林奶奶下午想品尝乌龙茶和茶点！',
      pinyin: 'Lín nǎinai xiàwǔ xiǎng pǐncháng wūlóngchá hé chádiǎn!',
      vi: 'Buổi chiều Bà Lâm muốn thưởng thức trà ô long và bánh trà!',
    },
    items: ['oolong', 'cake'],
    serveChoices: [
      {
        phrase: { text: '乌龙茶和茶点好了，请您品尝！', pinyin: 'Wūlóngchá hé chádiǎn hǎo le, qǐng nín pǐncháng!', vi: 'Trà ô long và bánh trà xong rồi ạ, mời bà thưởng thức!' },
        correct: true,
        feedback: 'Tuyệt vời! Bạn dùng từ 品尝 rất tự nhiên.',
      },
      {
        phrase: { text: '现在很晚了，我要睡觉了。', pinyin: 'Xiànzài hěn wǎn le, wǒ yào shuìjiào le.', vi: 'Bây giờ muộn rồi, cháu đi ngủ đây.' },
        correct: false,
        feedback: 'Chưa đến giờ ngủ đâu! Hãy mời bà dùng trà ô long nhé.',
      },
      {
        phrase: { text: '这件衣服多少钱？', pinyin: 'Zhè jiàn yīfu duōshao qián?', vi: 'Chiếc áo này bao nhiêu tiền?' },
        correct: false,
        feedback: 'Câu này dùng khi mua quần áo. Chọn câu mời trà và bánh trà nhé!',
      },
    ],
    thanks: {
      text: '太好了！在这里喝茶看桃花真舒服！',
      pinyin: 'Tài hǎo le! Zài zhèlǐ hēchá kàn táohuā zhēn shūfu!',
      vi: 'Tuyệt quá! Ngồi đây uống trà ngắm hoa đào thật dễ chịu!',
    },
    xp: 75,
    yuan: 15,
  },
];

export const WORLD_SPOTS: WorldSpot[] = [
  {
    id: 'dodo',
    x: -4.2,
    z: 2.3,
    labelY: 2.6,
    radius: 2.2,
    phrase: { text: '多多', pinyin: 'Duōduō', vi: 'Cú Dodo · Giao nhiệm vụ' },
    kind: 'npc',
    note: 'Chú cú quản lý luôn đứng cạnh cổng đèn lồng đón Tiểu Tuyết.',
  },
  {
    id: 'counter',
    x: 0.0,
    z: -3.2,
    labelY: 3.1,
    radius: 2.6,
    phrase: { text: '茶台', pinyin: 'chátái', vi: 'Quầy pha trà & bánh bao' },
    kind: 'station',
    note: 'Nơi pha trà nóng và lấy bánh bao từ xửng tre.',
  },
  {
    id: 'lin',
    x: 4.5,
    z: 1.5,
    labelY: 2.8,
    radius: 2.9,
    phrase: { text: '林奶奶', pinyin: 'Lín nǎinai', vi: 'Bà Lâm · Bàn sân vườn' },
    kind: 'npc',
    note: 'Bà Lâm thích ngồi bàn gỗ dưới tán hoa đào uống trà ấm.',
  },
  {
    id: 'cat',
    x: -3.4,
    z: -1.6,
    labelY: 1.5,
    radius: 2.0,
    phrase: { text: '小猫', pinyin: 'xiǎomāo', vi: 'Mèo Mướp tắm nắng' },
    kind: 'prop',
    note: 'Mướp thích nằm sưởi nắng ngay bậc thềm gỗ trước tiệm trà.',
  },
  {
    id: 'peach',
    x: 6.4,
    z: -1.6,
    labelY: 4.6,
    radius: 2.6,
    phrase: { text: '桃花', pinyin: 'táohuā', vi: 'Cây hoa đào' },
    kind: 'prop',
    note: 'Cánh hoa đào hồng rơi nhẹ trong gió chiều khắp sân tiệm trà.',
  },
  {
    id: 'lantern',
    x: 2.8,
    z: -4.5,
    labelY: 3.9,
    radius: 2.4,
    phrase: { text: '灯笼', pinyin: 'dēnglong', vi: 'Đèn lồng giấy' },
    kind: 'prop',
    note: 'Bật chế độ "Tối" ở góc trên để xem đèn lồng tỏa ánh sáng vàng ấm!',
  },
  {
    id: 'bridge',
    x: -6.3,
    z: 4.9,
    labelY: 1.9,
    radius: 2.6,
    phrase: { text: '小桥', pinyin: 'xiǎoqiáo', vi: 'Cầu gỗ bắc qua suối' },
    kind: 'prop',
    note: 'Cây cầu gỗ cong nối lối làng với khoảng sân tiệm trà DoDo.',
  },
];

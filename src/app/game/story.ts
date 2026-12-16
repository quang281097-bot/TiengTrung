export type Phrase = {
  text: string;
  pinyin: string;
  vi: string;
};

function phrase(text: string, pinyin: string, vi: string): Phrase {
  return { text, pinyin, vi };
}

// The tile matches the position in the 4 × 4 inventory, counted from zero.
export const actions = {
  sleep: { tile: 0, ...phrase('睡觉', 'shuìjiào', 'Đi ngủ') },
  wake: { tile: 1, ...phrase('起床', 'qǐchuáng', 'Thức dậy') },
  eat: { tile: 2, ...phrase('吃饭', 'chīfàn', 'Ăn cơm') },
  wash: { tile: 3, ...phrase('洗脸', 'xǐliǎn', 'Rửa mặt') },
  alarm: { tile: 4, ...phrase('关闹钟', 'guān nàozhōng', 'Tắt báo thức') },
  fold: { tile: 5, ...phrase('叠被子', 'dié bèizi', 'Gấp chăn') },
  slippers: { tile: 6, ...phrase('穿拖鞋', 'chuān tuōxié', 'Đi dép') },
  curtains: { tile: 7, ...phrase('拉开窗帘', 'lākāi chuānglián', 'Mở rèm cửa') },
  brush: { tile: 8, ...phrase('刷牙', 'shuāyá', 'Đánh răng') },
  change: { tile: 9, ...phrase('换衣服', 'huàn yīfu', 'Thay quần áo') },
  breakfast: { tile: 10, ...phrase('吃早饭', 'chī zǎofàn', 'Ăn sáng') },
  work: { tile: 11, ...phrase('上班', 'shàngbān', 'Đi làm') },
  coffee: { tile: 12, ...phrase('喝咖啡', 'hē kāfēi', 'Uống cà phê') },
  chat: { tile: 13, ...phrase('聊天', 'liáotiān', 'Trò chuyện') },
  shop: { tile: 14, ...phrase('去超市', 'qù chāoshì', 'Đi siêu thị') },
  cook: { tile: 15, ...phrase('做饭', 'zuòfàn', 'Nấu cơm') },
};

export type Action = keyof typeof actions;
export type Place = 'bedroom' | 'bathroom' | 'kitchen' | 'office' | 'cafe' | 'market' | 'living' | 'tea' | 'restaurant' | 'store';

export type BusTrip = {
  from: 'kitchen' | 'cafe';
  street: 'city' | 'market-street';
  route: string;
  sign: string;
  line: Phrase;
};

export type Moment = {
  action: Action;
  time: string;
  place: Place;
  trip?: BusTrip;
  prompt: Phrase;
  result: Phrase;
  alternatives: [Action, Action, Action];
  clue: string;
};

type Chapter = {
  title: Phrase;
  moments: Moment[];
};

export const morningRetry = phrase('不睡了，该起床了！', 'Bú shuì le, gāi qǐchuáng le!', 'Không ngủ nữa, đến lúc dậy rồi!');

export const chapters: Chapter[] = [
  {
    title: phrase('我的早晨', 'Wǒ de zǎochén', 'Buổi sáng của tôi'),
    moments: [
      {
        action: 'wake', time: '07:00', place: 'bedroom', alternatives: ['sleep', 'eat', 'wash'],
        prompt: phrase('要起床了！', 'Yào qǐchuáng le!', 'Đến lúc phải dậy rồi!'),
        result: phrase('我起床了！', 'Wǒ qǐchuáng le!', 'Tôi dậy rồi!'),
        clue: 'Chuông reo rồi. Hãy giúp Nhất Tuyết ra khỏi giường trước nhé.',
      },
      {
        action: 'alarm', time: '07:01', place: 'bedroom', alternatives: ['wake', 'slippers', 'fold'],
        prompt: phrase('该关闹钟了！', 'Gāi guān nàozhōng le!', 'Đến lúc tắt báo thức rồi!'),
        result: phrase('我把闹钟关了。', 'Wǒ bǎ nàozhōng guān le.', 'Tôi tắt báo thức rồi.'),
        clue: 'Đồng hồ bên gối vẫn đang reo. Hãy làm cho căn phòng yên tĩnh nhé.',
      },
      {
        action: 'fold', time: '07:02', place: 'bedroom', alternatives: ['curtains', 'wash', 'change'],
        prompt: phrase('我要叠被子。', 'Wǒ yào dié bèizi.', 'Tôi muốn gấp chăn.'),
        result: phrase('被子叠好了！', 'Bèizi dié hǎo le!', 'Chăn đã được gấp gọn rồi!'),
        clue: 'Tấm chăn hoa vẫn trải trên giường. Hãy xếp nó lại cho gọn.',
      },
      {
        action: 'slippers', time: '07:03', place: 'bedroom', alternatives: ['brush', 'sleep', 'change'],
        prompt: phrase('该穿拖鞋了！', 'Gāi chuān tuōxié le!', 'Đến lúc đi dép rồi!'),
        result: phrase('我穿上拖鞋了。', 'Wǒ chuānshang tuōxié le.', 'Tôi đã xỏ dép vào chân.'),
        clue: 'Sàn nhà còn lạnh. Có một đôi dép thỏ ở cạnh giường đấy.',
      },
      {
        action: 'curtains', time: '07:04', place: 'bedroom', alternatives: ['alarm', 'fold', 'breakfast'],
        prompt: phrase('我要拉开窗帘。', 'Wǒ yào lākāi chuānglián.', 'Tôi muốn mở rèm cửa.'),
        result: phrase('窗帘拉开了，真亮！', 'Chuānglián lākāi le, zhēn liàng!', 'Rèm mở rồi, sáng quá!'),
        clue: 'Nắng sớm đang ở sau tấm rèm. Hãy để ánh sáng tràn vào phòng.',
      },
    ],
  },
  {
    title: phrase('出门前', 'Chūmén qián', 'Trước khi ra ngoài'),
    moments: [
      {
        action: 'brush', time: '07:10', place: 'bathroom', alternatives: ['wash', 'eat', 'coffee'],
        prompt: phrase('我先刷牙。', 'Wǒ xiān shuāyá.', 'Tôi đánh răng trước.'),
        result: phrase('我刷完牙了。', 'Wǒ shuā wán yá le.', 'Tôi đánh răng xong rồi.'),
        clue: 'Nhất Tuyết cần bàn chải và kem để làm sạch răng.',
      },
      {
        action: 'wash', time: '07:15', place: 'bathroom', alternatives: ['brush', 'curtains', 'cook'],
        prompt: phrase('现在我要洗脸。', 'Xiànzài wǒ yào xǐliǎn.', 'Giờ tôi muốn rửa mặt.'),
        result: phrase('洗完脸，真舒服！', 'Xǐ wán liǎn, zhēn shūfu!', 'Rửa mặt xong, dễ chịu quá!'),
        clue: 'Đánh răng xong rồi. Dùng nước và khăn để làm sạch mặt nhé.',
      },
      {
        action: 'change', time: '07:20', place: 'bedroom', alternatives: ['fold', 'slippers', 'work'],
        prompt: phrase('我要换衣服。', 'Wǒ yào huàn yīfu.', 'Tôi muốn thay quần áo.'),
        result: phrase('我换好衣服了。', 'Wǒ huàn hǎo yīfu le.', 'Tôi thay đồ xong rồi.'),
        clue: 'Nhất Tuyết vẫn mặc đồ ngủ. Hãy chọn trang phục để đi làm.',
      },
      {
        action: 'breakfast', time: '07:30', place: 'kitchen', alternatives: ['shop', 'coffee', 'wash'],
        prompt: phrase('一起吃早饭吧！', 'Yìqǐ chī zǎofàn ba!', 'Cùng ăn sáng nhé!'),
        result: phrase('今天的早饭真好吃！', 'Jīntiān de zǎofàn zhēn hǎochī!', 'Bữa sáng hôm nay ngon quá!'),
        clue: 'Bữa ăn đầu tiên trong ngày đã sẵn sàng trên bàn.',
      },
    ],
  },
  {
    title: phrase('在城里', 'Zài chéng lǐ', 'Một ngày trong phố'),
    moments: [
      {
        action: 'work', time: '08:00', place: 'office', alternatives: ['chat', 'sleep', 'shop'],
        trip: {
          from: 'kitchen',
          street: 'city',
          route: 'Nhà → Công ty',
          sign: '公司',
          line: phrase('我坐公交车去上班。', 'Wǒ zuò gōngjiāochē qù shàngbān.', 'Tôi đi xe buýt đến công ty.'),
        },
        prompt: phrase('该上班了！', 'Gāi shàngbān le!', 'Đến giờ đi làm rồi!'),
        result: phrase('我到公司了！', 'Wǒ dào gōngsī le!', 'Tôi đến công ty rồi!'),
        clue: 'Đã tám giờ, máy tính và tài liệu ở văn phòng đang đợi Nhất Tuyết.',
      },
      {
        action: 'coffee', time: '15:00', place: 'cafe', alternatives: ['wash', 'breakfast', 'shop'],
        prompt: phrase('我想喝咖啡。', 'Wǒ xiǎng hē kāfēi.', 'Tôi muốn uống cà phê.'),
        result: phrase('这杯咖啡很香。', 'Zhè bēi kāfēi hěn xiāng.', 'Tách cà phê này thơm quá.'),
        clue: 'Giờ nghỉ chiều rồi. Hãy chọn tách đồ uống thơm nóng.',
      },
      {
        action: 'chat', time: '15:10', place: 'cafe', alternatives: ['work', 'cook', 'brush'],
        prompt: phrase('我想和朋友聊天。', 'Wǒ xiǎng hé péngyou liáotiān.', 'Tôi muốn trò chuyện với bạn.'),
        result: phrase('我们聊得很开心！', 'Wǒmen liáo de hěn kāixīn!', 'Chúng tôi trò chuyện rất vui!'),
        clue: 'Bạn của Nhất Tuyết đang vẫy tay. Hãy cùng nhau nói vài câu.',
      },
      {
        action: 'shop', time: '17:30', place: 'market', alternatives: ['cook', 'breakfast', 'change'],
        trip: {
          from: 'cafe',
          street: 'market-street',
          route: 'Quán cà phê → Siêu thị',
          sign: '超市',
          line: phrase('我坐公交车去超市。', 'Wǒ zuò gōngjiāochē qù chāoshì.', 'Tôi đi xe buýt tới siêu thị.'),
        },
        prompt: phrase('去超市买水果吧！', 'Qù chāoshì mǎi shuǐguǒ ba!', 'Đi siêu thị mua trái cây nhé!'),
        result: phrase('水果都买齐了！', 'Shuǐguǒ dōu mǎi qí le!', 'Mua đủ trái cây rồi!'),
        clue: 'Nhất Tuyết cần đến nơi có nhiều quầy bán trái cây.',
      },
    ],
  },
  {
    title: phrase('我的晚上', 'Wǒ de wǎnshang', 'Buổi tối của tôi'),
    moments: [
      {
        action: 'cook', time: '18:00', place: 'kitchen', alternatives: ['eat', 'shop', 'coffee'],
        prompt: phrase('我要做饭了。', 'Wǒ yào zuòfàn le.', 'Tôi chuẩn bị nấu cơm.'),
        result: phrase('晚饭做好了！', 'Wǎnfàn zuò hǎo le!', 'Bữa tối nấu xong rồi!'),
        clue: 'Nguyên liệu đã mua xong, giờ cần dùng nồi và bếp.',
      },
      {
        action: 'eat', time: '18:30', place: 'kitchen', alternatives: ['work', 'cook', 'chat'],
        prompt: phrase('来吃饭吧！', 'Lái chīfàn ba!', 'Đến ăn cơm nào!'),
        result: phrase('我吃饱了！', 'Wǒ chī bǎo le!', 'Tôi ăn no rồi!'),
        clue: 'Cơm đã nấu xong. Hãy lấy bát đũa và thưởng thức bữa tối.',
      },
      {
        action: 'sleep', time: '22:00', place: 'bedroom', alternatives: ['wake', 'slippers', 'curtains'],
        prompt: phrase('我困了，想睡觉。', 'Wǒ kùn le, xiǎng shuìjiào.', 'Tôi buồn ngủ rồi, muốn đi ngủ.'),
        result: phrase('晚安，明天见！', 'Wǎn’ān, míngtiān jiàn!', 'Chúc ngủ ngon, hẹn mai gặp lại!'),
        clue: 'Đã khuya rồi. Sau một ngày dài, Nhất Tuyết cần nằm xuống nghỉ ngơi.',
      },
    ],
  },
];

export function shuffled<T>(items: readonly T[]): T[] {
  const choices = [...items];
  for (let i = choices.length - 1; i > 0; i--) {
    const other = Math.floor(Math.random() * (i + 1));
    [choices[i], choices[other]] = [choices[other], choices[i]];
  }
  return choices;
}

export function shuffleChoices(moment: Moment) {
  return shuffled([moment.action, ...moment.alternatives]);
}

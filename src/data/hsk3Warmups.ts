import type { SupportedHsk3LessonNumber } from './hsk3Types';
import { pictures, warmupPicture, type LessonWarmup, type WarmupTerm, type WarmupItem } from './lessonWarmup';

function dialogue(first: WarmupTerm, second: WarmupTerm) {
  return { title: 'Hỏi đáp theo cặp và ghi lại câu trả lời của bạn', questions: [first, second] };
}

function scene(answer: string, sheet: 'activities' | 'customs', cell: number, alt: string): WarmupItem {
  return { answer, picture: { level: 3, tile: [sheet, cell], alt } };
}

// 《新HSK教程 3》热身. Bài 2 và 16 có phần hỏi đáp ở trang tiếp theo.
export const hsk3Warmups: Record<SupportedHsk3LessonNumber, LessonWarmup> = {
  1: [
    pictures(3, 1, [
      ['照片', 'zhàopiàn', 'Ảnh'], ['行李箱', 'xínglixiāng', 'Va li'], ['头发', 'tóufa', 'Tóc'],
      ['身高', 'shēngāo', 'Chiều cao'], ['护照', 'hùzhào', 'Hộ chiếu'], ['接人', 'jiē rén', 'Đón người'],
    ], [
      ['头发', 'Cô gái có mái tóc dài nhìn từ sau'], ['照片', 'Các tấm ảnh du lịch trên tường'],
      ['接人', 'Hai người gặp nhau ở sảnh đến của sân bay'], ['身高', 'Hai bạn nhỏ đứng bên thước đo'],
      ['行李箱', 'Hai va li kéo'], ['护照', 'Hộ chiếu kèm vé máy bay'],
    ]),
    dialogue(
      ['在机场，你的护照、机票或行李丢了，你会怎么做？', 'Zài jīchǎng, nǐ de hùzhào, jīpiào huò xíngli diū le, nǐ huì zěnme zuò?', 'Ở sân bay, bạn sẽ làm gì nếu mất hộ chiếu, vé máy bay hoặc hành lý?'],
      ['公司让你去机场接人，你没见过这个人，你会怎么做？', 'Gōngsī ràng nǐ qù jīchǎng jiē rén, nǐ méi jiànguo zhège rén, nǐ huì zěnme zuò?', 'Công ty cử bạn ra sân bay đón một người chưa từng gặp. Bạn sẽ làm gì?'],
    ),
  ],
  2: [
    {
      title: 'Điền từ còn thiếu vào thực đơn',
      words: [
        ['菜单', 'càidān', 'Thực đơn'], ['饮料', 'yǐnliào', 'Đồ uống'], ['绿茶', 'lǜchá', 'Trà xanh'],
        ['蛋糕', 'dàngāo', 'Bánh kem'], ['鸡肉', 'jīròu', 'Thịt gà'],
      ],
      items: [
        { prompt: ['____（肉、甜品、主食、饮料）', 'Ròu, tiánpǐn, zhǔshí, yǐnliào', 'Tên bảng liệt kê các món ăn và thức uống'], answer: '菜单' },
        { prompt: ['肉 · 鱼肉、羊肉、____', 'Ròu · yúròu, yángròu', 'Thịt · Cá, thịt cừu và …'], answer: '鸡肉' },
        { prompt: ['甜品 · ____、冰激凌', 'Tiánpǐn · bīngjilíng', 'Tráng miệng · … và kem'], answer: '蛋糕' },
        { prompt: ['____ · 咖啡、奶茶、红茶', 'Kāfēi, nǎichá, hóngchá', 'Nhóm gồm cà phê, trà sữa và hồng trà'], answer: '饮料' },
        { prompt: ['茶 · 红茶、____', 'Chá · hóngchá', 'Trà · Hồng trà và …'], answer: '绿茶' },
      ],
    },
    dialogue(
      ['你经常点外卖吗？你什么时候一定会点外卖？', 'Nǐ jīngcháng diǎn wàimài ma? Nǐ shénme shíhou yídìng huì diǎn wàimài?', 'Bạn có hay đặt đồ ăn giao tận nơi không? Khi nào bạn nhất định sẽ đặt?'],
      ['有外国朋友来中国，你想带他去吃什么？为什么？', 'Yǒu wàiguó péngyou lái Zhōngguó, nǐ xiǎng dài tā qù chī shénme? Wèishénme?', 'Bạn muốn dẫn một người bạn nước ngoài đến Trung Quốc ăn món gì? Vì sao?'],
    ),
  ],
  3: [
    pictures(3, 7, [
      ['卫生间', 'wèishēngjiān', 'Phòng vệ sinh'], ['空调', 'kōngtiáo', 'Điều hòa'], ['冰箱', 'bīngxiāng', 'Tủ lạnh'],
      ['洗衣机', 'xǐyījī', 'Máy giặt'], ['灯', 'dēng', 'Đèn'], ['花园', 'huāyuán', 'Vườn hoa'],
    ], [
      ['冰箱', 'Tủ lạnh mở cửa'], ['空调', 'Máy lạnh gắn tường và điều khiển'], ['洗衣机', 'Máy giặt cửa trước'],
      ['花园', 'Lối đi giữa những luống hoa'], ['卫生间', 'Phòng có bồn rửa và bồn cầu'], ['灯', 'Đèn bàn đang sáng'],
    ]),
    dialogue(
      ['你喜欢现在住的房子吗？为什么？', 'Nǐ xǐhuan xiànzài zhù de fángzi ma? Wèishénme?', 'Bạn có thích căn nhà đang ở không? Vì sao?'],
      ['你搬过家吗？你是怎么找到新房子的？', 'Nǐ bānguo jiā ma? Nǐ shì zěnme zhǎodào xīn fángzi de?', 'Bạn từng chuyển nhà chưa? Bạn đã tìm được nhà mới bằng cách nào?'],
    ),
  ],
  4: [
    pictures(3, 13, [
      ['相机', 'xiàngjī', 'Máy ảnh'], ['羊', 'yáng', 'Cừu'], ['月亮', 'yuèliang', 'Mặt trăng'],
      ['宾馆', 'bīnguǎn', 'Khách sạn'], ['骑马', 'qí mǎ', 'Cưỡi ngựa'], ['海', 'hǎi', 'Biển'],
    ], [
      ['宾馆', 'Phòng khách sạn hai giường'], ['骑马', 'Cô gái trên lưng ngựa'], ['月亮', 'Trăng tròn trên trời đêm'],
      ['羊', 'Hai con cừu trên đồng'], ['相机', 'Máy ảnh có ống kính'], ['海', 'Mặt biển xanh có sóng'],
    ]),
    dialogue(
      ['你喜欢旅游吗？为什么？', 'Nǐ xǐhuan lǚyóu ma? Wèishénme?', 'Bạn có thích du lịch không? Vì sao?'],
      ['下一个假期，你打算去哪儿旅游？', 'Xià yí ge jiàqī, nǐ dǎsuàn qù nǎr lǚyóu?', 'Kỳ nghỉ tới bạn định đi du lịch ở đâu?'],
    ),
  ],
  5: [
    pictures(3, 19, [
      ['太阳', 'tàiyáng', 'Mặt trời'], ['爬山', 'pá shān', 'Leo núi'], ['鞋', 'xié', 'Giày'],
      ['拍照', 'pāi zhào', 'Chụp ảnh'], ['音乐', 'yīnyuè', 'Âm nhạc'], ['树', 'shù', 'Cây'],
    ], [
      ['爬山', 'Hai người leo đường núi'], ['鞋', 'Đôi giày trắng'], ['树', 'Cây xanh giữa đồng'],
      ['太阳', 'Mặt trời màu vàng lúc hoàng hôn'], ['拍照', 'Dùng điện thoại chụp phong cảnh'], ['音乐', 'Khuông nhạc với các nốt nhạc'],
    ]),
    dialogue(
      ['你对什么事情感兴趣？为什么？', 'Nǐ duì shénme shìqing gǎn xìngqù? Wèishénme?', 'Bạn hứng thú với việc gì? Vì sao?'],
      ['你手机里最满意的照片是哪张？为什么？', 'Nǐ shǒujī lǐ zuì mǎnyì de zhàopiàn shì nǎ zhāng? Wèishénme?', 'Trong điện thoại của bạn, bức ảnh nào khiến bạn hài lòng nhất? Vì sao?'],
    ),
  ],
  6: [
    pictures(3, 25, [
      ['高铁', 'gāotiě', 'Tàu cao tốc'], ['检票', 'jiǎn piào', 'Soát vé'], ['耳机', 'ěrjī', 'Tai nghe'],
      ['路口', 'lùkǒu', 'Giao lộ'], ['红绿灯', 'hónglǜdēng', 'Đèn giao thông'], ['沙发', 'shāfā', 'Ghế sofa'],
    ], [
      ['沙发', 'Ghế dài có đệm'], ['检票', 'Hành khách đưa vé qua máy soát vé'], ['耳机', 'Tai nghe chụp đầu'],
      ['红绿灯', 'Cột đèn tín hiệu ba màu'], ['路口', 'Hai con đường giao nhau'], ['高铁', 'Tàu cao tốc chạy qua núi'],
    ]),
    dialogue(
      ['你坐过哪些交通工具？', 'Nǐ zuòguo nǎxiē jiāotōng gōngjù?', 'Bạn từng đi những phương tiện nào?'],
      ['你最喜欢哪种交通工具？为什么？', 'Nǐ zuì xǐhuan nǎ zhǒng jiāotōng gōngjù? Wèishénme?', 'Bạn thích phương tiện nào nhất? Vì sao?'],
    ),
  ],
  7: [
    {
      title: 'Chọn lượng từ hoặc đơn vị phù hợp. Một từ có thể dùng nhiều lần.',
      words: [
        ['条', 'tiáo', 'Chiếc (váy, quần)'], ['辆', 'liàng', 'Chiếc (xe)'], ['斤', 'jīn', 'Nửa ki-lô-gam'],
        ['个', 'gè', 'Cái, quả'], ['角', 'jiǎo', 'Hào (một phần mười tệ)'],
      ],
      items: [
        { answer: '个', picture: warmupPicture(3, 31, 'Một quả dưa hấu'), prompt: ['一（ ）西瓜', 'yí … xīguā', 'Một quả dưa hấu'] },
        { answer: '斤', picture: warmupPicture(3, 32, 'Chuối trên cân'), prompt: ['两（ ）香蕉 · 1\u00a0kg', 'liǎng … xiāngjiāo', 'Một ki-lô-gam chuối'] },
        { answer: '辆', picture: warmupPicture(3, 33, 'Xe đạp'), prompt: ['一（ ）自行车', 'yí … zìxíngchē', 'Một chiếc xe đạp'] },
        { answer: '条', picture: warmupPicture(3, 34, 'Váy kẻ sọc'), prompt: ['一（ ）裙子', 'yì … qúnzi', 'Một chiếc váy'] },
        { answer: '角', picture: warmupPicture(3, 35, 'Đồng tiền năm hào'), prompt: ['五（ ）钱', 'wǔ … qián', 'Năm hào'] },
        { answer: '条', picture: warmupPicture(3, 36, 'Quần đùi'), prompt: ['一（ ）短裤', 'yì … duǎnkù', 'Một chiếc quần đùi'] },
      ],
    },
    dialogue(
      ['你喜欢在网上买东西吗？为什么？', 'Nǐ xǐhuan zài wǎngshàng mǎi dōngxi ma? Wèishénme?', 'Bạn có thích mua hàng trên mạng không? Vì sao?'],
      ['你会去商店买什么东西？为什么？', 'Nǐ huì qù shāngdiàn mǎi shénme dōngxi? Wèishénme?', 'Bạn sẽ đến cửa hàng để mua gì? Vì sao?'],
    ),
  ],
  8: [
    pictures(3, 37, [
      ['耳朵', 'ěrduo', 'Tai'], ['腿', 'tuǐ', 'Chân'], ['发烧', 'fāshāo', 'Sốt'],
      ['病人', 'bìngrén', 'Bệnh nhân'], ['感冒', 'gǎnmào', 'Cảm lạnh'], ['胖', 'pàng', 'Béo'],
    ], [
      ['病人', 'Người mặc đồ bệnh viện đang truyền dịch'], ['发烧', 'Mẹ đo nhiệt độ cho em bé nóng trán'],
      ['胖', 'Người có vòng bụng lớn đang được lấy số đo'], ['耳朵', 'Cận cảnh tai người'],
      ['腿', 'Vận động viên chỉ vào chân'], ['感冒', 'Cô gái hắt hơi vào khăn giấy'],
    ]),
    dialogue(
      ['你有哪些健康的生活习惯？', 'Nǐ yǒu nǎxiē jiànkāng de shēnghuó xíguàn?', 'Bạn có những thói quen sinh hoạt lành mạnh nào?'],
      ['身体不舒服的时候，你会怎么办？你会去看医生吗？', 'Shēntǐ bù shūfu de shíhou, nǐ huì zěnme bàn? Nǐ huì qù kàn yīshēng ma?', 'Khi thấy không khỏe bạn làm gì? Bạn có đi khám không?'],
    ),
  ],
  9: [
    {
      title: 'Chọn từ phù hợp với từng tranh thể thao',
      words: [
        ['球场', 'qiúchǎng', 'Sân bóng'], ['得分', 'dé fēn', 'Ghi điểm'], ['羽毛球', 'yǔmáoqiú', 'Cầu lông'],
        ['网球', 'wǎngqiú', 'Quần vợt'], ['足球', 'zúqiú', 'Bóng đá'], ['篮球', 'lánqiú', 'Bóng rổ'],
      ],
      items: [
        scene('得分', 'activities', 1, 'Bảng điểm 6 và 4'), scene('网球', 'activities', 2, 'Vợt và bóng tennis'),
        scene('球场', 'activities', 3, 'Sân bóng ngoài trời'), scene('篮球', 'activities', 4, 'Bóng rổ trên sàn'),
        scene('足球', 'activities', 5, 'Cầu thủ đá bóng'), scene('羽毛球', 'activities', 6, 'Vợt và quả cầu lông'),
      ],
    },
    dialogue(
      ['你喜欢什么运动？你参加过什么比赛？', 'Nǐ xǐhuan shénme yùndòng? Nǐ cānjiāguo shénme bǐsài?', 'Bạn thích môn thể thao nào? Bạn từng tham gia giải đấu nào?'],
      ['你看过体育比赛吗？介绍一下你看过的比赛。', 'Nǐ kànguo tǐyù bǐsài ma? Jièshào yíxià nǐ kànguo de bǐsài.', 'Bạn từng xem thi đấu thể thao chưa? Hãy kể về một trận đấu bạn đã xem.'],
    ),
  ],
  10: [
    pictures(3, 43, [
      ['办公室', 'bàngōngshì', 'Văn phòng'], ['黑板', 'hēibǎn', 'Bảng đen'], ['数学', 'shùxué', 'Toán học'],
      ['考试', 'kǎoshì', 'Thi'], ['历史', 'lìshǐ', 'Lịch sử'], ['成绩', 'chéngjì', 'Điểm số'],
    ], [
      ['黑板', 'Cô giáo cầm phấn trước bảng'], ['历史', 'Hiện vật cổ trong bảo tàng'], ['考试', 'Tô phiếu thi trắc nghiệm'],
      ['办公室', 'Phòng có nhiều bàn làm việc và máy tính'], ['成绩', 'Học sinh khoe bài được 100 điểm'], ['数学', 'Các phép tính trên bảng'],
    ]),
    dialogue(
      ['上课的时候你记笔记吗？你一般记什么？', 'Shàng kè de shíhou nǐ jì bǐjì ma? Nǐ yìbān jì shénme?', 'Khi học bạn có ghi chép không? Bạn thường ghi gì?'],
      ['在家写作业的时候看到不会的题，你怎么办？', 'Zài jiā xiě zuòyè de shíhou kàndào bú huì de tí, nǐ zěnme bàn?', 'Làm bài tập ở nhà, bạn làm gì khi gặp câu không biết giải?'],
    ),
  ],
  11: [
    {
      title: 'Chọn từ hoặc cụm từ phù hợp với từng tranh',
      words: [
        ['会议室', 'huìyìshì', 'Phòng họp'], ['开会', 'kāi huì', 'Họp'], ['休假', 'xiū jià', 'Nghỉ phép'],
        ['笔记本电脑', 'bǐjìběn diànnǎo', 'Máy tính xách tay'], ['发邮件', 'fā yóujiàn', 'Gửi thư điện tử'], ['经理', 'jīnglǐ', 'Quản lý'],
      ],
      items: [
        scene('会议室', 'activities', 7, 'Phòng họp trống'), scene('休假', 'activities', 12, 'Một người nghỉ ngơi ngoài trời trong kỳ nghỉ'),
        scene('发邮件', 'activities', 9, 'Người gửi thư trên máy tính'), scene('笔记本电脑', 'activities', 10, 'Máy tính xách tay trên bàn'),
        scene('开会', 'activities', 11, 'Các đồng nghiệp họp quanh bàn'), { answer: '经理', picture: warmupPicture(3, 79, 'Người quản lý giao việc cho nhân viên') },
      ],
    },
    dialogue(
      ['你觉得工作和家人哪个更重要？为什么？', 'Nǐ juéde gōngzuò hé jiārén nǎge gèng zhòngyào? Wèishénme?', 'Theo bạn, công việc và gia đình, bên nào quan trọng hơn? Vì sao?'],
      ['你愿意一个人完成工作还是跟同事一起完成工作？为什么？', 'Nǐ yuànyì yí ge rén wánchéng gōngzuò háishi gēn tóngshì yìqǐ wánchéng gōngzuò? Wèishénme?', 'Bạn thích làm việc một mình hay cùng đồng nghiệp? Vì sao?'],
    ),
  ],
  12: [
    pictures(3, 49, [
      ['冬天', 'dōngtiān', 'Mùa đông'], ['雨衣', 'yǔyī', 'Áo mưa'], ['船', 'chuán', 'Thuyền'],
      ['雨伞', 'yǔsǎn', 'Ô che mưa'], ['公园', 'gōngyuán', 'Công viên'], ['街', 'jiē', 'Phố'],
    ], [
      ['雨衣', 'Em bé mặc áo mưa vàng'], ['船', 'Thuyền trên hồ'], ['公园', 'Công viên có lối đi và nhà nghỉ chân'],
      ['街', 'Phố có người qua đường'], ['冬天', 'Làng phủ tuyết mùa đông'], ['雨伞', 'Chiếc ô mở dưới mưa'],
    ]),
    dialogue(
      ['对你来说，天气会影响你吗？', 'Duì nǐ lái shuō, tiānqì huì yǐngxiǎng nǐ ma?', 'Thời tiết có ảnh hưởng đến bạn không?'],
      ['你愿意生活在一年有两个季节的地方还是有四个季节的地方？', 'Nǐ yuànyì shēnghuó zài yì nián yǒu liǎng ge jìjié de dìfang háishi yǒu sì ge jìjié de dìfang?', 'Bạn muốn sống ở nơi mỗi năm có hai mùa hay bốn mùa?'],
    ),
  ],
  13: [
    pictures(3, 55, [
      ['夫妻', 'fūqī', 'Vợ chồng'], ['红茶', 'hóngchá', 'Hồng trà'], ['盘子', 'pánzi', 'Đĩa'],
      ['礼物', 'lǐwù', 'Quà tặng'], ['邻居', 'línjū', 'Hàng xóm'], ['画家', 'huàjiā', 'Họa sĩ'],
    ], [
      ['红茶', 'Tách trà màu hổ phách và lá trà khô'], ['邻居', 'Hai người ở hai căn hộ cạnh nhau trò chuyện'],
      ['盘子', 'Đĩa sứ hoa xanh'], ['画家', 'Người vẽ tranh trên giá'], ['夫妻', 'Hai vợ chồng khoe nhẫn cưới'], ['礼物', 'Hộp quà đỏ có nơ vàng'],
    ]),
    dialogue(
      ['你去朋友家做客会带什么礼物？为什么？', 'Nǐ qù péngyou jiā zuòkè huì dài shénme lǐwù? Wèishénme?', 'Khi đến chơi nhà bạn, bạn sẽ mang quà gì? Vì sao?'],
      ['朋友来你家做过客吗？你们一起做什么了？', 'Péngyou lái nǐ jiā zuòguo kè ma? Nǐmen yìqǐ zuò shénme le?', 'Bạn bè đã đến nhà bạn chơi chưa? Các bạn đã cùng làm gì?'],
    ),
  ],
  14: [
    pictures(3, 61, [
      ['词典', 'cídiǎn', 'Từ điển'], ['报纸', 'bàozhǐ', 'Báo giấy'], ['图书馆', 'túshūguǎn', 'Thư viện'],
      ['电子书', 'diànzǐshū', 'Sách điện tử'], ['班级', 'bānjí', 'Lớp học'], ['校长', 'xiàozhǎng', 'Hiệu trưởng'],
    ], [
      ['校长', 'Hiệu trưởng trao bằng tốt nghiệp'], ['词典', 'Sách tra cứu có các mục từ'], ['图书馆', 'Phòng đọc với nhiều kệ sách'],
      ['电子书', 'Sách trên màn hình máy đọc'], ['报纸', 'Chồng báo giấy'], ['班级', 'Các bạn học sinh cùng lớp'],
    ]),
    dialogue(
      ['下课以后，你常常做什么？', 'Xià kè yǐhòu, nǐ chángcháng zuò shénme?', 'Sau giờ học bạn thường làm gì?'],
      ['你觉得学校最有意思的活动是什么？为什么？', 'Nǐ juéde xuéxiào zuì yǒu yìsi de huódòng shì shénme? Wèishénme?', 'Theo bạn hoạt động nào ở trường thú vị nhất? Vì sao?'],
    ),
  ],
  15: [
    pictures(3, 67, [
      ['河', 'hé', 'Sông'], ['老人', 'lǎorén', 'Người cao tuổi'], ['草地', 'cǎodì', 'Bãi cỏ'],
      ['蓝天', 'lán tiān', 'Trời xanh'], ['马路', 'mǎlù', 'Đường phố'], ['游戏', 'yóuxì', 'Trò chơi'],
    ], [
      ['游戏', 'Trẻ em chơi đuổi bắt'], ['马路', 'Đường nhựa có vạch kẻ'], ['老人', 'Các cụ già uống trà'],
      ['河', 'Dòng sông uốn lượn'], ['蓝天', 'Bầu trời xanh có mây trắng'], ['草地', 'Thảm cỏ xanh'],
    ]),
    dialogue(
      ['你喜欢住在大城市吗？为什么？', 'Nǐ xǐhuan zhù zài dà chéngshì ma? Wèishénme?', 'Bạn thích sống ở thành phố lớn không? Vì sao?'],
      ['你家附近环境怎么样？你觉得住在那里方便吗？', 'Nǐ jiā fùjìn huánjìng zěnmeyàng? Nǐ juéde zhù zài nàli fāngbiàn ma?', 'Môi trường quanh nhà bạn thế nào? Sống ở đó có thuận tiện không?'],
    ),
  ],
  16: [
    {
      title: 'Chọn tên bộ phận của gấu trúc theo vị trí đánh số',
      words: [
        ['脸', 'liǎn', 'Mặt'], ['嘴', 'zuǐ', 'Miệng'], ['眼睛', 'yǎnjing', 'Mắt'], ['耳朵', 'ěrduo', 'Tai'], ['脚', 'jiǎo', 'Bàn chân'],
      ],
      diagram: { level: 3, tile: ['rivers', 4], alt: 'Hai chú gấu trúc chơi trên bãi cỏ' },
      items: [
        { answer: '脚', pin: [45, 82, 27, 89] }, { answer: '眼睛', pin: [22, 51, 10, 29] },
        { answer: '耳朵', pin: [73, 11, 89, 12] }, { answer: '嘴', pin: [66, 43, 55, 65] },
        { answer: '脸', pin: [72, 37, 91, 46] },
      ],
    },
    dialogue(
      ['你喜欢去动物园吗？你在动物园最喜欢看什么动物？', 'Nǐ xǐhuan qù dòngwùyuán ma? Nǐ zài dòngwùyuán zuì xǐhuan kàn shénme dòngwù?', 'Bạn có thích đi sở thú không? Bạn thích xem con vật nào nhất?'],
      ['你养过什么小动物？给同学介绍一下你养过的动物。', 'Nǐ yǎngguo shénme xiǎo dòngwù? Gěi tóngxué jièshào yíxià nǐ yǎngguo de dòngwù.', 'Bạn từng nuôi con vật nào? Hãy giới thiệu với bạn học.'],
    ),
  ],
  17: [
    pictures(3, 73, [
      ['生气', 'shēngqì', 'Tức giận'], ['害怕', 'hàipà', 'Sợ hãi'], ['开心', 'kāixīn', 'Vui vẻ'],
      ['紧张', 'jǐnzhāng', 'Căng thẳng'], ['容易', 'róngyì', 'Dễ dàng'], ['选择', 'xuǎnzé', 'Lựa chọn'],
    ], [
      ['容易', 'Chàng trai nâng tạ nhẹ tênh bằng một ngón tay'], ['紧张', 'Người nói lau mồ hôi trước micro'], ['开心', 'Hai mẹ con ôm nhau cười'],
      ['选择', 'Người đứng trước nhiều biển chỉ hướng'], ['害怕', 'Cô gái sợ hãi che mặt'], ['生气', 'Bé gái cau mày khoanh tay'],
    ]),
    dialogue(
      ['什么时候你会觉得紧张？为什么？', 'Shénme shíhou nǐ huì juéde jǐnzhāng? Wèishénme?', 'Bạn cảm thấy căng thẳng khi nào? Vì sao?'],
      ['父母不同意你的决定，你会怎么办？', 'Fùmǔ bù tóngyì nǐ de juédìng, nǐ huì zěnme bàn?', 'Bạn sẽ làm gì khi bố mẹ không đồng ý với quyết định của bạn?'],
    ),
  ],
  18: [
    {
      title: 'Chọn hoạt động đón Tết phù hợp với từng tranh',
      words: [
        ['包饺子', 'bāo jiǎozi', 'Gói sủi cảo'], ['给红包', 'gěi hóngbāo', 'Mừng tuổi'], ['说“过年好”', 'shuō “guònián hǎo”', 'Chúc mừng năm mới'],
        ['吃年夜饭', 'chī niányèfàn', 'Ăn cơm tất niên'], ['打扫房子', 'dǎsǎo fángzi', 'Dọn nhà'],
        ['看春节联欢晚会', 'kàn Chūnjié liánhuān wǎnhuì', 'Xem chương trình văn nghệ đêm giao thừa'],
      ],
      items: [
        scene('说“过年好”', 'customs', 8, 'Mọi người chắp tay chúc Tết'), scene('给红包', 'customs', 2, 'Ông trao lì xì cho cháu'),
        scene('吃年夜饭', 'customs', 3, 'Đại gia đình cùng ăn cơm tất niên'), scene('包饺子', 'customs', 4, 'Bàn tay đang gói sủi cảo'),
        scene('看春节联欢晚会', 'customs', 7, 'Cả nhà xem văn nghệ trên tivi'), { answer: '打扫房子', picture: warmupPicture(3, 80, 'Người đang phủi bụi dọn nhà') },
      ],
    },
    dialogue(
      ['你在中国过过哪些节日？', 'Nǐ zài Zhōngguó guòguo nǎxiē jiérì?', 'Bạn từng đón những ngày lễ nào ở Trung Quốc?'],
      ['你知道中国人怎么过春节吗？', 'Nǐ zhīdào Zhōngguó rén zěnme guò Chūnjié ma?', 'Bạn có biết người Trung Quốc đón Tết Nguyên đán thế nào không?'],
    ),
  ],
};

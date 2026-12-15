import type { SupportedHsk2LessonNumber } from './hsk2Types';
import { pictures, warmupPicture, type LessonWarmup } from './lessonWarmup';

// 《新HSK教程 2》热身. Giữ thứ tự từ trong sách và ghi đáp án ngay cạnh mô tả tranh.
export const hsk2Warmups: Record<SupportedHsk2LessonNumber, LessonWarmup> = {
  1: [
    pictures(2, 1, [
      ['不好意思', 'bù hǎoyìsi', 'Ngại quá, xin lỗi'], ['旅游', 'lǚyóu', 'Du lịch'],
      ['介绍', 'jièshào', 'Giới thiệu'], ['帮忙', 'bāngmáng', 'Giúp đỡ'],
    ], [
      ['帮忙', 'Chàng trai xách đồ giúp cụ ông chống gậy'], ['不好意思', 'Cô gái ngượng ngùng cúi đầu xin lỗi'],
      ['旅游', 'Gia đình chụp ảnh kỷ niệm ở Bắc Kinh'], ['介绍', 'Một bạn nam giới thiệu hai bạn nữ với nhau'],
    ]),
    { title: 'Kể về chuyến đi gần nhất của bạn', questions: [
      ['你是什么时候去的？', 'Nǐ shì shénme shíhou qù de?', 'Bạn đi khi nào?'],
      ['你是和谁去的？', 'Nǐ shì hé shéi qù de?', 'Bạn đi cùng ai?'],
      ['你是怎么去的？', 'Nǐ shì zěnme qù de?', 'Bạn đi bằng cách nào?'],
    ] },
  ],
  2: [
    pictures(2, 5, [
      ['票', 'piào', 'Vé'], ['教室', 'jiàoshì', 'Phòng học'],
      ['打车', 'dǎchē', 'Bắt taxi'], ['公交车', 'gōngjiāochē', 'Xe buýt'],
    ], [
      ['公交车', 'Xe buýt màu vàng tại trạm'], ['打车', 'Cô gái giơ tay đón taxi'],
      ['教室', 'Căn phòng có bảng và nhiều dãy bàn học'], ['票', 'Hai bàn tay trao nhau tấm vé'],
    ]),
    { title: 'Bạn thích phương án nào hơn?', questions: [
      ['去旅游的时候，坐火车还是坐飞机？', 'Qù lǚyóu de shíhou, zuò huǒchē háishi zuò fēijī?', 'Đi du lịch, bạn chọn tàu hỏa hay máy bay?'],
      ['很晚下班，回家做饭还是去饭店吃饭？', 'Hěn wǎn xiàbān, huí jiā zuò fàn háishi qù fàndiàn chī fàn?', 'Tan làm muộn, bạn về nấu cơm hay ăn ở quán?'],
      ['星期六晚上，在家休息还是去看电影？', 'Xīngqīliù wǎnshang, zài jiā xiūxi háishi qù kàn diànyǐng?', 'Tối thứ Bảy, bạn nghỉ ở nhà hay đi xem phim?'],
    ] },
  ],
  3: [
    pictures(2, 9, [
      ['洗', 'xǐ', 'Rửa, giặt'], ['累', 'lèi', 'Mệt'], ['拿', 'ná', 'Cầm, lấy'], ['不错', 'búcuò', 'Khá tốt'],
    ], [
      ['不错', 'Người đàn ông giơ ngón cái khen ngợi'], ['洗', 'Người đang chà rửa ô tô'],
      ['累', 'Cô gái mệt mỏi trước máy tính'], ['拿', 'Bàn tay cầm cốc'],
    ]),
    { title: 'Thêm một danh từ phù hợp sau mỗi động từ', questions: [
      ['送', 'sòng', 'Tặng, đưa'], ['拿', 'ná', 'Cầm, lấy'], ['做', 'zuò', 'Làm'],
      ['吃', 'chī', 'Ăn'], ['洗', 'xǐ', 'Rửa, giặt'], ['看', 'kàn', 'Xem, đọc'],
    ] },
  ],
  4: [
    pictures(2, 13, [
      ['裤子', 'kùzi', 'Quần dài'], ['书包', 'shūbāo', 'Cặp sách'],
      ['过去', 'guòqu', 'Đi sang phía bên kia'], ['颜色', 'yánsè', 'Màu sắc'],
    ], [
      ['裤子', 'Quần bò xanh treo trên móc'], ['过去', 'Hai mẹ con đi sang bên kia đường'],
      ['颜色', 'Nhiều hộp màu khác nhau'], ['书包', 'Ba lô đi học màu xanh'],
    ]),
    { title: 'Dùng 过 để kể những trải nghiệm bạn đã có', questions: [
      ['吃过什么？包子、饺子、面条儿', 'Chīguo shénme? Bāozi, jiǎozi, miàntiáor', 'Bạn từng ăn món nào trong số bánh bao, sủi cảo và mì?'],
      ['喝过什么？绿茶、红茶、花茶', 'Hēguo shénme? Lǜchá, hóngchá, huāchá', 'Bạn từng uống trà xanh, hồng trà hay trà hoa?'],
      ['去过哪儿？中国、法国、泰国', 'Qùguo nǎr? Zhōngguó, Fǎguó, Tàiguó', 'Bạn từng đến Trung Quốc, Pháp hay Thái Lan?'],
    ] },
  ],
  5: [
    pictures(2, 17, [
      ['爷爷', 'yéye', 'Ông nội'], ['奶奶', 'nǎinai', 'Bà nội'], ['礼物', 'lǐwù', 'Quà tặng'], ['酒店', 'jiǔdiàn', 'Khách sạn'],
    ], [
      ['礼物', 'Hộp quà buộc nơ đỏ'], ['奶奶', 'Chân dung bà tóc bạc'],
      ['酒店', 'Phòng khách sạn có đèn đầu giường'], ['爷爷', 'Chân dung ông đang cười'],
    ]),
    pictures(2, 21, [
      ['过来', 'guòlai', 'Lại đây'], ['过去', 'guòqu', 'Đi sang bên kia'],
      ['进来', 'jìnlai', 'Đi vào đây'], ['进去', 'jìnqu', 'Đi vào trong'],
      ['下来', 'xiàlai', 'Xuống đây'], ['下去', 'xiàqu', 'Đi xuống dưới'],
    ], [
      ['进来', 'Nhìn từ trong phòng, một người bước vào về phía bạn'], ['过来', 'Cô gái tiến lại phía bạn trên đường'],
      ['进去', 'Hai người quay lưng đi vào nhà'], ['下来', 'Người đi xuống cầu thang về phía bạn'],
      ['过去', 'Hai người đi qua đường ra xa bạn'], ['下去', 'Nhìn từ trên cao, người đi xuống cầu thang ra xa bạn'],
    ]),
  ],
  6: [
    pictures(2, 27, [
      ['鱼', 'yú', 'Cá'], ['画笔', 'huàbǐ', 'Bút vẽ'], ['床', 'chuáng', 'Giường'], ['快乐', 'kuàilè', 'Vui vẻ'],
    ], [
      ['快乐', 'Ba người bạn cười vui vẻ'], ['画笔', 'Hộp đựng cọ và bút màu'],
      ['鱼', 'Cá bơi dưới nước'], ['床', 'Giường có chăn và gối'],
    ]),
    pictures(2, 31, [
      ['画画', 'huà huà', 'Vẽ tranh'], ['过生日', 'guò shēngrì', 'Mừng sinh nhật'],
      ['很舒服', 'hěn shūfu', 'Rất thoải mái'], ['打开礼物', 'dǎkāi lǐwù', 'Mở quà'],
    ], [
      ['打开礼物', 'Cô gái mở hộp quà'], ['画画', 'Bé gái vẽ cầu vồng'],
      ['过生日', 'Mọi người quây quần bên bánh sinh nhật'], ['很舒服', 'Người ngả lưng thư giãn trên ghế'],
    ]),
  ],
  7: [
    pictures(2, 35, [
      ['跑步', 'pǎobù', 'Chạy bộ'], ['篮球', 'lánqiú', 'Bóng rổ'], ['游泳', 'yóuyǒng', 'Bơi lội'], ['足球', 'zúqiú', 'Bóng đá'],
    ], [
      ['篮球', 'Quả bóng màu cam trên sân bóng rổ'], ['跑步', 'Chàng trai chạy trong công viên'],
      ['游泳', 'Vận động viên đang bơi'], ['足球', 'Quả bóng đen trắng trên sân cỏ'],
    ]),
    { title: 'Bạn làm gì ngay sau các hoạt động này? Hãy dùng 一……就……', questions: [
      ['吃完早饭', 'Chī wán zǎofàn', 'Ăn sáng xong'], ['下课', 'Xiàkè', 'Tan học'], ['回家', 'Huí jiā', 'Về nhà'],
    ] },
  ],
  8: [
    {
      title: 'Chọn từ phù hợp với từng tranh',
      words: [
        ['左边', 'zuǒbian', 'Bên trái'], ['右边', 'yòubian', 'Bên phải'], ['妻子', 'qīzi', 'Vợ'], ['丈夫', 'zhàngfu', 'Chồng'],
      ],
      items: [
        { answer: '丈夫', picture: warmupPicture(2, 39, 'Người chồng mặc áo xanh') },
        { answer: '右边', picture: 'right' }, { answer: '左边', picture: 'left' },
        { answer: '妻子', picture: warmupPicture(2, 40, 'Người vợ mặc áo cam') },
      ],
    },
    {
      title: 'Chọn từ trái nghĩa',
      words: [
        ['晚', 'wǎn', 'Muộn'], ['少', 'shǎo', 'Ít'], ['便宜', 'piányi', 'Rẻ'], ['冷', 'lěng', 'Lạnh'], ['小', 'xiǎo', 'Nhỏ'],
      ],
      items: [
        { prompt: ['贵', 'guì', 'Đắt'], answer: '便宜' }, { prompt: ['大', 'dà', 'Lớn'], answer: '小' },
        { prompt: ['热', 'rè', 'Nóng'], answer: '冷' }, { prompt: ['多', 'duō', 'Nhiều'], answer: '少' },
        { prompt: ['早', 'zǎo', 'Sớm'], answer: '晚' },
      ],
    },
  ],
  9: [
    pictures(2, 41, [
      ['个子', 'gèzi', 'Vóc dáng, chiều cao'], ['走路', 'zǒulù', 'Đi bộ'], ['咖啡', 'kāfēi', 'Cà phê'], ['门口', 'ménkǒu', 'Cửa ra vào'],
    ], [
      ['咖啡', 'Tách cà phê có hình trái tim'], ['门口', 'Lối vào cửa hàng'],
      ['个子', 'Bố đo chiều cao cho con'], ['走路', 'Người đi bộ trên phố'],
    ]),
    { title: 'So sánh từng cặp theo thực tế của bạn', questions: [
      ['今天和昨天，哪天更热？', 'Jīntiān hé zuótiān, nǎ tiān gèng rè?', 'Hôm nay và hôm qua, ngày nào nóng hơn? Ghi nhiệt độ từng ngày.'],
      ['咖啡和奶茶多少钱一杯？', 'Kāfēi hé nǎichá duōshao qián yì bēi?', 'Một ly cà phê và một ly trà sữa có giá bao nhiêu?'],
      ['包子和饺子，哪个好吃？', 'Bāozi hé jiǎozi, nǎge hǎochī?', 'Bánh bao và sủi cảo, món nào ngon hơn?'],
      ['看电视和看电影，哪个更有意思？', 'Kàn diànshì hé kàn diànyǐng, nǎge gèng yǒu yìsi?', 'Xem tivi và xem phim, hoạt động nào thú vị hơn?'],
    ] },
  ],
  10: [
    pictures(2, 45, [
      ['门', 'mén', 'Cửa'], ['题', 'tí', 'Đề bài'], ['笑', 'xiào', 'Cười'],
      ['错', 'cuò', 'Sai'], ['考试', 'kǎoshì', 'Thi'], ['本子', 'běnzi', 'Vở'],
    ], [
      ['考试', 'Học sinh ngồi làm bài thi'], ['错', 'Dấu gạch chéo màu đỏ'], ['题', 'Các phép tính cần giải'],
      ['本子', 'Những cuốn vở trên bàn'], ['门', 'Cánh cửa màu trắng'], ['笑', 'Hai người cười khi xem điện thoại'],
    ]),
    { title: 'Hỏi và trả lời về lựa chọn của bạn', questions: [
      ['爷爷买了奶茶、咖啡和牛奶，你想喝什么？', 'Yéye mǎi le nǎichá, kāfēi hé niúnǎi, nǐ xiǎng hē shénme?', 'Ông mua trà sữa, cà phê và sữa. Bạn muốn uống gì?'],
      ['商场有白色的裤子，也有黑色的裤子，你买哪条？', 'Shāngchǎng yǒu báisè de kùzi, yě yǒu hēisè de kùzi, nǐ mǎi nǎ tiáo?', 'Cửa hàng có quần trắng và quần đen. Bạn mua chiếc nào?'],
      ['明天星期六，你想在家看电视还是去看电影？', 'Míngtiān xīngqīliù, nǐ xiǎng zài jiā kàn diànshì háishi qù kàn diànyǐng?', 'Mai là thứ Bảy. Bạn muốn ở nhà xem tivi hay đi xem phim?'],
    ] },
  ],
  11: [
    pictures(2, 51, [
      ['疼', 'téng', 'Đau'], ['药', 'yào', 'Thuốc'], ['药店', 'yàodiàn', 'Hiệu thuốc'], ['路上', 'lùshang', 'Trên đường'],
    ], [
      ['药店', 'Dược sĩ ở quầy thuốc'], ['路上', 'Ô tô đang chạy trên đường'],
      ['药', 'Các vỉ thuốc'], ['疼', 'Cô gái ôm má nhăn mặt'],
    ]),
    { title: 'Dùng động từ hoặc cụm động từ để tả tranh',
      pictures: [
        warmupPicture(2, 55, 'Tuyết rơi bên đèn đường'), warmupPicture(2, 56, 'Cậu bé lấy tay che tai'),
        warmupPicture(2, 57, 'Bàn tay xoay nắm cửa'), warmupPicture(2, 58, 'Tay cầm một chai nước'),
      ],
      questions: [
        ['天气怎么样？', 'Tiānqì zěnmeyàng?', 'Thời tiết thế nào?'], ['他在做什么？', 'Tā zài zuò shénme?', 'Cậu bé đang làm gì?'],
        ['门怎么了？', 'Mén zěnme le?', 'Chuyện gì đang xảy ra với cánh cửa?'], ['手里拿着什么？', 'Shǒu lǐ názhe shénme?', 'Trong tay đang cầm gì?'],
      ],
    },
  ],
  12: [
    pictures(2, 59, [
      ['晴', 'qíng', 'Trời nắng'], ['楼', 'lóu', 'Tòa nhà'], ['地铁', 'dìtiě', 'Tàu điện ngầm'], ['阴', 'yīn', 'Trời âm u'],
    ], [
      ['地铁', 'Tàu đỗ ở ga ngầm'], ['晴', 'Mặt trời sáng trên nền trời xanh'],
      ['阴', 'Mây đen phủ kín bầu trời'], ['楼', 'Những tòa nhà nhiều tầng'],
    ]),
    { title: 'Khảo sát theo nhóm bốn người', columns: ['Tôi', 'Bạn A', 'Bạn B', 'Bạn C'], questions: [
      ['几点起床？', 'Jǐ diǎn qǐchuáng?', 'Mấy giờ thức dậy?'], ['几点睡觉？', 'Jǐ diǎn shuìjiào?', 'Mấy giờ đi ngủ?'],
      ['跑步快不快？', 'Pǎobù kuài bu kuài?', 'Chạy có nhanh không?'],
    ] },
  ],
  13: [
    pictures(2, 63, [
      ['教', 'jiāo', 'Dạy'], ['花', 'huā', 'Hoa'], ['新年', 'xīnnián', 'Năm mới'],
      ['希望', 'xīwàng', 'Hy vọng'], ['告诉', 'gàosu', 'Nói cho biết'], ['洗手间', 'xǐshǒujiān', 'Nhà vệ sinh'],
    ], [
      ['告诉', 'Một bạn đang nói nhỏ với bạn bên cạnh'], ['希望', 'Cô gái chắp tay ước nguyện'], ['花', 'Những bông hoa màu cam'],
      ['洗手间', 'Lối vào khu vệ sinh'], ['新年', 'Gia đình đón năm mới'], ['教', 'Cô giáo hướng dẫn em nhỏ đọc sách'],
    ]),
    { title: 'Giải thích sự khác nhau trong mỗi cặp từ', questions: [
      ['上楼 / 楼上', 'shàng lóu / lóushàng', 'Đi lên lầu / trên lầu'],
      ['下楼 / 楼下', 'xià lóu / lóuxià', 'Đi xuống lầu / dưới lầu'],
      ['上网 / 网上', 'shàng wǎng / wǎngshàng', 'Lên mạng / trên mạng'],
    ] },
  ],
  14: [
    pictures(2, 69, [
      ['包', 'bāo', 'Túi'], ['女孩儿', 'nǚháir', 'Bé gái'], ['跳舞', 'tiàowǔ', 'Nhảy múa'], ['眼睛', 'yǎnjing', 'Mắt'],
    ], [
      ['跳舞', 'Vũ công múa trên sân khấu'], ['眼睛', 'Cận cảnh mắt người'], ['女孩儿', 'Bé gái đeo ba lô'], ['包', 'Túi xách màu đen'],
    ]),
    { title: 'Nhìn tranh và nói xem ở mỗi nơi có gì',
      pictures: [
        warmupPicture(2, 73, 'Hai người ngồi trong ô tô'), warmupPicture(2, 74, 'Chàng trai cầm máy tính'),
        warmupPicture(2, 75, 'Người viết trong vở ô vuông'), warmupPicture(2, 76, 'Một người đứng bên ngoài cửa'),
      ],
      questions: [
        ['车里', 'chē lǐ', 'Trong xe'], ['手里', 'shǒu lǐ', 'Trong tay'],
        ['本子上', 'běnzi shang', 'Trên trang vở'], ['门外', 'mén wài', 'Ngoài cửa'],
      ],
    },
  ],
  15: [
    pictures(2, 77, [
      ['路', 'lù', 'Đường'], ['鸟', 'niǎo', 'Chim'], ['机场', 'jīchǎng', 'Sân bay'], ['出门', 'chū mén', 'Ra khỏi nhà'],
    ], [
      ['鸟', 'Hai con chim trên cành'], ['路', 'Con đường chạy giữa cánh đồng'], ['出门', 'Hai mẹ con bước ra khỏi nhà'], ['机场', 'Phòng chờ nhìn ra máy bay'],
    ]),
    { title: 'Nói về tần suất hoạt động của bạn, dùng 次', questions: [
      ['你一个星期运动几次？', 'Nǐ yí ge xīngqī yùndòng jǐ cì?', 'Bạn tập thể thao mấy lần mỗi tuần?'],
      ['你一个月看几次电影？', 'Nǐ yí ge yuè kàn jǐ cì diànyǐng?', 'Bạn xem phim mấy lần mỗi tháng?'],
      ['你一年去旅游几次？', 'Nǐ yì nián qù lǚyóu jǐ cì?', 'Bạn đi du lịch mấy lần mỗi năm?'],
    ] },
  ],
};

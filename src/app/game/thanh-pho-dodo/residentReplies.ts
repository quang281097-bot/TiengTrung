import { word } from '../life/model';
import { townVisitors, type Resident } from './residents';

// Each resident opens with lines[0]. The two player choices lead to lines[1] and lines[2].
const choices: Record<string, [string, string]> = {
  389: ['奶奶，您买了什么？|Bà ơi, bà mua gì thế ạ?', '我好想吃您做的菜！|Cháu thèm món bà nấu quá!'],
  633: ['今天什么水果便宜？|Hôm nay trái cây nào rẻ vậy?', '糟了，我忘带袋子了。|Ôi, mình quên mang túi rồi.'],
  1155: ['我想喝茶，你呢？|Em muốn uống trà, còn chị?', '我给你泡茶，放多少糖？|Em pha trà cho chị nhé, cho bao nhiêu đường ạ?'],
  182: ['你想问司机什么？|Bạn muốn hỏi tài xế điều gì?', '你在哪一站下车？|Bạn xuống ở trạm nào?'],
  797: ['请问，车站在哪儿？|Bác cho cháu hỏi bến xe ở đâu ạ?', '我得过马路去。|Cháu phải băng qua đường để sang đó.'],
  1388: ['我要一杯咖啡。|Cho mình một ly cà phê.', '一杯美式，不加奶。|Một ly Americano không sữa nhé.'],
  606: ['你每天跑多远？|Mỗi ngày bạn chạy bao xa?', '好啊，我也想跑步！|Được đấy, mình cũng muốn chạy bộ!'],
  1180: ['我想吃辣的。|Cháu muốn ăn món cay.', '今天有什么面？|Hôm nay có mì gì ạ?'],
  1906: ['您推荐哪种面包？|Bác gợi ý cho cháu loại bánh mì nào ạ?', '今天能买到生日蛋糕吗？|Hôm nay cháu mua bánh sinh nhật được không ạ?'],
  2180: ['我想买一本汉语词典。|Mình muốn mua một cuốn từ điển tiếng Trung.', '有什么好看的小说吗？|Có tiểu thuyết nào hay không?'],
  2703: ['我想买这束花。|Mình muốn mua bó hoa này.', '向日葵应该放在哪儿？|Nên đặt hoa hướng dương ở đâu?'],
  1917: ['我想试试这件衣服。|Cháu muốn thử bộ này ạ.', '这条裙子怎么样？|Dì thấy chiếc váy này thế nào?'],
  2431: ['你坐第几排？|Bạn ngồi hàng thứ mấy?', '我买了爆米花。|Mình mua bỏng ngô rồi.'],
  2709: ['我能帮你什么忙？|Mình giúp gì được bạn?', '你刚买的耳机怎么样？|Tai nghe bạn mới mua thế nào?'],
  379: ['你最喜欢什么课？|Cậu thích môn nào nhất?', '放学后一起玩吧！|Tan học mình chơi cùng nhé!'],
  625: ['我想借这本书。|Cháu muốn mượn cuốn này ạ.', '我什么时候还书？|Khi nào cháu trả sách ạ?'],
  1367: ['有啊，还需要什么？|Có chứ, cậu còn cần gì nữa?', '有，你看我的新本子！|Có, nhìn vở mới của tớ này!'],
  171: ['寄信要注意什么？|Gửi thư cần chú ý điều gì ạ?', '我的包裹什么时候到？|Khi nào bưu kiện của cháu đến ạ?'],
  903: ['还早呢，我们进去吧。|Còn sớm mà, mình vào nhé.', '去银行要带什么？|Đi ngân hàng cần mang theo gì?'],
  657: ['你快看那条红鱼！|Mau nhìn con cá đỏ kia kìa!', '水里还有什么？|Dưới nước còn có gì nữa?'],
  1677: ['还有肉包子吗？|Còn bánh bao thịt không ạ?', '您觉得买什么好？|Bác thấy nên mua loại nào ạ?'],
  2419: ['我想订个房间。|Tôi muốn đặt phòng.', '还有空房吗？|Còn phòng trống không ạ?'],
  2933: ['这是什么茶？|Đây là trà gì vậy?', '我也想买点茶。|Mình cũng muốn mua ít trà.'],
  1898: ['扇子上画的是什么？|Trên quạt vẽ gì vậy?', '这把扇子我要了。|Mình lấy chiếc quạt này nhé.'],
  2165: ['我们从哪儿进去？|Mình vào từ đâu ạ?', '里面可以拍照吗？|Bên trong được chụp ảnh không ạ?'],
  2771: ['你想吃什么味的？|Em muốn ăn vị gì?', '我们买几串？|Mình mua mấy xiên nhỉ?'],
  159: ['我在哪儿签名？|Mình ký ở đâu?', '我不在家，放门口吧。|Mình vắng nhà, để ở cửa nhé.'],
  919: ['可以，你想让我怎么站？|Được, bạn muốn mình đứng thế nào?', '拍好了，帮我也拍一张吧！|Chụp xong rồi, chụp giúp mình một tấm nhé!'],
  155: ['今天怎么这么忙？|Sao hôm nay dì bận thế ạ?', '这些树叶放哪儿？|Cháu bỏ lá cây vào đâu ạ?'],
  2940: ['今天有什么口味？|Hôm nay có vị gì vậy?', '两个球，我先拍张照！|Hai viên nhé, để mình chụp ảnh trước!'],
  1681: ['您帮我看看后轮吧。|Bác xem giúp cháu bánh sau nhé.', '轮胎没气了。|Lốp xe hết hơi rồi ạ.'],
  2426: ['它最喜欢吃什么？|Nó thích ăn gì nhất?', '好可爱，我家也有一只！|Đáng yêu quá, nhà mình cũng có một bé!'],
  1684: ['您选了什么颜色？|Bà chọn màu gì ạ?', '今天逛得怎么样？|Hôm nay bà đi mua sắm thấy thế nào?'],
  1169: ['我应该去哪儿看病？|Tôi nên đến đâu để khám ạ?', '今天看病的人多吗？|Hôm nay có đông người đến khám không ạ?'],
  376: ['能弹一首给我听吗？|Bạn đàn cho mình nghe một bài được không?', '什么时候有音乐会？|Khi nào có buổi hòa nhạc vậy?'],
  1165: ['球场在哪儿？|Sân bóng ở đâu?', '今天的比赛怎么样？|Trận đấu hôm nay thế nào?'],
  898: ['老师，我也想试试。|Cô ơi, em cũng muốn thử.', '绿色怎么调？|Pha màu xanh lá thế nào ạ?'],
  1389: ['会啊，你的球拍重吗？|Biết chứ, vợt của bạn nặng không?', '会，我们几点见？|Biết, mấy giờ mình gặp nhau?'],
  882: ['这座桥有什么特别的？|Cây cầu này có gì đặc biệt ạ?', '我走累了。|Cháu đi mỏi chân rồi ạ.'],
  2938: ['我能拿起来看看吗？|Cháu cầm lên xem được không ạ?', '我也想做一个！|Cháu cũng muốn làm một cái!'],
  1914: ['你想问老板什么？|Chị muốn hỏi chủ quầy điều gì?', '我不会挑西瓜。|Em không biết chọn dưa hấu.'],
  2421: ['几点开始？|Mấy giờ bắt đầu?', '我也想去听！|Mình cũng muốn đi nghe!'],
  1689: ['您能帮我写个名字吗？|Ông viết giúp cháu một cái tên được không ạ?', '我现在能拿走吗？|Giờ cháu mang đi được chưa ạ?'],
};

export function residentReplies(person: Resident) {
  const key = townVisitors.get(person.key)?.resident ?? person.key;
  return choices[key].map((line, i) => ({ player: word(line), reply: person.lines[i + 1] }));
}

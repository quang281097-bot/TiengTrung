import { word } from '../life/model';

function card(prompt: string, task: string, response: string, alternatives: string[], tip: string) {
  const [sentence, meaning] = response.split('|');
  const parts = sentence.split('/');
  const reply = word(parts.join('') + '|' + meaning);
  return { prompt: word(prompt), task, parts, reply, choices: [reply, ...alternatives.map(word)], tip };
}

// One pair per story chapter. In speaking mode the slashes are word boundaries.
export const practiceCards = [
  [
    card('菜放在哪儿？|Rau để ở đâu?', 'Trả lời bà Lâm.',
      '放/在/冰箱/里|Để trong tủ lạnh.', ['放在书架上|Để trên giá sách.', '放在床上|Để trên giường.'], '冰箱 là tủ lạnh. 里 chỉ bên trong.'),
    card('书放在哪儿？|Sách để ở đâu?', 'Chọn chỗ cất sách.',
      '放/在/书架/上|Để trên giá sách.', ['放在冰箱里|Để trong tủ lạnh.', '放在锅里|Để trong nồi.'], '书架 là giá sách. 上 chỉ bên trên.'),
  ],
  [
    card('我要两杯茶。|Cho tôi hai ly trà.', 'Xác nhận cả món và số ly.',
      '两/杯/茶|Hai ly trà', ['三杯茶|Ba ly trà', '两杯橙汁|Hai ly nước cam'], '两 là hai. 杯 dùng để đếm ly.'),
    card('我要三杯橙汁。|Cho tôi ba ly nước cam.', 'Xác nhận cả món và số ly.',
      '三/杯/橙汁|Ba ly nước cam', ['两杯橙汁|Hai ly nước cam', '三杯茶|Ba ly trà'], '三 là ba. 橙汁 là nước cam.'),
  ],
  [
    card('请买苹果。|Hãy mua táo.', 'Nói “hai quả táo” với người bán.',
      '两/个/苹果|Hai quả táo', ['两根苹果|Sai lượng từ', '三个苹果|Ba quả táo'], 'Dùng 个 với 苹果. Hai trước lượng từ đọc là 两.'),
    card('请买香蕉。|Hãy mua chuối.', 'Nói “ba quả chuối” với người bán.',
      '三/根/香蕉|Ba quả chuối', ['三杯香蕉|Sai lượng từ', '两根香蕉|Hai quả chuối'], 'Dùng 根 khi đếm từng quả chuối.'),
  ],
  [
    card('请把花送给小美。|Hãy tặng hoa cho Tiểu Mỹ.', 'Xác nhận người nhận hoa.',
      '送/给/小美|Tặng Tiểu Mỹ', ['送给林奶奶|Tặng bà Lâm', '送给小兰|Tặng Tiểu Lan'], 'Sau 送给 là tên người nhận.'),
    card('这束花是给林奶奶的。|Bó hoa này dành cho bà Lâm.', 'Giao hoa cho ai?',
      '送/给/林奶奶|Tặng bà Lâm', ['送给小美|Tặng Tiểu Mỹ', '送给小兰|Tặng Tiểu Lan'], '奶奶 nghĩa là bà.'),
  ],
  [
    card('我们三点在饮品店见。|Ba giờ mình gặp ở quán nước.', 'Xác nhận giờ và địa điểm.',
      '三点/在/饮品店/见|Ba giờ ở quán nước', ['四点在饮品店见|Bốn giờ ở quán nước', '三点在银行见|Ba giờ ở ngân hàng'], 'Giờ đứng trước 在 và địa điểm.'),
    card('三点不行，四点在图书馆见吧。|Ba giờ không được, hẹn bốn giờ ở thư viện nhé.', 'Sửa tin nhắn theo lịch mới.',
      '四点/在/图书馆/见|Bốn giờ ở thư viện', ['三点在图书馆见|Ba giờ ở thư viện', '四点在饮品店见|Bốn giờ ở quán nước'], '不行 báo giờ cũ không phù hợp.'),
  ],
  [
    card('奶茶，五分糖，少冰。|Trà sữa, 50% đường, ít đá.', 'Phiếu ghi 五分糖、去冰. Chốt lại phiếu.',
      '五分/糖/少冰|50% đường, ít đá', ['五分糖去冰|50% đường, không đá', '全糖少冰|100% đường, ít đá'], '少冰 là ít đá. 去冰 là bỏ hết đá.'),
    card('请给我五分糖，去冰。|Cho tôi 50% đường, không đá.', 'Phiếu ghi 五分糖、去冰. Giữ hoặc sửa phiếu.',
      '五分/糖/去冰|50% đường, không đá', ['五分糖少冰|50% đường, ít đá', '全糖去冰|100% đường, không đá'], 'Phiếu này đã đúng cả đường và đá.'),
  ],
  [
    card('我想存五百元。|Tôi muốn gửi 500 tệ.', 'Xác nhận giao dịch mô phỏng.',
      '存/五百/元|Gửi 500 tệ', ['取五百元|Rút 500 tệ', '存五十元|Gửi 50 tệ'], '存 là gửi, 百 là trăm.'),
    card('我要取五十元。|Tôi muốn rút 50 tệ.', 'Xác nhận giao dịch mô phỏng.',
      '取/五十/元|Rút 50 tệ', ['存五十元|Gửi 50 tệ', '取五百元|Rút 500 tệ'], '取 là rút, 十 là chục.'),
  ],
  [
    card('这杯咖啡太甜了。|Ly cà phê này ngọt quá.', 'Xin lỗi rồi đề nghị đổi đồ uống.',
      '对不起/我给您/重做/一杯/少糖的|Xin lỗi, tôi sẽ pha lại một ly ít đường.', ['请再加糖|Hãy thêm đường.', '我给您加冰|Tôi sẽ thêm đá.'], '甜 là ngọt. Dùng 少糖 để giảm đường.'),
    card('这杯茶太凉了。|Ly trà này lạnh quá.', 'Xin lỗi rồi đổi trà cho khách.',
      '对不起/我给您/换/一杯/热的|Xin lỗi, tôi đổi một ly nóng cho anh chị.', ['我给您加冰|Tôi sẽ thêm đá.', '请再加糖|Hãy thêm đường.'], '凉 là lạnh, 热 là nóng.'),
  ],
  [
    card('月租一千元，设备三千元。|Thuê 1.000 tệ mỗi tháng, thiết bị 3.000 tệ.', 'Xác nhận tiền thuê một tháng.',
      '月租/一千/元|Thuê 1.000 tệ', ['月租三千元|Thuê 3.000 tệ', '月租四千元|Thuê 4.000 tệ'], '月租 là tiền thuê tháng. 设备 là thiết bị.'),
    card('设备两千元，每月租金八百元。|Thiết bị 2.000 tệ, tiền thuê tháng 800 tệ.', 'Xác nhận tiền thuê một tháng.',
      '月租/八百/元|Thuê 800 tệ', ['月租两千元|Thuê 2.000 tệ', '月租八千元|Thuê 8.000 tệ'], '租金 chỉ tiền thuê. 八百 là tám trăm.'),
  ],
  [
    card('收入九十元，工资二十元，材料费三十元。|Thu 90 tệ, lương 20 tệ, nguyên liệu 30 tệ.', 'Tính lãi trong hóa đơn thử.',
      '赚了/四十/元|Lãi 40 tệ', ['赚了六十元|Lãi 60 tệ', '赚了七十元|Lãi 70 tệ'], 'Lãi bằng doanh thu trừ lương và nguyên liệu. 90 − 20 − 30 = 40.'),
    card('收入一百元，工资三十元，材料费二十元。|Thu 100 tệ, lương 30 tệ, nguyên liệu 20 tệ.', 'Báo lãi trong ngày.',
      '赚了/五十/元|Lãi 50 tệ', ['赚了七十元|Lãi 70 tệ', '赚了八十元|Lãi 80 tệ'], 'Trừ cả hai khoản chi. 100 − 30 − 20 = 50.'),
  ],
];

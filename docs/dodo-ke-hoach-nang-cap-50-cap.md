# Thành phố DoDo · Kế hoạch nâng cấp lên 50 cấp

**Trạng thái** · Đề xuất triển khai cho [game trên web](../src/app/game/thanh-pho-dodo/page.tsx). Các mốc cấp, giá và thời lượng dưới đây là thông số để chơi thử. Tài liệu này chưa thay đổi luật của bản đang chạy.

## 1. Bản đầu tiên nên làm gì?

Ưu tiên **Mướp, phòng khám thú y và tiệm tóc**. Người chơi có thể thử ngay trong một ngày game. Chạy thử với cả người mới và người đã mở quán trước khi thay đổi cấp độ.

| Hạng mục | Hiện có | Nâng cấp |
|---|---|---|
| Thú cưng | Nhận Mướp sau “Mèo con mất tích”, đi theo nhân vật, cho ăn, thay cát, mua thức ăn | Sức khỏe, chơi cùng, khám thú y, lịch chăm sóc |
| Ngoại hình | Tiệm quần áo ở Phố Đông, áo xanh ngọc, nhân vật di chuyển trong nhà và ngoài phố | Tiệm tóc, thử kiểu và màu, tủ trang phục, đồng bộ ngoại hình |
| Sinh hoạt | Độ no, thể lực, tâm trạng, bếp, tủ lạnh, siêu thị, quán ăn | Khát, vệ sinh, thời tiết, vật phẩm sử dụng được, ốm và mua thuốc |
| Nghề nghiệp | 10 cấp, chức vụ C1–C6, quỹ, thuê quán và bán hàng | 50 cấp, điều kiện theo cốt truyện, mở quán ở cấp 35, quản lý chuỗi |
| Học tiếng Trung | Sách đỏ, lời thoại, nghe lại, tình huống và ôn lỗi | Giao tiếp khi mua hàng, đi khám, làm tóc, tuyển người và thương lượng |

**Nguyên tắc xuyên suốt** · Chỉ trừ tiền sau khi xác nhận thành công. Cho nghe lại và sửa câu sai miễn phí. Không làm giảm chỉ số khi người chơi đóng game. Nhiệm vụ phụ cho XP và tiền nhưng không thay thế nhiệm vụ chính.

## 2. Danh sách việc cho bản đầu tiên

### A. Mướp và bác sĩ thú y

- [ ] Giữ điều kiện nhận nuôi hiện tại. Từ **Điện thoại → Nhà**, hiển thị nhiệm vụ cần làm hoặc nút nhận Mướp. Cấp ba phần thức ăn đúng một lần. Tách nút “Đi cùng / Ở nhà” khỏi trạng thái đã nhận nuôi.
- [ ] Hiện sức khỏe, số phần ăn, lần khám gần nhất và các việc hôm nay. Cho ăn dùng một phần. Thay cát và chơi cùng thực hiện tối đa một lần mỗi ngày. Chơi cùng tăng tình cảm.
- [ ] Giữ gói năm phần giá ¥10 tại siêu thị và tiệm thú cưng. Hiện số tiền còn có thể chi sau dự phòng. Khi hết thức ăn, cho ghim địa điểm mua. Có nhiệm vụ nhỏ đổi một phần ăn khi hết tiền.
- [ ] Khởi tạo sức khỏe 100 cho mèo mới và mèo trong bản lưu cũ. Lúc chuyển ngày, bỏ bữa trừ 12, không thay cát trừ 8, làm đủ hai việc cộng 5. Giới hạn 0–100. Không tính ngày mới nhận nuôi là ngày bỏ chăm sóc.
- [ ] Tại **Phố Đông → Tiệm thú cưng**, tách “Mua thức ăn”, “Khám thú y” và “Luyện nghe”. Dưới 40 điểm, điện thoại gợi ý đi khám và có nút chỉ đường. Khám một lần mỗi ngày, phí đề xuất ¥15, hồi sức khỏe lên 100 và lưu kết quả. Không mất thú cưng khi sức khỏe về 0.
- [ ] Câu luyện tập gồm “我想买一袋猫粮。” (Tôi muốn mua một túi thức ăn cho mèo) và “我的猫不吃东西。” (Mèo của tôi không chịu ăn). Cho phép nghe lại trước khi chọn câu trả lời.

**Nghiệm thu** · Nhận Mướp → cho ăn → qua ngày → mua thêm → chơi cùng → khám → tải lại. Kiểm tra số dư, kho, tình cảm, sức khỏe và ngày khám. Từ chối mua sai địa điểm, khám khi chưa có mèo và gửi lại cùng giao dịch. Cất Mướp ở nhà vẫn cho phép chăm sóc.

### B. Tiệm tóc và ngoại hình

- [ ] Tạo lối vào **Tiệm tóc · 理发店** tại tiệm quần áo Phố Đông. Có ghim chỉ đường từ điện thoại. Dùng chung địa điểm trước, chưa cần vẽ lại bản đồ.
- [ ] Cho thử miễn phí bốn kiểu gồm kiểu gốc, tóc ngắn, búi cao, hai búi. Thêm ba màu đen, nâu và hạt dẻ. Xem trước chính diện, nghiêng và sau lưng trên nhân vật đang mặc trang phục hiện tại.
- [ ] Hiện giá trước khi xác nhận. Mốc thử ¥20 cho kiểu mới, ¥10 cho màu mới. Mua một lần, đổi lại miễn phí trong tủ tại nhà. Hủy, thiếu tiền hoặc chọn lại kiểu đang dùng đều không trừ tiền.
- [ ] Tạo các lớp tóc khớp từng hướng và từng khung đi bộ. Đối chiếu sprite ngoài phố, trong nhà, siêu thị và các cảnh có nhân vật riêng. Tóc không che mắt, không đổi màu da hoặc áo. Có kiểu gốc dự phòng khi thiếu tài nguyên.
- [ ] Luyện “我想剪短一点。” (Tôi muốn cắt ngắn một chút) và “我想染成棕色。” (Tôi muốn nhuộm màu nâu). Hiện chữ Hán, Pinyin và nghĩa Việt theo cài đặt người học.

**Nghiệm thu** · Thử kiểu rồi hủy, mua kiểu mới, mặc áo xanh, đổi hướng đi, vào nhà, tải lại và đổi về kiểu ban đầu. Kiểm tra trên máy tính và màn hình rộng 390 px. Đảm bảo bài luyện nghe tại tiệm vẫn hoạt động.

## 3. Lộ trình phát hành

| Đợt | Phạm vi | Điều kiện kết thúc |
|---|---|---|
| 0 · Bảo vệ tiến độ | Tạo bản lưu thử ở đầu game, giữa ca, đang thuê quán, đã là chủ quán. Làm rõ “Nhận ca tại quán” ở cấp 2. | Khôi phục được mọi bản lưu, không đổi tiền và tài sản. |
| 1 · Thú cưng và tóc | Hoàn thành mục 2A và 2B. Ước tính 2–3 tuần cho một người phát triển nếu có sẵn đồ họa phù hợp. | Chơi hết hai luồng trên điện thoại và máy tính. |
| 2 · Balô và sinh hoạt | Mua, cất, dùng, tặng đồ. Kết nối siêu thị, hàng ăn, tủ lạnh, bếp, quần áo và phụ kiện. | Có thể sống và đi làm bảy ngày game, kể cả khi cạn tiền. |
| 3 · Sức khỏe và thời tiết | Nắng, mưa, lạnh, vệ sinh, nghỉ ngơi, hiệu thuốc, bệnh viện và xin nghỉ làm. | Nhân vật ốm vẫn có đường hồi phục và tiếp tục nhiệm vụ. |
| 4 · Cấp 1–20 | Tách cấp, nghề và chương truyện. Làm nhiệm vụ làm quen, xin việc, thử việc, phục vụ. | Chơi từ bản lưu trắng đến cấp 20, không tự mở quyền chủ quán. |
| 5 · Cấp 21–35 | Quản lý, tích vốn, thuê, trang trí, khai trương. | Không bán hàng riêng trước cấp 35. Người đã có quán tiếp tục kinh doanh. |
| 6 · Cấp 36–50 | Nhân viên, quảng cáo, lợi nhuận, chi nhánh, đối tác và thương hiệu. | Hoàn tất cấp 50, tiếp tục chơi tự do, doanh thu từng quán tách biệt. |

Đợt 4–6 nên mở thử trên hồ sơ riêng. Chỉ chuyển người chơi hiện tại sang luật mới khi đã có đủ nội dung cho tiến độ tương ứng. Giữ đường chơi 10 cấp trong thời gian chuyển đổi.

## 4. Nội dung 50 cấp

Mỗi mục trong cột nhiệm vụ ứng với một cấp theo thứ tự từ trái sang phải. Giữ lời hứa với bà Lâm ở cấp 1 và dành bàn cạnh cửa sổ cho bà khi khai trương ở cấp 35.

| Cấp | Năm nhiệm vụ chính | Mốc mở khóa |
|---|---|---|
| 1–5 | Chuyển nhà · Chào hàng xóm · Mua thực phẩm · Nấu bữa đầu · Hỏi đường | Sinh hoạt, cửa hàng thiết yếu, thú cưng và tiệm tóc |
| 6–10 | Đọc tin tuyển dụng · Viết hồ sơ · Phỏng vấn · Thử việc · Ký hợp đồng | Công việc có lương |
| 11–15 | Ghi đơn · Phục vụ đúng bàn · Pha chế · Trả tiền thừa · Nhận bảng lương | Nhân viên chính thức |
| 16–20 | Sửa đơn · Giải quyết phàn nàn · Giao hàng · Ca cao điểm · Thi tay nghề | Nhân viên xuất sắc |
| 21–25 | Hướng dẫn người mới · Xếp ca · Kiểm kho · Liên hệ nhà cung cấp · Thi trưởng nhóm | Điều phối nhân viên |
| 26–30 | Xử lý thiếu hàng · Báo cáo thu chi · Đàm phán giá · Thi quản lý · Hoàn thành ca quản lý | Quản lý C5 |
| 31–35 | Lập kế hoạch vốn · Thuê mặt bằng · Trang trí và thiết bị · Lập thực đơn và nhập hàng · Đón bà Lâm, bán đơn đầu | Chủ quán C6 |
| 36–40 | Tuyển nhân viên · Khuyến mãi · Phản hồi đánh giá · Cạnh tranh · Đạt lợi nhuận mục tiêu | Đủ điều kiện mở rộng |
| 41–45 | Khảo sát thị trường · Đăng ký thương hiệu · Chọn đối tác · Ký hợp đồng · Mở chi nhánh | Hai cửa hàng |
| 46–50 | Tuyển quản lý · Xử lý khủng hoảng · Dự hội chợ · Mở rộng chuỗi · Nhận danh hiệu thành phố | Chơi tự do sau cốt truyện |

**Cách lên cấp** · Hoàn thành chương hiện tại và đủ XP mới mở cấp tiếp theo. Mỗi năm cấp có một thử thách tiếng Trung được làm lại miễn phí. Màn hình tiến độ chỉ rõ điều kiện đang thiếu. XP dư được giữ. Không yêu cầu vật phẩm hoặc khu vực chỉ mở ở cấp sau.

**Độ khó tham khảo** · Cấp 1–8 học giao tiếp HSK 1, 9–16 HSK 2, 17–25 HSK 3, 26–35 HSK 4, 36–44 HSK 5, 45–50 HSK 6. Cho bật gợi ý và luyện lại từ đã sai trong Sách đỏ.

## 5. Kinh tế và sinh hoạt

- **Balô** có 20 ô ban đầu, xếp chồng vật phẩm cùng loại và hạn dùng. Thực phẩm cất tủ lạnh lâu hỏng hơn. Khi đầy phải báo trước khi thanh toán. Mua trang phục đưa thẳng vào tủ đồ.
- **Đói và khát** giảm theo thời gian trong game và mức vận động. Dưới 30 điểm có cảnh báo. Dưới 15 điểm phải ăn hoặc uống trước ca mới. Luôn cho đi mua, về nấu ăn hoặc làm việc hỗ trợ đổi suất ăn. Không ngắt ca đang diễn ra.
- **Thời tiết và sức khỏe** dùng chỉ số mô phỏng trong game. Trời nóng làm tăng nhu cầu nước, mưa cần ô, mùa đông có áo ấm. Khi ốm, người chơi học mô tả triệu chứng, hỏi giá tại hiệu thuốc, đi khám và xin nghỉ. Không đưa hướng dẫn dùng thuốc ngoài đời.
- **Tiền sinh hoạt** giữ ¥200 ban đầu trong đợt thử đầu, tôn trọng tiền dự phòng và tiền đã dành cho giỏ hàng. Thử nước ¥2, bánh bao ¥3, cơm ¥15, áo ¥20. Chỉ thêm tiền nhà, điện, nước sau khi kiểm tra thu nhập thực nhận. Cần việc trả công từ cấp 1 để người mới không hết tiền trước khi đi làm.
- **Vốn kinh doanh** thử mục tiêu ¥30.000 ở cấp 32, gồm thuê ¥10.000, trang trí ¥5.000, thiết bị ¥8.000, nguyên liệu ¥2.000 và đệm ¥5.000. Mỗi bước trừ đúng khoản của mình. Chỉ kiểm tra tổng vốn khi ký thuê. Với lương ¥500/ca, nếu chưa có tích lũy thì phải làm ít nhất 60 ca trước chi phí. Chơi thử để điều chỉnh tiền thưởng, vốn và số ca bắt buộc trước khi chốt.

## 6. Hạng mục kỹ thuật

Các đường dẫn game bên dưới tính từ [src/app/game](../src/app/game/).

| Công việc | Mã cần xem | Kiểm soát |
|---|---|---|
| Lưu và chuyển đổi dữ liệu | `life/model.ts`, `life/learning.ts`, `thanh-pho-dodo/cityLife.ts`, `cityGame.ts` | Giá trị mặc định cho bản cũ, kiểm tra giới hạn, chuyển đổi lần hai không phát thưởng lại |
| Mướp | `petCare.ts`, `DayPlan.tsx`, `Phone.tsx`, `VenueVisit.tsx` | Lưu sức khỏe, tình cảm, ngày nhận, ngày khám, ngày chơi cùng. Tính thay đổi trước khi xóa trạng thái ngày cũ |
| Tóc và trang phục | `districts.ts`, `VenueVisit.tsx`, `life/WalkView.tsx`, `City.tsx`, `House.tsx` | Lưu riêng mã đã sở hữu và mã đang dùng. Trạng thái thử chỉ ở màn hình tiệm |
| Mua và dùng vật phẩm | `life/payment.ts`, `wallet.ts`, `kitchen.ts`, `Market.tsx` | Dùng chung phép tính tiền có thể chi. Cập nhật ví, kho, lịch sử và phiên bản lưu trong cùng thao tác |
| Cấp và cốt truyện | `life/model.ts`, `career.ts`, `business.ts`, `travel.ts`, `windowStory.ts`, `storyPages.ts` | Đồng bộ điều kiện ở bản đồ, nút bấm và xử lý hành động. Rà các chỗ cố định cấp 10 và thanh XP ở cấp tối đa |
| Đồng bộ tài khoản | [API tiến độ](../src/app/api/game/dodo/progress/route.ts), [kho bản lưu](../src/lib/gameRepo.ts) | Kiểm tra xung đột hai tab, tải lại sau mất mạng và bản lưu khách. Không ghi đè bản mới bằng dữ liệu cũ |

**Chuyển bản lưu** · Giữ mã nhiệm vụ đã phát hành, ví, quỹ, số ca, chức vụ, thú cưng, quần áo và cửa hàng. Người đã thuê tiếp tục bước đang làm, người đã khai trương giữ quyền bán. Dùng cờ chuyển đổi cho tài sản cũ, không tự trao toàn bộ phần thưởng của 50 cấp. Thử khôi phục từ bản sao trước khi áp dụng cho hồ sơ thật.

## 7. Kiểm thử và phát hành

1. Bổ sung ca kiểm thử vào [city-life.test.cjs](../scripts/city-life.test.cjs) và [game.test.cjs](../scripts/game.test.cjs). Kiểm tra hành động sai vị trí, thiếu tiền, bấm hai lần, chuyển ngày, tải lại và khởi động lại game.
2. Chạy các lệnh sau từ thư mục gốc dự án.

```powershell
node --test scripts/city-life.test.cjs scripts/game.test.cjs
.\node_modules\.bin\tsc.cmd --noEmit
npm.cmd run build
```

3. Thử bản xem trước trên máy tính và điện thoại. Kiểm tra đường tới tiệm, nút quay lại, âm đọc, chế độ tắt tiếng, thay đồ khi đang đi, và hồ sơ đã sở hữu quán.
4. Ghi nhận số ngày để mua món đầu tiên, số ca để mở quán, số lần hết tiền và nơi người chơi mắc kẹt. Điều chỉnh trước khi bổ sung thêm chi phí bắt buộc.
5. Phát hành từng đợt. Nếu phát hiện mất đồ, mất tiền hoặc lỗi đồng bộ, tắt tính năng mới và giữ bản lưu để khôi phục.

**Để sau khi ổn định** · Thêm chó và các loài khác, phòng gym, xe máy và ô tô, thuê hoặc mua nhà, ngân hàng, hẹn hò, giao đồ ăn, sinh nhật, lễ hội, thành tựu, khu công nghiệp và khu nghỉ dưỡng. Mở rộng dần kho nhiệm vụ phụ sau khi thử chất lượng từng nhóm. Không cần xây đủ hàng trăm nhiệm vụ mới phát hành bản đầu tiên.

Tài liệu đối chiếu gồm [luật hiện tại](chinese-life.md), [10 chương cũ](dodo-nhiem-vu-1-10.md) và [lộ trình học qua trò chơi](dodo-lo-trinh-phat-trien.md).

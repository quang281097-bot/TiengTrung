# Thành phố DoDo

Chọn **Game** để mở [Thành phố DoDo](/game/thanh-pho-dodo). Nút **Trang chủ** đưa bạn về trang học tiếng Trung.

## Chơi bằng bàn phím

| Thao tác | Phím |
| --- | --- |
| Đi bộ hoặc di chuyển giữa các đáp án | WASD hoặc ↑ ↓ ← → |
| Mở hộp thư, xem bản đồ | P, M |
| Nói chuyện hoặc làm nhiệm vụ khi đã đến điểm hẹn | E |
| Chọn ngay theo thứ tự hiển thị | 1–9, 0 cho lựa chọn thứ 10 |
| Chọn nút đang sáng | Enter hoặc Space |
| Gửi câu đã ghép, mở khóa hoặc xác nhận thanh toán | E |
| Bỏ từ cuối, xóa số cuối hoặc lấy lại tiền | Backspace |
| Nghe lại câu hỏi | R |
| Chuyển qua các nút khác, quay về nút trước | Tab, Shift + Tab |
| Đóng điện thoại, bản đồ hoặc kệ hàng | Esc |

Mở một nhiệm vụ trong hộp thư để nghe thoại. Đồng hồ đếm ngược khi đến nơi và bắt đầu trả lời. Trong lúc nghe hoặc khi chuyển tab, đồng hồ tạm dừng. Hết giờ, chọn **Thử lại** để làm lại bước hiện tại.

Khi gần vạch sang đường, hãy chờ đèn xanh. Bước xuống đường lúc đèn đỏ bị phạt **¥5**. Nếu đèn đổi sang đỏ lúc bạn đã ở giữa đường, cứ tiếp tục đi.

## Tiến độ và đồng bộ

Khách lưu tiến độ trên trình duyệt. Khi đăng nhập, bạn có thể tiếp tục chơi trên thiết bị khác. Nếu có hai bản lưu khác nhau, hãy kiểm tra ngày, địa điểm và XP trước khi chọn bản cần giữ.

Trang game lấy người chơi từ phiên Next.js. `DoDoGame.tsx` hiển thị menu và thế giới. `cityGame.ts` xử lý thao tác và khôi phục ngày chơi. `life/useGameSession.tsx` quản lý đồng hồ, âm thanh và bản lưu. Khóa trên máy là `dodo-city:v1:<player>`. API đồng bộ là `/api/game/dodo/progress`.

## Tự mua nguyên liệu

Từ cấp 3, vào siêu thị khi chưa có danh sách. Bản đồ có 103 mặt hàng ở 8 quầy. Chạm vào quầy hoặc dùng phím di chuyển và nhấn E. Chạm hình hàng để nghe tiếng Trung, dùng + và − để lấy hoặc trả từng đơn vị. Giỏ hàng được lưu cùng tiến độ.

Từ cấp 4, chọn **Món sẽ nấu** để đánh dấu quầy còn thiếu nguyên liệu. Game tính cả thực phẩm đang có trong tủ lạnh, trong túi và trong giỏ hàng. Chạm tên nguyên liệu còn thiếu để mở kệ tương ứng. Bếp K1 có thêm cơm rang cà rốt, dưa leo xào trứng, cháo yến mạch sữa, bún xúc xích và gà xào tiêu đen. Bếp K2 có thêm cá hồi áp chảo, mì Ý sốt thịt, súp kem nấm và đậu hũ dầu hành.

Chạm **Xem giỏ** hoặc quầy thu ngân. Kiểm tra món sẽ nấu, bấm **Thanh toán** rồi chọn tiền và kiểm tra tiền thối. Mỗi ngày thanh toán một lần. Hàng đã trả tiền vào túi. Về nhà, mở **Túi đi chợ** hoặc **Việc ở nhà → Tủ lạnh**. Chọn **Cất** để chuyển toàn bộ số lượng của một loại hoặc **Cất tất cả vào tủ lạnh** để chuyển hết thực phẩm. Đồ gia dụng vẫn nằm trong túi. Có thể nấu ngay bằng nguyên liệu trong tủ và trong túi. Chọn **Chỉ mua hàng** khi muốn để dành nguyên liệu cho ngày sau.

## Thử thách tìm hàng trong siêu thị

Từ cấp 3, mở **Lập danh sách** ở nhà hoặc vào siêu thị khi chưa có danh sách hay công thức. Chọn **Tìm 6 loại quả** hoặc mua 4, 6 hay 8 món ở các quầy khác nhau. Xem [các công thức và đơn giỏ nông trại](dodo-noi-dung-game.md).

1. Chọn **Đi mua sắm** để nghe toàn bộ danh sách một lần. Sau đó, chọn từng món để nghe lại tên và số lượng. Ví dụ, 两串葡萄 là hai chùm nho, còn 三根香蕉 là ba quả chuối.
2. Chạm một biển quầy trên [bản đồ](sieu-thi-ban-do.webp) để Tiểu Tuyết tự đi và mở kệ, hoặc di chuyển bằng cần, WASD hay phím mũi tên rồi nhấn E. Bạn được xem các quầy mà không bị tính sai. Bấm **Đi quầy khác** hoặc Esc để quay lại.
3. Chạm từng cụm chữ Hán để nghe lại, chọn đúng hình trên [kệ trái cây](sieu-thi-ke-qua.webp) rồi bấm số lượng từ 1 đến 6. Có thể dùng phím số. Các món có thể lấy theo thứ tự bất kỳ. Siêu thị có 103 mặt hàng ở 8 quầy, trong đó có 18 loại quả.
4. Khi chọn sai, hãy ghép lại câu tiếng Trung rồi trả lời lại. Bước ghép câu không cộng XP. Chọn sai số lượng sẽ giữ nguyên giỏ và thời gian đã dùng.
5. Nếu hết kem đánh răng, nhiệm vụ trái cây có thêm một tuýp kem. Nhiệm vụ bốn quầy tính món này vào quầy đồ dùng. Đến 收银区 khi lấy đủ. Sau khi thanh toán, hàng nằm trong túi. Về nhà mở **Tủ lạnh** để cất thực phẩm.

## Mua sắm và luyện tiếng Trung

Ở cấp 3, vào siêu thị khi chưa có đơn và chọn **20 món mới**. Chuyển quầy ngay trong cửa sổ mua hàng hoặc tìm trên cả 8 quầy bằng chữ Hán, pinyin hay tiếng Việt. Ví dụ, gõ **lanmei**, **蓝莓** hoặc **viet quat** để tìm hộp việt quất.

| Quầy | Mặt hàng mới |
| --- | --- |
| Rau củ | 玉米 ngô · 茄子 cà tím · 西兰花 bông cải xanh |
| Trứng và sữa | 冰淇淋 kem ốc quế · 奶粉 sữa bột |
| Lương thực | 饼干 bánh quy · 吐司 bánh mì lát |
| Thịt, cá | 螃蟹 cua · 鸡腿 đùi gà |
| Đồ uống | 西瓜汁 nước ép dưa hấu · 矿泉水 nước khoáng |
| Trái cây | 樱桃 anh đào · 猕猴桃 kiwi · 蓝莓 việt quất · 椰子 dừa · 牛油果 bơ · 石榴 lựu |
| Đồ dùng | 雨伞 ô che mưa · 口罩 khẩu trang |
| Gia vị | 芥末 mù tạt |

Từ cấp 1, mở **Dodo → Luyện tập** để nhận giỏ thử 6 món hoặc chọn một trong 10 chủ đề. Giỏ thử lưu riêng. Bạn có thể đóng bảng rồi mở lại để làm tiếp. Chọn **Chọn bài khác** để rời bài hiện tại. Bài luyện giữ nguyên tiền, giờ và kho hàng. Để nhận XP, hãy nhận nhiệm vụ Hội thoại hoặc Giỏ quả trước khi luyện, sau đó quay lại gặp Dodo nhận thưởng.

- **Làm quen** hiện chữ Hán và pinyin. Chạm loa để nghe mẫu.
- **Luyện nghe** ẩn yêu cầu ở siêu thị, quán cà phê và câu hỏi trong truyện. Chọn gợi ý hoặc tắt tiếng để đọc. Trong bài luyện, mở dần chữ Hán, pinyin rồi nghĩa.
- **Tự giao tiếp** thêm cách ghép từ thành câu trả lời. Sau khi trả lời đúng, bạn có thể thu âm, nghe lại và đối chiếu giọng mẫu. Bản thu chỉ dùng trên thiết bị và không chấm điểm.

Mỗi chủ đề có hai tình huống. Tự làm đúng cả hai để nhận dấu trong **Sách đỏ**. Mục ôn tập gợi ý tối đa ba chủ đề cần ôn, ưu tiên lỗi vừa gặp. Nếu nhầm số lượng khi mua sắm, hãy thử bài đếm ly ở quán.

### Bắt đầu hành trình

Chọn **Vào thành phố** để cùng Tiểu Tuyết khám phá bản đồ. Hồ sơ mới bắt đầu ở **cấp 1 với 0 XP**. Bạn có thể ra phố, về nhà và nhận nhiệm vụ từ Dodo ngay. Nhận thưởng chương đầu để đạt 200 XP và lên cấp 2. Mốc cấp 3 là 600 XP. Bạn có thể đến trước cửa một địa điểm để hoàn thành nhiệm vụ dạo phố ngay cả khi chưa đủ cấp vào trong.

Quán cà phê mở ở cấp 2, siêu thị ở cấp 3, xe đạp ở cấp 4, xe buýt và quán nước ở cấp 5. Hồ sơ đã chơi giữ nguyên XP và được tính cấp theo các mốc mới.

![Màn hình bắt đầu của Tiểu Tuyết ở cấp 1](thanh-pho.webp)

Để chơi lại, chọn **Về menu → Cài đặt → Chơi lại từ đầu**. Kiểm tra ngày, cấp và XP rồi chọn **Xác nhận chơi lại** để bắt đầu ở ngày 1, cấp 1 với 0 XP. Bản lưu DoDo cũ sẽ bị thay thế trên thiết bị này nếu chơi khách hoặc trên các thiết bị đồng bộ với tài khoản nếu đã đăng nhập. Chọn **Hủy** để giữ tiến độ.

- Dùng WASD, phím mũi tên hoặc cần ảo để di chuyển. Chạm biển hiệu để xem vị trí cửa trên bản đồ tổng.
- Nhấn **M** hoặc **Địa điểm**, chọn khu phố, chọn nơi muốn đến rồi bấm **Xem trên bản đồ tổng**. Đường vàng nối chấm xanh của Tiểu Tuyết với ghim vàng ở đích. Chọn **Đi tới ghim** hoặc đóng bản đồ rồi tự đi. Ghim vẫn hiện trên bản đồ nhỏ. Nhấn **M** để xem lại đường đi từ vị trí mới hoặc **Bỏ ghim**.
- Bấm **Vào** hoặc **E** khi đến cửa. Trong Khu nhà, di chuyển giữa hai ô liền kề bằng cách đi bộ mất 9 phút và 2 điểm thể lực. Bấm **Đi xe** để chọn xe đạp hoặc xe buýt giữa các điểm trong khu này. Xe buýt cần tuyến thẳng và tốn ¥2.
- Chạm một trong 43 cư dân có bong bóng hội thoại để xem tên, câu tiếng Trung, pinyin và nghĩa. Mỗi người có ba câu riêng. Chạm câu để nghe lại, chạm nhân vật hoặc nút **›** để chuyển câu. [Xem các tạo hình cư dân và người đi xe đạp](../public/game/dodo-residents.webp).
- Có mười vạch qua đường với đèn đếm ngược. Hai vạch ở giữa bản đồ nối các khu phố với quảng trường. Giữ phím hoặc cần ảo theo hướng muốn đi, Tiểu Tuyết sẽ tự chỉnh bước khi hai vỉa hè lệch nhau.

### Bốn khu phố và quảng trường

| Khu phố | Địa điểm |
| --- | --- |
| Khu nhà | Nhà, siêu thị, quán nước, bến xe, đường Nhân Dân, quán cà phê, mặt bằng, phố và nhà hàng |
| Phố Đông | Tiệm bánh, hiệu sách, tiệm hoa, tiệm quần áo, rạp phim, tiệm kem, tiệm xe đạp, cửa hàng thú cưng và điện tử |
| Học khu | Trường học, thư viện, văn phòng phẩm, bưu điện, ngân hàng, phòng khám, nhạc cụ, công viên và cửa hàng thể thao |
| Phố cổ | Tiệm bánh bao, nhà trọ, tiệm trà, quà lưu niệm, bảo tàng, gốm sứ, tiệm trái cây, nhà hát và tiệm kẹo |
| Quảng trường | Cây thông Noel hoặc đài phun nước, hai vườn hoa và đường đi bộ nối hai phía thành phố |

Từ cấp 1, bạn có thể ghé cả 27 điểm ở Phố Đông, Học khu và Phố cổ. Ví dụ, chọn **Địa điểm → Phố Đông → Hiệu sách → Xem trên bản đồ tổng** rồi đi đến cửa và nhấn **Vào Hiệu sách**. Nghe câu tiếng Trung và chọn nghĩa của món đồ hoặc dịch vụ được nhắc đến. Trả lời đúng để ghi từ vào sổ và nhận XP một lần tại mỗi điểm trong ngày. Dấu ✓ đánh dấu nơi đã hoàn thành. Chọn **Xem điểm tiếp theo trên bản đồ** để tìm nơi chưa ghé. Mỗi điểm có ba câu luân phiên theo ngày. Đây là hoạt động luyện từ tại cửa, không trừ tiền trong ví.

![Chọn một điểm ở Phố Đông](dodo-pho-dong.webp)

Từ quán cà phê, đi sang phải theo vỉa hè để tới tiệm quần áo ở Phố Đông. Muốn xuống quảng trường, rẽ ở vạch qua đường giữa hai cửa hàng.

![Mặt đường liên tục giữa quán cà phê và tiệm quần áo trong bản đồ mùa đông](dodo-pho-ca-phe.webp)

Chọn **Vào thành phố → 🎄 Cây thông** để xem đường tới [quảng trường Giáng sinh](../public/game/dodo-plaza-winter.webp). Đến nơi, chạm **圣诞快乐！** để nghe lời chúc. Trong **Địa điểm → Quảng trường**, chạm **圣诞树** để nghe tên cây thông. Đổi mùa trong **Địa điểm → Giáng sinh** hoặc **Cài đặt → Giáng sinh**. Khi tắt, [quảng trường](../public/game/dodo-plaza.webp) có đài phun nước và thời tiết trở lại theo ngày trong game. Thiết bị ghi nhớ lựa chọn này.

Bản đồ DoDo rộng 6144 × 6144. Mỗi khu và phần quảng trường chính rộng 3072 × 2048. Hai vườn ở hai bên rộng 1536 × 2048 mỗi vườn. `districts.ts` quản lý vị trí cửa, điểm qua đường và lối đi. `DistrictArt.tsx` hiển thị các lô nhà ở 80% kích thước cũ trong cả hai mùa và lát phần sân mở rộng bằng gạch của mỗi khu. Chạy `npm run test:game` sau khi đổi vị trí cửa hoặc cư dân. [Xem tài liệu bàn giao](../Game.md).

### Gặp Dodo và nhận nhiệm vụ

[Dodo](dodo-truoc-cua.webp) là chú cú đội mũ tốt nghiệp, cầm sách đỏ, đứng bên trái cửa nhà Tiểu Tuyết. Đến gần rồi chạm vào Dodo hoặc nhấn **E**. Từ xa, chạm Dodo hoặc chọn **Tìm Dodo trên bản đồ** trong bảng nhiệm vụ để xem đường đi. Đứng ngay trước cửa vẫn có thể nhấn **E** để vào nhà.

Chọn **Câu chuyện** để bắt đầu [Chiếc bàn bên cửa sổ](dodo-nhiem-vu-1-10.md). Mỗi cấp có một nhiệm vụ chính gồm ba bước. Làm xong, quay lại gặp Dodo trước cửa nhà và chọn **Nhận thưởng**. Nhiệm vụ tiếp theo mở khi đã nhận thưởng và đủ cấp. Nếu còn thiếu XP, bạn có thể nhận việc hằng ngày, luyện từ tại các cửa tiệm hoặc đi làm.

Ở nhiệm vụ đầu, chào bà Lâm, tìm tủ lạnh trong bếp rồi đến trước cửa quán cà phê. Mở thẻ đang ghim và chọn **Xem trên bản đồ**. Khi có câu hỏi, chạm dòng chữ Hán để nghe lại hoặc bấm **Xem nghĩa**. Nếu chọn sai, hãy ghép lại câu trước khi trả lời tiếp. Bạn có thể tạm đóng bảng rồi trở lại câu hỏi từ bản đồ.

**Sách đỏ** cho xem trước 10 trang, nghe lại hội thoại đã mở và xem kỷ niệm sau mỗi lần nhận thưởng. Loài hoa chọn ở cấp 4 xuất hiện trên bàn của bà Lâm ở cấp 10. Bạn vẫn có thể tự do khám phá sau khi nhận danh hiệu **Người giữ lời hứa**.

Chọn **Hằng ngày** để xem sáu nhóm nhiệm vụ trong nhà và ngoài phố với tổng thưởng từ 720 đến 800 XP. Bạn có thể nhận cả sáu cùng lúc với nhiệm vụ chính. Tìm được một mục tiêu chung sẽ cập nhật cả hai tiến độ.

| Nhóm | Cách thực hiện | Phần thưởng |
| --- | --- | --- |
| Trong nhà | Tìm 3 đồ vật ngày 1–2, 5 đồ vật ngày 3–6 và 7 đồ vật từ ngày 7. | 80, 120 hoặc 160 XP và ¥5, ¥7 hoặc ¥9 |
| Hàng xóm | Chạm vào ba người có dấu sao để nghe lời chào. Dodo đổi nhóm theo ngày và giữ nguyên những người đã giao cho đến khi bạn hoàn thành. | 100 XP và ¥6 |
| Dạo phố | Đến ba địa điểm được giao. Từ ngày 2, Dodo hướng dẫn khám phá các khu mới. | 120 XP và ¥8 |
| Hội thoại | Trả lời đúng một câu ở mỗi chủ đề được giao. Có thể thử lại. | 120 XP và ¥6 |
| Giỏ quả | Hoàn tất giỏ luyện tập với đúng số lượng của 6 loại quả. | 140 XP và ¥7 |
| Ghé tiệm | Nghe và chọn đúng từ tại 3 địa điểm. Tính cả điểm đã luyện trong ngày trước khi nhận nhiệm vụ. | 160 XP và ¥8 |

Nhấn vào tiến độ trên bản đồ để xem mục tiêu còn thiếu và chọn **Xem trên bản đồ**. Dấu **!** báo có nhiệm vụ mới. Khi thấy dấu **✓**, quay lại gặp Dodo và bấm **Nhận thưởng**. Mỗi nhóm được nhận thưởng một lần mỗi ngày trong game. Nhiệm vụ chưa trả vẫn giữ tiến độ sau khi ngủ hoặc tải lại.

### Đi lại trong nhà

Chọn **Vào nhà** từ menu Thành phố DoDo. Từ phố, đến cửa nhà và bấm **Vào Nhà** hoặc **E**. Tiểu Tuyết xuất hiện ở [phòng khách](trong-nha.webp). Khi vừa thức dậy, cô ấy đứng trong phòng ngủ.

- Đi bộ bằng phím mũi tên, WASD hoặc cần ảo. Nhấn **M** hoặc **Các phòng** để mở [sơ đồ](so-do-nha.webp). Chọn một phòng để xem lối đi rồi đóng sơ đồ và tự điều khiển Tiểu Tuyết.
- Chạm một món đồ ở xa để xem vị trí trên sơ đồ. Đến gần rồi chạm đồ vật để mở thẻ từ. Trên điện thoại, góc nhìn tự điều chỉnh để bạn thấy cả nhân vật và [món đang chọn](dodo-tu-lanh.webp). Chạm loa trên thẻ từ để nghe lại. **Các phòng → Đồ vật trong nhà** liệt kê 37 từ. Khi đứng gần một nhóm, nhấn **E** rồi chọn một từ trong nhóm.
- Chạm giường để đi ngủ. Chạm tủ lạnh trong bếp rồi chọn **Mở tủ lạnh** để kiểm tra thực phẩm bất cứ lúc nào. Các lượt chơi cũ đã tự cất đồ sau khi mua vẫn giữ nguyên số lượng trong tủ. **Việc ở nhà** mở các hoạt động, hồ sơ và hành trang. Đi đến thảm đỏ và chọn **Ra phố** hoặc nhấn **E** ở bất kỳ cấp nào.
- Để ăn sáng trước 11 giờ, chạm vào ghế, bát, đĩa hoặc đũa trong bếp rồi bấm **Ăn sáng**. Bạn cũng có thể chọn **Việc ở nhà → Ăn sáng**.

Hai bản đồ dùng chung `WalkView.tsx`, `useMapWalk.ts` và `walkMap.ts`. Tọa độ điểm đứng, vùng chạm và giới hạn đi bộ trong nhà nằm trong `homeMotion.ts`. Biến `homeSpriteSize` trong tệp này giữ cùng tỷ lệ nhân vật khi đi bộ và khi mở các hoạt động trong nhà.

### Đi ngủ và sang ngày mới

Chạm vào giường rồi bấm **Đi ngủ**, hoặc chọn **Việc ở nhà → Đi ngủ**. Tiểu Tuyết ngủ trên giường và bảng tổng kết hiện ngay trong phòng. Tải lại trang ở bước này rồi chọn **Tổng kết ngày** sẽ mở lại đúng đêm đó.

![Tiểu Tuyết ngủ trong phòng và xem tổng kết ngày](dodo-di-ngu.webp)

Bấm **Thức dậy** để bắt đầu ngày mới lúc 06:30 với 100 điểm thể lực. Chạm đồng hồ để xem **Lịch hôm nay**. Ngoài phố, chọn một điểm đến trong lịch rồi bấm **Đi tới ghim**. Tiểu Tuyết tự đi theo đường và chờ đèn xanh. Bấm **Dừng đi** hoặc dùng phím di chuyển để tự điều khiển.

### Nhịp sinh hoạt

- Mỗi bữa sáng có bốn lựa chọn ngẫu nhiên. Ăn sáng vào ngày thường để nhận việc tìm đồ và chào hàng xóm. Trả việc cho Dodo trước cửa nhà.
- Ngày 1 là thứ Hai. Từ thứ Hai đến thứ Sáu, mỗi ngày có một ca ngẫu nhiên, 08:00–12:00 hoặc 13:00–17:00. Thứ Bảy và Chủ nhật được tự do khám phá.
- Nếu làm ca sáng, tan ca rồi về nhà lập danh sách, đi siêu thị và nấu bữa trưa. Buổi chiều tự do. Nếu làm ca chiều, buổi sáng tự do. Chọn **Chờ đến bữa trưa** ở nhà hoặc làm nhiệm vụ đến 11:30. Phải nấu và ăn, chọn **Ăn trưa tại nhà** hoặc thanh toán món ở nhà hàng từ 11:30 trước khi vào ca chiều.
- Đến sớm có thể chờ đến giờ vào ca tại quầy. Đi bộ từ nhà mất 27 phút trong game. Đi trễ bị trừ 25 XP cho mỗi 15 phút hoặc phần lẻ, tối đa 150 XP. Hết giờ không thể nhận ca. Từ 20:00, game nhắc về nhà.
- Nhận nuôi Mướp trong **Điện thoại → Nhà** để có ba phần thức ăn đầu tiên. Mỗi sáng vào **Việc ở nhà** cho ăn và thay cát. Mua thêm năm phần với ¥10 tại siêu thị hoặc tiệm thú cưng.
- Chọn **Việc ở nhà → Ôn từ** để ôn tối đa 20 từ khác nhau một lượt. Mở **Danh sách ôn** để xem tiến độ. Game ưu tiên từ đến hạn và từ hay nhầm.

### Hoạt động tự chọn

- Trong **Quán cà phê**, chạm vào bàn hoặc ghế để Tiểu Tuyết đi tới chỗ ngồi và mở thực đơn. Có 100 món trong 6 nhóm. Lọc theo nhóm hoặc tìm bằng tên tiếng Việt, chữ Hán hay pinyin. Bấm loa để nghe tên món. Chọn món rồi thanh toán để thấy món trên bàn. Đóng thực đơn để ngồi lại, mở lại bằng **Thực đơn** hoặc bấm **Đứng dậy**. Cuộc hẹn ở quán nước vẫn được giữ.
- Trước ca, mở **Việc ở nhà** hoặc **Quầy phục vụ** rồi chọn **Học 5 món mới**. Chạm từng món để nghe phát âm, xem chữ Hán, pinyin và nghĩa tiếng Việt. Chọn đúng nghĩa của cả 5 món để mở **Vào ca**. Bài học không tính giờ và giữ tiến độ trong ngày.
- Ca đầu có 6 khách gọi 5 món vừa học. Mỗi ca tiếp theo thêm 1 khách, tối đa 25 khách. Mỗi ca có đủ 5 món trong bài và từ ca thứ hai có thêm các món cũ. Sau 20 ca với 100 món, mỗi ngày làm việc sẽ ôn lại một nhóm 5 món. Nghỉ cuối tuần hoặc lỡ ca không làm mất bài.
- Khi phục vụ, lời khách và các lựa chọn chỉ hiện chữ Hán và pinyin. Chạm loa để nghe lại. Khách có thể phàn nàn trước khi gọi món. Chọn câu trả lời phù hợp để tiếp tục nhận đơn của chính vị khách đó.
- Giữa các lượt khách, có thể xử lý đơn đặc biệt như **Một ly không đường** hoặc sửa phiếu ở chương 6 ngay tại quầy. Chọn **Phục vụ khách tiếp** khi sẵn sàng. Sau khách cuối cùng, dùng két để trả tiền thối và nhận lương. Bấm **Rời quầy** để đi lại trong quán.
- Tại quán nước, chọn bàn rồi chọn món. Tại nhà hàng, chọn món trực tiếp. Bấm **Trở lại** khi đang trả tiền sẽ hủy khoản chưa thanh toán. Đồ đã mua và số dư trước lần thanh toán này được giữ nguyên.
- Trong thử thách siêu thị, bạn tự chọn quầy, món và số lượng. Hàng đã lấy vẫn ở trong giỏ khi tạm dừng. Đến quầy thu ngân khi đã đủ đồ.
- `resumeCity` loại bỏ các màn, lộ trình, câu hỏi và khay tiền chưa thanh toán của phiên bản cũ trong bản lưu DoDo. Trạng thái chờ đi ngủ được chuyển sang tổng kết đêm. Tiến độ đã ghi nhận được giữ nguyên.

## Tài nguyên minh họa

Các bộ ảnh mới tạo bằng ImageGen, chuyển sang WebP và lưu trong public/game. Ảnh tham chiếu lấy từ bộ hình có sẵn của dự án. Các ô được chọn bằng vị trí nền CSS.

### public/game/tea-shop.webp

```text
Create an original, polished 2D PIXEL ART game map of the interior of a sunny Shanghai bubble tea shop. Single 1536x1024 landscape 3:2 game background, full bleed. Classic orthographic top-down three-quarter RPG view from the south looking north, parallel verticals and horizontals, no isometric diagonal, no vanishing point. High quality handcrafted 16-bit style with crisp square pixel clusters, chocolate plum outlines, rich warm shadows, very intentional light. Honey wood, pale jade and mint ceramic tiles, pale strawberry pink and cream striped scalloped awnings, little gold accents. Cozy and fresh with clear readable interactable silhouettes.
Across the TOP 40 percent: an absolutely charming long wood and turquoise paneled service counter, with a cash register, glass case with colorful cakes, a few ready tea cups. Exactly TWO friendly chibi pixel workers clearly visible waist-up BEHIND this bar, wearing matching mint aprons, one young woman with a dark bun and a young man with tousled dark hair. Shelves of tea jars, fruit, cup stacks, warm pendant globe lights, a decorative wall sign with a large illustrated boba cup flanked by green leaves instead of writing, little picture menus. Tall sunlit shop windows full of green tree light on both sides with flowering planters.
Bottom 60 percent: airy playable seating floor made of horizontal honey oak boards, flecks of sunlight. Exactly FOUR separate small ROUND wooden cafe tables, two columns by two rows aligned in a rectangle. Centers at x=24% and 76%, y=56% and 82%. Each round top about 14 percent of scene width. Exactly TWO simple light wooden side chairs with small jade green padded seats facing each other to LEFT and RIGHT of each table. Empty chairs, ALL seats visible and accessible, a tiny single flower vase on each table and otherwise clear tabletops. Generous spacing, all four table groups visible in full. Wide uninterrupted clear central vertical walking aisle from bottom entrance to bar. A small pink welcome doormat bottom center. Beautiful potted leafy plants and hydrangeas framing the outer corners. No people on the floor, no customers. No writing, no letters, no logos, no numbers, no UI, no interface elements, no border. Appealing at small size.
```

### public/game/tea-sprites.webp

```text
Create a single SQUARE 1:1 TRANSPARENT sprite sheet for an original Chinese life-sim pixel art RPG. 3 columns by 3 rows, EXACTLY NINE separate sprites. Invisible regular grid. Each object centered in its own equal square cell, generous transparent padding on ALL sides and between rows. Crisp small square pixels, strong dark chestnut pixel outlines, charming 16-bit game aesthetic with pastel highlights, readable at 48px. No ground or shadows, NO writing, no labels, no frames, no lines, no UI.
Row 1 from left to right: 1) Full body of a cute chibi young adult woman with wavy dark brown ponytail, pearl earring, open rust cardigan over cream top, navy trousers, brown shoes, in SEATED SIDE VIEW facing RIGHT, knees bent at 90 degrees and her hands in front. Sitting on an invisible chair. 2) Full body of another chibi young adult woman with short wavy blonde bob, lavender sweater, cream skirt, lilac shoes, SEATED SIDE VIEW facing LEFT, knees bent at 90 degrees, smiling at the first girl, sitting on an invisible chair. Both characters have big heads, similar proportions, hands empty. Draw only the two seated figures, NO chairs, NO table. 3) Large cup of plain caramel milk tea, flat clear lid, pink straw, NO pearls.
Row 2 left to right: 1) cute tapioca boba milk tea in a transparent takeaway cup with dark brown pearls at bottom, rose lid and wide pink straw. 2) Bright yellow iced lemon tea with lemon slice on rim and straw. 3) Ruby red mixed fruit iced tea in tall cup with strawberries and colorful fruit pieces inside and a mint leaf garnish.
Row 3 left to right: 1) Green tea in a handleless pale celadon Japanese-style teacup, little green leaves, top surface of tea visible. 2) Vivid orange juice in glass, orange wedge and straw. 3) Clear plastic water bottle with a sky blue band and blue cap.
All seven drinks are separate standalone inventory icons. Each sprite fills 75% of the height of its own cell. Keep a balanced strict 3x3 grid, center each subject.
```

### public/game/neighborhood.webp

Draw an ORIGINAL game background atlas that matches the supplied pixel art rooms in scale, art style, tiny hand-placed dithered clusters, color depth and perspective. EXACT landscape aspect ratio 3:2, 1536x1024, a perfect 2x2 contact sheet of four new empty side-on rooms separated only by a HARD cut at exact image halves. Equal 768x512 edge-to-edge full bleed tiles, absolutely NO borders, NO gaps, NO lettering or logos, NO people or characters. Each room viewed straight across from side for a pixel life sim. Back wall occupies upper 65%, lower 35% completely empty plank floor to walk across with warm sunbeams. Top left: cozy light sage & apricot apartment living room with sofa along back left, low table with phone and book, armchair, television on right and wastebasket. Top right: fresh cheerful Taiwanese bubble tea shop, pink and mint counter along back, cute illustrated boba sign without words, fruit, pastel drinks, equipment, bench. Bottom left: welcoming neighborhood Chinese noodle restaurant with red lanterns, wooden tables, red stools, steaming bowls and open kitchen. Bottom right: cozy little startup coffee shop with turquoise awning, back bar espresso machine, cups and menu chalkboard with drink drawings, plants. Keep the warm golden dappled lighting and painterly chunky pixel shapes as reference.

### public/game/groceries.webp

Make an original pixel-art inventory sheet for a cozy Chinese cooking game for Vietnamese learners. Perfect square, 4 columns by 4 rows of 16 different thumbnail icons on uniform flat pale cream #fff8de background. Each icon centered in its own equal square cell. No grid lines, labels, shadows or letters. Crisp warm outlined legible hand-crafted pixel art. Substantial 16% margins around each object. Exact cell order left to right. Row 1: fresh red tomato, one light brown chicken egg, bunch of scallions, glass cooking oil bottle. Row 2: salt shaker, bundle of dry yellow noodles, green bok choy, white rice in a china bowl. Row 3: garlic bulb, potato, green bell pepper, raw pork steak. Row 4: raw chicken wing, bottle of cola, ginger root, white tofu block on plate. Keep all items separate.

### public/game/dishes.webp

Original pixel art game menu sprite sheet of 16 little cooked dishes for an educational Chinese life simulator. Uniform flat pale cream #fff9e7 backdrop all the way to edges. EXACT square grid 4 equal columns times 4 equal rows, one isolated fully visible plate or bowl centered in each cell. Exact horizontal and vertical alignment, 14% clear margins in each tile. Detailed cozy 16 bit hand-dithered pixel graphics, chunky outline, three-quarter overhead view. No writing, shadows, text, dividers or frame. EXACT ORDER. Row 1 left to right fried sunny side up egg, egg noodle bowl with leafy greens, Chinese red tomato stir-fried with scrambled eggs, egg fried rice. Row 2 garlic stir fried bok choy, tomato egg drop soup, Chinese stir fry shredded pale potato and thin green pepper, sliced pork with green peppers. Row 3 glazed brown chicken wings, red-braised pork belly chunks, steamed Chinese dumplings on plate, beef noodle soup. Row 4 mapo tofu, Chinese hot pot with mushrooms, glass of pearl milk tea, latte with heart foam art in china cup.

### Nền siêu thị cũ (`supermarket.webp`, đã gỡ)

Ảnh nền và nhân vật được tạo từ ảnh mẫu người dùng cung cấp bằng công cụ imagegen tích hợp và lưu dưới dạng WebP. Biển tên, hội thoại, nhiệm vụ, sơ đồ và các nút tương tác do React hiển thị.

```text
Use the uploaded game screenshot as the edit target. Reconstruct ONLY its gorgeous full-bleed supermarket background plate, a widescreen landscape 16:9 view for an interactive game. Seamlessly remove every single UI element, ALL text and signage, all buttons, icons, arrows, outlines and panels everywhere. Remove the central player and shopping cart and remove the green-uniform employee; keep the wide, warm sunlit tiled central walkway completely clear so sprites can be added later. Preserve perspective and the same cozy, beautifully detailed hand-painted anime game illustration, warm morning light, glints off the peach polished tiles, ceiling strip lights, rear picture windows, colorful packages, plants, and 3 small adult NPC shoppers far back on the sides. Maintain this layout: elevated view straight down a wide center aisle with vanishing point in upper center, left foreground shelves of jars and condiments, right foreground shelves of bottles of cooking oil, rice bags and drinks, rear left-of-center abundant fresh green vegetable bins at x39%, fresh citrus and apples at x57%, refrigerated meats at x74%, staffed checkout with till and red rope at right edge x90%, several milk and egg displays on left. Leave open walkable floor from x36% to 61% at bottom and x32% to 74% in middle. All elements rendered to all four edges, no margins or vignette. No letters or readable text, no logos, no HUD, no interface, no central character.
```

### public/game/market-characters.webp

```text
Use the uploaded game screenshot as the edit target. Extract and redraw only TWO separate full-body game sprites side by side on a transparent background. Left sprite is the original heroine seen FROM BEHIND pushing her small metal wire shopping cart, brown high ponytail, loose warm off-white hoodie, small beige backpack with coral trim, blue jeans, white sneakers. Show whole girl AND her trolley with red handle to her right as a single sprite, seen from the same slightly elevated rear 3/4 viewpoint as the center player in the reference, walking away toward upper right. Right sprite is the completely separate friendly adult female supermarket employee seen from FRONT facing the camera with brown hair in high bun, white short sleeve polo, dark green apron with small name badge, dark trousers and brown shoes, gesturing welcomingly, just as in screenshot. Original lively chibi anime 3D painted game artwork, softly outlined detailed illustration, rosy cheeks, polished highlights, warm soft shop lighting. Landscape canvas, each character with their props centered completely within their own HALF of the canvas, equal standing heights, both entirely visible from top of hair to soles with small transparent padding, separated by a generous gap at vertical midline. No ground, no background, no shadow, no HUD or signage or words or arrows or icons or panels, no extra items, no overlap, transparent alpha.
```

### public/game/cafe-hall.webp

Nền quán cà phê DoDo 3:2. Các lối đi, bàn và điểm phục vụ dùng hệ tọa độ 480 × 320 trong `cafeMotion.ts`. Tạo bằng ImageGen tích hợp.

```text
Create a beautiful ORIGINAL PLAYABLE INTERIOR LEVEL for a classic 2D multiplayer pixel art life sim, the welcoming little Chinese coffee house "Chestnut Cafe". Full bleed landscape 3:2 edge-to-edge 1536x1024. It is a game map asset! Very distinct chunky square pixels like a handcrafted 384x256 RPG game map scaled 4 times nearest neighbor. Crisp dark plum-brown pixel contours, clustered pixel highlights, stepped shadows, strong graphic silhouettes. True 16-bit pixel art. A strictly orthogonal overhead RPG view looking down from above with all horizontal and vertical lines parallel to image edges. See tops and fronts of furniture equally. No converging perspective, no diagonal or isometric, no illustration or smooth 3D render. Warm rich honey wood, oxblood red, muted teal green, turquoise glass and creamy linen. Especially high craft world building. Light through tall sunny windows onto honey plank floor, cozy and full of life.
Top 36%: back wall espresso bar along the north edge, exquisite tightly arranged bar shelves of earthenware mugs, jars and coffee beans, dark forest green tiles, carved wood, little copper pendant lamps with warm glow. Central handsome round chestnut medallion with only a cream steaming coffee cup symbol and laurel. Large glass windows reveal sunlit leafy trees and trailing plants. In front of the wall ONE long horizontal mint teal counter with a honey polished wood top, brass trims, fluted paneled front, from x=15% to 85%. Its front ends at y=36% of entire image. To left a large glass pastry display case with three tiers of lovely colorful cakes and croissants. To right a red professional espresso machine, coffee grinder, stacked porcelain cups, cash register. In the MIDDLE of this counter, a totally clear work station, NO decorations there, room for a player sprite to stand behind it later. ONE adorable tiny brown haired barista wearing a teal green apron and round glasses working BEHIND the counter on the LEFT at x=32%. Only this one character. A chalkboard with little drawings of drinks at far left, tall bookcase at far right, a couple of lush large houseplants, all against the walls. Clear horizontal walking aisle y=37 to 50%.
Lower 60% of canvas: big cozy wooden floor with FOUR freely accessible café seating groups, in a perfect 2 by 2 square grid. Positions of table centers are (25%,56%), (75%,56%), (25%,80%), (75%,80%) of image. Each has ONE small square solid oak cafe table with rounded corners, small paper menu and a single bud vase in its back corner, plus exactly TWO empty dark red cushioned wooden chairs facing each other on its left and right. Each group on its own small patterned Persian rug, terracotta or teal with cream trim and tiny motifs. Furniture SMALL, ALL FOUR groups same size and fully visible. Keep a very clear wide empty vertical walking lane down the middle of the whole image. Large empty entry mat and south door threshold in bottom center y=96%. Small plants and leafy flower boxes in corners and against side edges. Absolutely no other tables, no other people, no players, no HUD, no text or letters, no numbers, no speech bubbles or icons or labels. Walkable level design takes priority. A joyful professional 2D pixel-art game world.
```

### public/game/cafe-sprites.webp

Hai hàng đầu là Tiểu Tuyết và khách, hai hàng cuối là tám hình minh họa dùng chung cho 100 món trong `life/counter.ts`. Tạo bằng ImageGen tích hợp.

```text
An original game sprite atlas. Square sprite sheet, 4 columns by 4 rows, EXACTLY 16 individual sprites on a TRANSPARENT BACKGROUND in invisible equal-sized square cells. Crisp genuine 16-bit JRPG pixel art with strong dark plum pixel outline, cozy copper, jade, reds and amber. Visible square pixels grouped as if each character is 48x48 pixels. Above and slightly front view, NOT isometric. Leave generous transparent margins on ALL sides inside each cell. Every sprite centered within its cell, centers at 12.5%,37.5%,62.5%,87.5% on both axes. Fill only 78-82% of cell height or width. NO props outside the sprites, NO flat background, NO text or letters, no numbers, no grid lines, no shadows or floor. High quality charming expressions. Top two rows are eight cute adult chibi characters two and a half heads tall:
ROW 1 left to right: (1) front view smiling young barista woman, long dark chestnut hair in a loose low ponytail, cream shirt, green apron with a gold badge, carrying a white latte in two hands, full body standing. (2) SAME brown-haired woman with ponytail now wearing a rust cardigan and dark navy pants, in a SEATED pose facing RIGHT in strict side view, on an invisible chair, bent knees, hands in front. (3) grey-haired elderly man in glasses and cream cardigan reading a newspaper seated facing LEFT in side view on an invisible chair. (4) woman with dark bob in blue blouse working with a small open laptop on lap, seated facing LEFT in side view on an invisible chair. NO chair art. Each person isolated.
ROW 2: EXACTLY FOUR different standing customer characters, all full body seen from BEHIND looking directly UP SCREEN (backs towards viewer, no faces visible), back of head, back of jacket and shoes, standing neutral. Left to right: a man with short black hair, olive vest over cream shirt and brown pants; an elderly woman with grey bun wearing plum dress; a woman with long black hair wearing pale yellow dress, carrying a small handbag; a young man with messy brown hair and denim jacket, red backpack.
ROW 3 four individual food inventory icons: slice of strawberry cream layer cake with fresh berry on small white plate, white ceramic coffee cup with fern latte art on saucer, slice of dark chocolate cake with chocolate curls on plate, tall glass orange juice with straw and orange slice.
ROW 4 four individual food inventory icons: transparent brown boba milk tea cup with black pearls and straw, tall glass iced lemon tea with lemon and mint, espresso in small brick red ceramic demitasse with brown crema on red saucer, golden freshly baked croissant on cream plate.
Align to EXACT 4x4 grid. Every character and individual dish has its own cell.
```

### public/game/market-hall.webp

Nền siêu thị 3:2, hai lối đi ngang và ba lối đi dọc. Vị trí các kệ và quầy thu ngân được khai báo trong `marketMotion.ts`. Tạo bằng ImageGen tích hợp.

```text
Design an ORIGINAL playable game map of a large cheerful Chinese neighborhood supermarket as detailed handcrafted 16-bit pixel art. One full bleed 1536x1024 landscape image 3:2. Orthographic SNES RPG view from above, 3/4 overhead looking down towards the north wall so we see tops and fronts. ABSOLUTELY parallel vertical and horizontal tile grid, NO perspective, NO diagonal isometric. Vibrant crisp pixels, tidy clusters, dark chestnut outlines, visible stepped edges, sunbeams across large pale cream square floor tiles with soft apricot grout, mint green wainscoting, honey oak, hanging plants, touches of coral.
Precise level layout: EIGHT distinct stalls laid out in TWO straight rows of FOUR, with extra broad empty aisles suitable for walking. Top row across the back wall: four equal shops in a row with pretty colorful striped scalloped market awnings of different colors. Each has a big illustrated product icon on the awning, neatly stacked multilevel colorful goods below it, resting against shop windows looking onto sunlit trees outside. From far left to far right: GREEN vegetable stall with many crates of cabbages, carrots and tomatoes; ORANGE fruit stall full of bananas apples and tropical fruits; BLUE refrigerated dairy shop with eggs milk cartons and cheese; CORAL RED fresh butcher and fish counter full of meat trays and fish on ice. All top stalls end at 29% image height.
MIDDLE ROW y=48-63%: Exactly FOUR wide standalone low rectangular islands evenly spaced horizontally, each about 16% of image width, aligned below their corresponding top stall. From left to right: 1. island full of rice sacks, bread loaves and jars of golden oil; 2. island of condiments, brown soy sauce bottles with red tops, spice jars and sauces; 3. island of colorful drink bottles, soda, juice cans; 4. island of cleaning supplies, tissue packs, detergents and soaps. Uniformly sized and shaped. Clear generous gaps between them. Keep center vertical corridor clear floor the whole way through, and HUGE long horizontal aisle of uninterrupted empty tiled floor between the two rows AND another one below them.
Bottom edge, lowest 18%: only here at bottom right a charming jade cashier checkout with a POS screen, conveyor belt, paper bags and ONE smiling chibi woman employee in a green apron behind register. At bottom left a tidy nest of red shopping carts and a large potted plant. Empty entrance mat in bottom center. Leave substantial continuous open floor in front of everything. No people anywhere except the cashier, no players, no floating objects, NO numbers or text or letters anywhere, no interface elements, no labels, no signage except illustrated icons, no border. Every single shelf visible, do not crop away the floor. High craft and atmosphere, a beautiful welcoming game world.
```

### public/game/market-fresh.webp

25 mặt hàng mới, lưới 5 × 5 theo thứ tự `freshArt` trong `kitchen.ts`. Giữ nguyên vị trí của 58 mặt hàng cũ để tính giá và đọc lượt chơi đã lưu. Tạo bằng ImageGen tích hợp.

```text
One square sprite atlas. EXACT 5 columns x 5 rows rectangular grid, 25 cute detailed 16-bit RPG pixel art inventory icons, TRANSPARENT BACKGROUND. Each sprite is individually centered in its invisible equal-sized square cell, centers at 10%, 30%, 50%, 70%, 90% on both axes, margin of transparent space all around each object. Each sprite fills about 72% of one cell. Clean dark brown pixel outline, bright pastel colors, crisp highlights and selective shading, charming handheld pixel art farming game style, each object by itself. No captions, letters, labels, numbers, text, floor, frames, dividers or drop shadows. EXACT order left to right:
Row 1: orange carrot with green leaves, whole green cucumber with slices, cream carton of soy milk with soybean picture, tub of whipping cream with cream swirl, two pale blue duck eggs.
Row 2: silken white tofu block on a blue plate, flour sack with wheat picture, bundle of golden uncooked spaghetti noodles, bowl of oat flakes, nest of white rice noodles.
Row 3: raw pink chicken breast fillet, fresh orange salmon fillet, pair of red sausages, takeaway coffee cup, purple grape juice bottle.
Row 4: green coconut with drinking straw, glass of lemonade with lemon slice, turquoise tissue box, purple laundry detergent jug, yellow dish soap squeeze bottle.
Row 5: pink hand wash pump bottle, pepper grinder, dark sesame oil bottle with seeds, amber honey jar with little dipper, red ketchup squeeze bottle.
```

### public/game/market-dishes.webp

9 món ăn mới trên lưới 3 × 3, theo thứ tự công thức từ vị trí 16 trong `dishes`. Tạo bằng ImageGen tích hợp.

```text
A single square transparent sprite sheet for an original pixel-art cooking game. Nine separate 16-bit pixel art inventory icons on a precise invisible grid, EXACTLY 3 columns, 3 rows. Each icon is an entire single dish on a white plate with turquoise blue rim (or a bowl for soup), seen slightly from above, delicious cute chunky pixel clusters with rich colors, dark warm outline, bright highlights. Each dish centered in its invisible square cell, on centers at 16.67%, 50%, 83.33% both axes. Equal size, each fully visible with blank transparent space on all sides, each icon fills 80% of cell width, no overlap or clipping, no background, no words, frames, letters, numbers, props or drop shadows.
Row 1 left to right: golden fried rice dotted with bright orange diced carrot and egg; stir-fried cucumber slices with fluffy scrambled eggs; bowl of creamy oatmeal with honey drizzle.
Row 2 left to right: bowl of white rice noodles with sliced sausages and bok choy; stir fried chicken cubes with carrot and black pepper; seared salmon steak with butter and lemon slice.
Row 3 left to right: spaghetti with red tomato meat sauce; bowl of creamy mushroom soup with mushroom slices; silken white tofu cubes in soy sauce with sesame and green onions.
```

### Lối đi siêu thị cũ (`market-aisles.webp`, đã gỡ)

Nền siêu thị có lối đi ngang. Dùng imagegen tích hợp với nền gốc làm tham chiếu.

```text
Edit this supermarket background for better game walkability. Keep the same exact setting, children's book anime game background art, viewpoint, fluorescent lights and sunlit tiles, shelves, distant NPC shoppers and rich colors. The goal is a big empty SPACE FOR THE PLAYER to move around in the middle. Change the arrangement of the lower foreground shelf islands to leave a broad horizontal cross-aisle of empty peach tiled floor, running uninterrupted from the left to the right, all the way across the middle of the frame. The whole band from 39% to 65% of image height must be EMPTY tiled floor. Pull the camera higher so we can look down at the floor. Keep the existing wall displays, eggs & milk on the left, green veg and apple stands at the back, meat cooler and cash register on the right strictly in the UPPER 38% of the frame, shrink upper objects where necessary. Remove the posts across the checkout and move the man near the meat case back by the cooler. Only two low stocked foreground shelf islands in the lower corners. Shorten the shelves, their tops MUST start below 65% height. The low shelves with sauce jars and toiletries should be entirely at bottom left x=12-29%, and the low shelves with rice bags and yellow cooking oil bottles, soft drinks should be at bottom right x=68-84%. Keep the central vertical path clear from left x=30% to right x=67% through entire foreground. Keep all floor and walls connected and naturally perspectival, same camera axis. No protagonist, no cart, no foreground people, no text, no arrows, no HUD, no posts, no signs, no outlines. Wide 16:9 uninterrupted game background illustration.
```

### Chuyển động đẩy xe cũ (`market-walk.webp`, đã gỡ)

Ảnh 4 cột và 3 hàng, mỗi cột là một tư thế bước và mỗi hàng là một hướng. Dùng imagegen tích hợp với ảnh market-characters.webp làm tham chiếu.

```text
Create a transparent game walk-cycle sprite sheet for the shopper character from the attached game artwork. Use ONLY the woman on the LEFT with her shopping trolley as design reference. Do not include the employee. A precise rectangular 4-column x 3-row grid of 12 isolated full body action sprites. All four frames in each row show a consistent view of the SAME short chibi woman, a high dark brown ponytail, cream hoodie, blue jeans, white sneakers, beige backpack with red buckles, pushing the same SMALL silver supermarket trolley with a red handle, tiny packages inside and visible small wheels. Same sweet polished warm anime game art and detailed fine outlines. Camera elevated 20 degrees. Landscape 4:3 sheet, each cell square, equal invisible spacing, generous transparent gaps between cells. Entire figures with feet and full shopping trolley in every frame. No labels, no grid lines, no shadows or floor or decoration.
Top row: four frames from REAR facing AWAY from viewer, walking toward the upper right, three quarter REAR view with backpack and ponytail visible, pushing the cart forward as in reference.
Middle row: four frames strictly SIDE VIEW walking towards the RIGHT, hands pushing trolley in front to the right.
Bottom row: four frames seen from the FRONT walking TOWARD viewer, slightly to the right in a front three-quarter view, cute smiling brown eyes and bangs, trolley in foreground on the right.
Within each row animate the walking LEGS. Column 1 left foot forward and right heel raised behind. Column 2 passing pose both feet close together. Column 3 right foot forward left leg extended behind, sole raised. Column 4 passing pose other foot forward. Make the legs visibly different from frame to frame, cart and upper body stable. Match the height, baseline, scale and angle within every row. Three precise horizontal bands of FOUR sprites each, one view per row. Consistent character silhouette, uniform sprite sizes with each sprite plus cart centered in its square cell. Genuine transparent alpha background.
```

### public/game/nhat-tuyet-market.webp

Dùng imagegen tích hợp với hàng cuối của `public/game/nhat-tuyet.webp` làm mẫu cho gương mặt, mái tóc và trang phục Tiểu Tuyết. Bố cục và chuyển động dựa trên ảnh đẩy xe cũ. Mỗi hàng có 4 khung hình, lần lượt nhìn từ sau, bên cạnh và phía trước. Nhân viên siêu thị tiếp tục dùng `market-characters.webp`.

```text
Edit the second image, a game sprite atlas. Replace the shopper in ALL 12 frames with the SAME EXACT adult woman in the BOTTOM ROW of image 1. Image 1 bottom row is the ONLY source for her character identity, body proportions, clothing and warm, crisp pixel-art illustration style. Match her softly rounded face with open forehead, large gentle dark oval eyes, slightly rosy cheeks, tiny curved smile, and very distinctive full chestnut brown WAVY hair, side parted, tied at the NAPE with a tiny ivory tie in a big, loose, wavy LOW ponytail falling to the shoulder blades, round white pearl drop earrings. In every view she wears her rust burnt-orange ribbed KNIT CARDIGAN with sleeves and buttons, plain ivory crew-neck top underneath, charcoal navy straight wide ankle trousers, brown leather flats. The back of the cardigan is plain. Absolutely NO hoodie, no backpack, no sneakers, no jeans, no high ponytail, no bangs, no apron, no pajamas. Show this precise character pushing a shiny small red-handled wire metal shopping trolley with a few grocery packages and four small wheels. Keep image 1's charming retro 2D cozy RPG look, delicate dark brown pixel edges and warm hand-shaded pixel clusters. Keep the game shopper's large chibi head and small body.
Image 2 is layout and movement reference ONLY. Keep EXACTLY its 4:3 canvas and 4 columns by 3 rows of twelve SQUARE cells. In each invisible cell, center the shopper together with trolley, full-body from hair to shoes and full cart. Slightly elevated view. The same camera, placement, size, head height and wheel baseline for each frame in the same row. Leave at least 5 percent transparent margin inside each cell on all sides. Four poses per row: 1 left leg reaching forward, right foot behind with heel raised, 2 feet coming together at rest, 3 right leg forward, left foot trailing with heel raised, 4 feet passing close together on opposite leg. Make the two leg strides visibly alternate. Hands stay on the cart.
ROW ONE: 4 consecutive frames of three-quarter REAR view walking AWAY from us slightly to the RIGHT, show her LOW ponytail against the rust orange cardigan back, NO BAG. ROW TWO: 4 consecutive frames of SIDE profile walking RIGHT with trolley to the right. ROW THREE: 4 consecutive frames of three quarter FRONT view coming toward viewer slightly to right, with smiling face and earrings clearly visible, trolley to right in foreground.
Pure transparent alpha channel between and around the sprites, no shadows, no ground, no lettering, no grid lines, no additional characters.
```

### public/game/market-goods.webp

ImageGen tích hợp, tham chiếu phong cách từ `public/game/fruits.webp`. Ảnh trong suốt 4 cột × 4 hàng theo thứ tự `extraArt` trong `kitchen.ts`.

```text
Create a new transparent square game asset, one 4 by 4 sprite sheet, containing exactly 16 different colorful grocery item icons. Match the reference's cute pixel art, glossy pixel highlights, simple playful rounded shapes, rich saturated colors, warm dark brown pixel outlines and hand-shaded shadows. Reference for style only. Each item is unmistakable when seen very small. All items isolated on pure transparent alpha. No lettering, no numerals, no grid, no floor, no cast shadows. No extra objects. Very regular spacing. Four equal-width columns and four equal-height rows of SQUARE cells. Center each sprite on its cell center, icons fill about 78% of cell, leave a fully transparent margin around every sprite with absolutely no touching across cell boundaries. Strict exact order left to right:
Row 1: yellow green pear with brown stem and leaf; pink peach with a crease and a leaf; golden pineapple with green crown; plump yellow orange mango with green shading at stem and long leaf.
Row 2: bright pink dragon fruit sliced open to show white flesh and tiny black dots; one bright yellow lemon; a white and pink single serving yogurt cup with little strawberry picture and foil lid; yellow Swiss cheese wedge with holes.
Row 3: stick of pale yellow butter partly wrapped in silver foil; loaf of fresh golden brown bread with 3 diagonal cuts; one whole silvery blue fish; one curved orange shrimp with tail.
Row 4: clear green tea bottle with green cap and green leaf symbol; clear amber apple juice bottle with red apple picture; cloth sack brimming with white rice grains; red chili sauce jar with red chili pepper picture.
Every cell contains only the one specified object. Square atlas, 4 rows of 4 completely independent sprites.
```

### public/game/market-pantry.webp

ImageGen tích hợp, cùng ảnh tham chiếu. Ảnh trong suốt 5 cột × 4 hàng theo thứ tự `pantryArt` trong `kitchen.ts`.

```text
Create one transparent 5-column by 4-row sprite sheet, exactly 20 distinct single game item icons. Canvas width:height ratio 5:4, landscape. Style only from the reference: cute retro pixel art, chunky warm brown pixel outlines, glossy highlights, mouthwatering bright colors and detailed shading, very distinctive even at tiny size. Store inventory for a Mandarin learning game. Center each object in its own invisible square cell, about 75% of cell height, equal generous transparent padding between isolated items, no touching. No ground plane or cast shadows. No writing except single specified Chinese characters on condiment labels. No brand logos or typography or grid lines. No decoration. Strict order of 5 objects per row left to right:
Top row (meals) — 1 rectangular raw pork belly slab with distinctive horizontal pink and white fat layers, 2 small clear pink plastic bag of white sugar crystals with red label 糖, 3 tall slender clear bottle dark soy sauce with red cap and yellow label 酱, 4 small neat stack of round pale uncooked dumpling wrappers, 5 blue bowl of loose pink minced meat.
Second row — 1 whole upright napa cabbage, light green ruffled leaves with thick white stalks, 2 raw deep red beef steak white marbling, 3 orange spice seasoning sachet with red chili and star anise picture, 4 plump brown mushroom with cream stem, 5 light blue clear water bottle with blue cap.
Third row — 1 mint toothpaste tube, 2 blue toothbrush, 3 pink soap bar with bubbles, 4 white milk carton with blue gable top and black cow print spots, 5 glass of bright orange juice with orange slice.
Last row — 1 stack of folded turquoise bath towels, 2 purple pump shampoo bottle decorated with flower, 3 wooden hair comb with teeth, 4 short bulbous brown glass bottle of black vinegar with big cream paper label 醋 and gold cork, 5 clear takeaway cup of tan milk tea with dark tapioca pearls and fat straw.
Precisely FIVE icons horizontally and FOUR rows vertically on transparent alpha.
```

## Hình ảnh thành phố

Các ảnh dưới đây được tạo bằng ImageGen tích hợp và lưu trong `public/game`. Mỗi mục ghi đường dẫn và prompt đã dùng.

### public/game/town.webp

```text
One single contiguous full-bleed overhead pixel-art RPG game world map, landscape aspect ratio 3:2. Original cozy contemporary Chinese town in spring, inspired by charming classic 16-bit top-down farming RPG backgrounds. Orthographic, looking DOWN from very high, three-quarter top-down view, NO horizon, no sky, NO vanishing point, parallel roads, all same scale. Excellent crisp deliberate pixel clusters, visible hand placed square pixels, 2px dark outlines, joyful jade foliage with sunlit yellow tips, warm ivory paving, terracotta roofs, teal and peach trim, exquisite lively Chinese small-town atmosphere. A PLAYABLE town, open broad paths and intersections. Need a perfect 3-by-3 layout of nine small walkable neighborhood blocks in ONE map with roads connecting them, not panels. Include these UNIQUE landmarks, each with a distinctly clear front entrance facing DOWN toward the viewer, at these locations:
TOP ROW centered around y=16%: left x=17% ONE cozy two-story yellow house with a red pitched roof and flower garden, center x=50% ONE bright big supermarket with striped green canopy, produce crates, shopping cart sign and open glass doors, right x=83% ONE pink bubble tea shop with a very large bubble tea cup sign.
MIDDLE ROW y=45%: left x=17% open teal-roof BUS STOP shelter, bus stop pole and wooden benches among trees, center x=50% open town square with a lovely small circular blue fountain and gardens, right x=83% ONE two-story charming teal roof COFFEE SHOP with a big coffee cup sign, cream striped awning, sidewalk tables.
BOTTOM ROW y=77%: left x=17% ONE small empty storefront with closed blue rolling shutter, center x=50% a lush green park with cherry blossom trees and traditional Chinese red pavilion, right x=83% ONE Chinese noodle restaurant with traditional tiled roof, bright red lanterns and giant ramen bowl sign. All nine points of interest fully visible.
LAYOUT CRITICAL: Broad unobstructed LIGHT HONEY flagstone pedestrian paths running continuously across the entire image east-west right BELOW each row of buildings, past every front door (y=28%,55%,90%). TWO wide continuous vertical pedestrian streets at x=33% and x=67% connect ALL rows, with trees along edges. Between middle and bottom row a SINGLE narrow asphalt road running horizontally across ENTIRE image at y=62%, with yellow dashed center line and white zebra crossings at both pedestrian intersections. Keep pavement clear, no obstacles on walking paths. Crisp contrast between paths and obstacles. All houses much smaller than blocks; plenty of walkable area. Abundant lush street trees, hedges, Chinese red lanterns, little flower beds, bicycles and traditional stone details set along outer edges or behind houses. Frame edges with a continuous belt of lush green trees. High detail but readable silhouettes. No people, NO vehicles on streets, no arrows, no UI, no text, absolutely no words or lettering, labels or numbers, no frame or grid lines, no vignette. This is one seamless top-down game level.
```

### public/game/nhat-tuyet-street.webp

```text
Create a transparent walking sprite sheet for the EXACT SAME adult woman character in the BOTTOM ROW of the reference. This is a game locomotion asset, not a poster. Match the bottom row closely in face, proportions, hairstyle and charming finely detailed pixel illustration style. Full soft chestnut brown WAVY hair tied LOW with a tiny ivory tie at the nape in a loose wavy low ponytail falling to the shoulder blades, side part, round white pearl earrings, big gentle eyes, rust orange ribbed knit cardigan with sleeves and buttons, under it a plain ivory crew-neck top, dark navy wide ankle trousers and brown leather flats. No bags, no other items in her hands, no pajamas. Plain back of cardigan. Clean warm dark brown pixel outlines.
Strictly rectangular landscape 4:3 canvas. Invisible grid of FOUR columns by THREE rows, 12 evenly spaced full body poses of same exact character. Each cell is a SQUARE with one person centered vertically and horizontally within it. Consistent character height and foot baseline within each row. Empty transparent margin on all four sides of every figure. No grid lines, no shadows, no ground, no text.
TOP ROW of 4: Directly from BEHIND her as she walks AWAY toward top of image. Show her back and LOW ponytail, no face. All four poses MUST face directly away.
MIDDLE ROW of 4: strict side view walking to the viewer's RIGHT, in profile showing her face.
BOTTOM ROW of 4: front view walking straight toward the camera, seeing her smiling face.
In each row the FOUR poses are four distinct walking animation frames: Column 1 LEFT leg forward with right heel lifted backward, RIGHT ARM swinging forward. Column 2 BOTH FEET close side by side, standing stationary, arms resting at sides, feet flat. Column 3 RIGHT leg forward with left heel lifted backward, LEFT ARM swinging forward. Column 4 legs passing pose, knee slightly lifted. Show contrasting leg stride and arms changing in each frame. Small chibi body about 3 heads tall in proportion, large head. SAME subject across all rows. Crisp true transparent alpha between figures, generous space between rows.
```

### public/game/cafe-corner.webp

```text
Create ONE new original background painting for the NEXT location in this pixel art life game. Landscape 3:2 full bleed. Match the supplied art's particular small pixel clusters, delicate dark outlines, lively sense of light and color, flower boxes, sunny morning and old Shanghai details. Different location, not a copy of it. This is the inviting corner by our destination cafe. The camera looks over a pretty open cobblestone pedestrian plaza at a FORK in the paths. Two narrower pedestrian paths fork left and right beyond a sunny little tree planter or ornate town clock in the middle distance. Very clear walkable foreground on one continuous plane, a broad paving of warm light stone flags and delicate blue shadows across the bottom 40 percent, running into the open street turning to viewer's right in front of the cafe. No roads, water, cars or zebra markings.
RIGHT: a picturesque two-story warm ochre brick corner COFFEE SHOP, the most inviting part of the image. Large cream and teal green striped canopy, warm wood frames, light glowing amber through the windows, outdoor chairs and tiny cafe table against its wall, terracotta pots of hydrangeas, painted hanging coffee cup symbol and a legible dark walnut wood sign above the awning with exactly these three large simplified Chinese characters 咖啡店 in warm ivory. LEFT: a smaller charming light-colored pink and aqua BUBBLE TEA STORE with a round hanging bubble tea cup symbol, windows and pretty blush awning and an authentic shop sign in clear Chinese with exactly 饮品店. Frame the upper edges with the fresh greenery of two lush plane trees, ornate iron street lamps, hanging baskets and old French concession shutters and balconies. Bright blue sky and soft cotton clouds over distinctive receding rooftops of little shops in the distance with hints of the tall city skyline. Small birds dotting the sky. Nice variety in silhouette, asparagus greens and turquoise contrasting with peach architecture. Keep ALL characters out of the foreground, on both sides as well as the center. A couple of TINY distant residents only deep down the street, in the background. The main character and shopkeeper are placed by our game. No frames, no text except the shop names 咖啡店 and 饮品店, no logo, no UI. Clear open ground starting at y60%, uninterrupted from left to right. Detailed and charming even at 600x400 resolution.
```

## Hình ảnh trong nhà

### public/game/home.webp

Đã tạo bằng ImageGen tích hợp, chỉnh đường đi bằng ImageGen rồi chuyển sang WebP 1536 × 1024. Hai ảnh trong tài liệu được chụp từ game.

#### Prompt gốc

```text
Create one beautiful original 3:2 landscape game background, edge to edge detailed top-down pixel art, a traversable cozy Chinese home interior. Authentic 16-bit farming RPG look with crisp hand-placed square pixel clusters, rich colors, dark brown outlines and bright late-morning sun. STRICT orthographic THREE QUARTER TOP DOWN camera from above, north up, straight horizontal walls, vertical side walls, NO diagonal isometric angles or perspective. One connected rectangular house, entire floor visible, NO people, NO character, absolutely no text or UI, no icons, no signs. Four large furnished rooms in a 2x2 floor plan all at the same scale, wall along the top of each room, short cutaway side walls, entire house fills canvas. About 50% of EACH room must be open uninterrupted clear walkable floor. Doors are just large OPEN GAPS IN WALLS, never closed, clearly visible paths between adjacent rooms. The dividing wall at x50% has a very wide open passage halfway down each row, so a character can walk LEFT-RIGHT. The horizontal wall at y50% has a wide gap at x37% and a matching gap x63%, so the player can walk UP-DOWN. Ensure there is no furniture in passages.
Top LEFT bedroom, warm peach wall panels, honey wood floors, sunny window with billowing pale orange curtains looking out to trees, charming wooden double bed with a teal quilt and two white pillows against the top left wall, a pair of pink slippers on the floor beside the bed, a bedside cabinet with a yellow lamp and a little red analog alarm clock, and a tall warm wood wardrobe on the right side of the back wall. Small potted plant with trailing leaves, round woven rug on floor.
Top RIGHT bathroom, fresh mint jade and ivory tile floor, white sink vanity with oval mirror against rear wall, toothbrush in a cup and toothpaste beside it, hanging coral towels, a white bathtub with brass shower fixture along the far right wall, three distinct pastel blue, pink and yellow bottles and bath sponge near the bathtub, open floor.
Bottom LEFT living room, sunny warm wooden floors. A cozy sage GREEN sofa with golden cushions on the LEFT, coffee table with a couple of books and dark smartphone on an ochre rug, a television on wood console against the back wall, a wastebasket, bookshelves, a red Chinese knot tassel on wall, indoor leafy green plants framing corners. Large clear walkway to a FRONT EXIT to the street at bottom edge of living room, a red doormat centered at x37%, with an opening at the bottom to the outside.
Bottom RIGHT kitchen and dining, cream patterned tiles. Along the back and right walls pale turquoise refrigerator, long teal and warm wood counters with sink, a metal cooking pot on stove, cutting board with a knife and vegetables. A small dining table in the lower right with two wooden chairs and clearly drawn rice bowl, plate, chopsticks and spoon. Leave left half of kitchen open floor.
Small decorative potted plants, tactile warm wood details, lived in but tidy and uncluttered, soft golden shafts of light on floors. An inviting readable game map at all scales. NO borders around image, no margins, no sky, NO black void. One continuous unified map, NOT four separate panels, no captions.
```

#### Prompt chỉnh lối thông giữa các phòng

```text
Edit this exact game map. Fix just TWO missing doors between the upper and lower rooms. The rooms are connected by VERTICAL WALKWAYS made of FLOOR. Keep the general look, scale, exposure, pixel art, frame, size, furniture and room locations exactly as in the original. There should be TWO wide corridors going vertically (north-south) through the middle wall, leading onto visibly open floor in the rooms below.
1. Bottom left room: remove the bookshelf to the RIGHT of the TV. REPLACE THE ENTIRE PART BETWEEN THE TV AND VERTICAL CENTER WALL with a continuous walkable corridor of warm wooden FLOOR, all the way from bedroom wood floor down into living room. Remove wall in that strip too. Make the existing wall gap align to that opening. The TV is now to the left of the passage.
2. Bottom right room: open a direct clear vertical walkable FLOOR path through the kitchen from bathroom above. Place the refrigerator to the RIGHT of this path, just left of sink, and move the wall opening toward the left, next to the center wall. The top of the kitchen directly above this open path MUST BE FLOOR TILES as well. Remove the plant (left of the fridge) if needed. Keep sink, stove with pot, cutting board with vegetables, knife, table.
These two new paths are in the two long vertical strips immediately flanking the center divider, between x=590 to 742 pixels and x=795 to 935 pixels, y=415 to 724. Both must show continuous empty floor between top half of house and bottom half, OPEN to the floor above. No doors, steps, or obstructions in these corridors, NO text. Keep other two side-to-side wall openings. Full 3:2 scene.
```

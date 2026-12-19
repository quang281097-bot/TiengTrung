# Thành phố DoDo · Tài liệu bàn giao

Cập nhật ngày 19 tháng 12 năm 2026. Mục **Game** mở thẳng `/game/thanh-pho-dodo`. Cả `/game` và đường dẫn hành trình đã ngừng hoạt động đều chuyển đến đây. Tiểu Tuyết là nhân vật chính. Cú Dodo đứng bên trái cửa nhà, giao nhiệm vụ và lưu kỷ niệm vào Sách đỏ.

## Mục tiêu thiết kế

Người mới học tiếng Trung nghe một yêu cầu, tìm đúng người hoặc vật, rồi hành động trong thành phố. Khi gặp một câu mới, người chơi có thể nghe lại, xem chữ Hán, pinyin và nghĩa tiếng Việt. Mỗi chương đưa từ đã học vào tình huống khác. Ưu tiên câu ngắn và phản hồi cụ thể khi chọn sai.

- [Hướng dẫn chơi và nội dung hiện có](docs/chinese-life.md)
- [Mười chương, mức XP, hội thoại và phần thưởng](docs/dodo-nhiem-vu-1-10.md)
- [Lộ trình phát triển và cách thử với người học](docs/dodo-lo-trinh-phat-trien.md). Tài liệu này gồm cả đề xuất cho các đợt sau.

## Lịch và ca làm

Chạm đồng hồ để xem lịch. Ngày 1 là thứ Hai. `life/career.ts` xếp ca 08:00–12:00 hoặc 13:00–17:00 khi tạo ngày và lưu vào `today.shift`. Cuối tuần nghỉ. Thời gian của ca tăng theo số khách đã phục vụ. Ca chiều kiểm tra `today.lunch`. Đến muộn bị trừ XP một lần lúc nhận ca. Xem [hướng dẫn sinh hoạt](docs/chinese-life.md#nhịp-sinh-hoạt).

Các nhiệm vụ có `shift` dùng chung quầy cà phê. Có thể ghim từ điện thoại và trả lời tại quầy giữa các lượt khách. Chương 6 cũng dùng quầy. Ngoài phố, nút **Đi tới ghim** chạy theo đường đã chọn, chờ đèn xanh và cho phép dừng giữa đường.

## Phố kể chuyện

Khi bật tiếng, điện thoại tự đọc câu tiếng Trung lúc mở nhiệm vụ và khi chuyển bước. Trong thử thách, nhấn **R** để nghe lại. Dùng số để chọn nhanh hoặc di chuyển giữa các đáp án bằng **WASD** hay phím mũi tên rồi nhấn **Enter**. Dùng **Backspace** để xóa và **E** để gửi câu đã ghép.

`sceneSeconds` trong `adventures.ts` quy định thời lượng mỗi lượt. Câu hỏi có 20 giây, câu đố có 30 giây, ghép câu có 20 giây cộng 4 giây cho mỗi mảnh. `TimedRound` chỉ chạy khi có thể trả lời, dừng khi nghe hoặc ẩn trang. Hết giờ cho phép thử lại bước đó, giữ tiến độ trong bản lưu. Siêu thị và ca làm vẫn dùng đồng hồ của `useGameSession`.

Mở **Điện thoại** trên bản đồ bằng nút chuông bên trái, phím **P** hoặc liên kết trong bảng của Dodo. Gặp bà Lâm, ghép manh mối để tìm Tuyết Cầu và chọn người giúp mình. Sau khi đưa mèo về, bạn nhận 350 XP, ¥30, 10 điểm thân thiết, lời mời ăn cơm và quyền nhận nuôi Mướp trong mục **Nhà**.

| Mục | Nội dung |
| --- | --- |
| Chuyện phố | 10 tuyến truyện, mỗi cấp mở một tuyến gồm ba nhiệm vụ nối tiếp. Mỗi lựa chọn ở ngã rẽ có thử thách và lời kết riêng. |
| Hàng xóm | 50 việc cho 43 cư dân. Bảy việc tiếp theo cần ít nhất 10 điểm thân thiết với người gửi. |
| Hôm nay | Mỗi ngày có ba việc trong bộ 30 việc luân phiên. Sáu nhiệm vụ thường nhật cũ vẫn ở bảng Dodo. |
| Bất ngờ | 30 sự kiện. Tin nhắn thay đổi theo ngày, mưa, tuyết và buổi tối từ 19 giờ. Chuyển đến tối trước khi nhận ca sẽ bỏ lỡ ca hôm đó. |
| Bí mật | 15 thành tựu có gợi ý để mở nhiệm vụ. Mười thành tựu đầu gắn với đoạn kết của từng tuyến truyện. |

Mười nhiệm vụ đầu diễn ra trên đoạn phố từ chỗ Tiểu Phi qua nhà tới siêu thị, phía trên quảng trường. Khi tìm Tuyết Cầu, lần lượt gặp bà Lâm, bác Ngô, Tiểu Lan và Tiểu Châu, tìm mèo trước siêu thị rồi quay lại báo tin cho bà. Cả hai cách dụ mèo đều thực hiện ngay tại đó. Các việc ngoài phố có thể làm ngay trước cửa dù chưa đủ cấp vào tiệm. Đơn của khách cà phê cần vào ca.

Chọn **Nhận nhiệm vụ → Xem trên bản đồ**. Chấm xanh chỉ vị trí hiện tại, ghim vàng chỉ nơi cần đến. Xem đường vàng trên bản đồ tổng rồi đóng bản đồ và tự đi bằng cần ảo, WASD hoặc phím mũi tên. Nhấn **M** để xem lại đường đi. Tới nơi, nhấn **E** hoặc chạm nút nhiệm vụ, rồi chạm dòng chữ Hán để nghe lại. Xem manh mối và tiếp tục việc tạm gác trong **Túi đồ**. Bước cuối tự cộng thưởng. Những việc nhận từ trước giữ tiến độ qua đêm.

Mỗi ngày trong game có thể gọi, tặng quà hoặc nhận một lời mời gặp mặt cho mỗi cư dân. Các mốc thân thiết là 0, 10, 20, 35 và 50. Từ bậc Bạn bè có thể gặp ở công viên, bậc Bạn thân tại tiệm trà và bậc Tri kỷ tại nhà hát. Vào **Nhà** trong điện thoại để nhận nuôi Mướp, mua hoặc cất đồ trang trí và thay áo. Về nhà trên bản đồ để xem đồ đã đặt.

Dữ liệu nằm trong trường tùy chọn `dodoLife` của bản lưu thành phố. Giữ ổn định mã nhiệm vụ và thứ tự cảnh đã phát hành. Các nhóm việc phụ dùng số thứ tự trong `neighborhood.ts`, cần thêm các dòng mới ở cuối nhóm. Chạy `node --test scripts/city-life.test.cjs` để kiểm tra các tuyến, bản lưu, điểm thưởng, điều kiện kết bạn và cả hai nhánh lựa chọn.

## Chiếc bàn bên cửa sổ

Tiểu Tuyết hứa dành một bàn cạnh cửa sổ cho bà Lâm. Mỗi chương yêu cầu đủ cấp và đã nhận thưởng chương trước. Gặp Dodo để nhận việc, ghim mục tiêu, chọn **Xem trên bản đồ**, sau đó quay lại nhận thưởng một lần.

| Cấp | Việc cần làm | Tiếng Trung thực hành |
| --- | --- | --- |
| 1 | Chào bà Lâm và tìm quán cà phê | Chào hỏi và địa điểm |
| 2 | Hoàn thành ca làm đầu tiên | Nghe gọi món, giá và tiền thối |
| 3 | Mua đúng 6 loại quả, thanh toán và cất vào tủ lạnh | Tên quả, số lượng và lượng từ |
| 4 | Đi xe đạp và chọn hoa cho bà | Hỏi người nhận quà, tên hoa |
| 5 | Hẹn Tiểu Mỹ tại quán nước | Thời gian và điểm hẹn |
| 6 | Sửa phiếu gọi món | Độ ngọt, ít đá và bỏ đá |
| 7 | Gặp An Na gần nhà, tích ¥500 | Gửi tiền và số đếm |
| 8 | Thi lên quản lý C5 và hoàn thành ca trực | Phân công và xử lý yêu cầu |
| 9 | Chuẩn bị mở quán qua sáu bước | Thuê mặt bằng, mua sắm và tuyển người |
| 10 | Đón bà Lâm ở bàn số một, bán đơn đầu và tính lãi | Mời khách, doanh thu và chi phí |

Cấp theo XP và chức vụ C1–C6 là hai hệ thống riêng. Cấp 2 mở ở 200 XP, cấp 3 ở 600 XP và cấp 10 ở 22.500 XP. Sáu nhiệm vụ hằng ngày gồm Trong nhà, Hàng xóm, Dạo phố, Hội thoại, Giỏ quả và Ghé tiệm, tổng thưởng 720 XP. Luyện tập có 20 tình huống theo 10 chủ đề, ôn lỗi và thu âm để tự nghe. Siêu thị có 103 mặt hàng ở 8 quầy với 18 loại quả. Giỏ luyện mở từ cấp 1. Siêu thị chính mở ở cấp 3. Giữ nguyên danh sách khi nghe lại, tải lại trang hoặc đổi chế độ luyện.

## Bản đồ và mùa lễ hội

- Thế giới 6144 × 6144 theo tọa độ game. Bốn khu có tổng cộng 36 cửa và 43 cư dân. Khu nhà ở tây bắc, Phố Đông ở đông bắc, Học khu ở tây nam, Phố cổ ở đông nam. Mỗi khu dùng khung 3072 × 2048, gấp đôi chiều ngang và chiều dọc cũ.
- Quảng trường ở giữa có diện tích bằng bốn khu cũ cộng lại. Hai vườn hoa nối đường bắc và nam. Nhà và cửa hàng ngoài phố hiển thị ở 80% chiều rộng và chiều cao của bản Giáng sinh đầu tiên. Dùng `buildingScale` trong `districts.ts` và `DistrictArt.tsx` để đổi kích thước từng lô theo vị trí cửa. Giữ kích thước nhân vật, lòng đường và đài phun nước khi đổi tỷ lệ nhà. Giữ cây theo cụm nhỏ ở mép đường, tránh che người và cửa.
- Mỗi cặp khu phía bắc và phía nam dùng một mặt đường liên tục trong `DistrictArt.tsx`. Vạch sang đường, đèn và xe buýt lấy vị trí từ `roads` trong `districts.ts`. Các hình chữ nhật `links` chỉ phục vụ tìm đường và va chạm. Vẽ chúng lên bản đồ sẽ tạo vệt xám cắt ngang phố.
- `crossings.ts` dùng cùng chu kỳ 12 giây với đèn trên bản đồ. Cảnh báo hiện ở hai đầu vạch. Bước xuống đường lúc đèn đỏ bị phạt ¥5 một lần. Tiền dành cho đơn hàng và quỹ dự phòng được giữ lại. Phần phạt còn thiếu sẽ trừ vào khoản thu tiếp theo.
- `fronts.ts` lưu đường viền từng mặt tiền theo tọa độ ảnh gốc. Chỉnh cây ven đường trong `streetTrees` ở `StreetTrees.tsx`. Mỗi cây có tọa độ gốc trong khu, kích thước và vị trí trước hoặc sau nhà. Khi dịch cây, kiểm tra cả bề rộng gốc và chậu để giữ lối đi thông thoáng.
- Đối chiếu [Nhà và Siêu thị](docs/dodo-nha-sieu-thi.webp) cùng lối giữa Quán nước và Tiệm bánh vào [mùa đông](docs/dodo-quan-nuoc-tiem-banh.webp) và [mùa thường](docs/dodo-quan-nuoc-tiem-banh-thuong.webp). Gạch lát phải liền mạch qua ranh giới hai khu.
- [Lối đi giữa quán cà phê và tiệm quần áo](docs/dodo-pho-ca-phe.webp) có cây ở sát mép ảnh gốc. `FashionFront` dùng cụm cây nguyên vẹn bên phải cho cả hai bên, giữ riêng hai tủ kính. Tiệm lùi 80 đơn vị theo `fashionSetback`. Khi thay ảnh hoặc đổi vị trí, kiểm tra cả hai mùa, lối đi sau mái và vỉa hè từ quán cà phê đến rạp phim.
- Chọn **Vào thành phố → 🎄 Cây thông** để xem đường đến cây thông. Chạm **圣诞快乐！** để nghe lời chúc. Mở **Địa điểm → Quảng trường** để nghe **圣诞树** hoặc **喷泉**. Dùng **Cài đặt → Giáng sinh** hoặc công tắc trong **Địa điểm** để đổi mùa trên cùng bản đồ.
- Bản Giáng sinh bật mặc định khi thiết bị chưa chọn mùa. `dodo:season` trong localStorage lưu lựa chọn riêng. Tuyết rơi ngoài trời, dừng khi ẩn trang và đứng yên khi hệ thống yêu cầu giảm chuyển động. Đổi mùa giữ nguyên ngày, thời tiết đã lưu, nhiệm vụ và ví.
- Trước khi áp dụng thay đổi lớn về kiến trúc, chuẩn bị ảnh mẫu để người dùng duyệt. Giữ ảnh mùa thường và mùa đông cùng bố cục. Các ảnh dưới `public/game/dodo-*.webp` dùng cho bản đồ chính, bản đồ nhỏ và màn chọn địa điểm.

## Mã nguồn cần đọc

Các đường dẫn bên dưới tính từ `src/app/game/`.

| Thành phần | Tệp |
| --- | --- |
| Màn hình, phiên chơi và chọn mùa | `thanh-pho-dodo/DoDoGame.tsx`, `CityMenu.tsx`, `Snowfall.tsx` |
| Luật tiến độ, lệnh và khôi phục | `thanh-pho-dodo/cityGame.ts`, `interactions.ts`, `life/useGameSession.tsx` |
| Bản đồ và điều hướng | `thanh-pho-dodo/districts.ts`, `DistrictArt.tsx`, `life/City.tsx`, `City.module.css`, `WalkView.tsx`, `useMapWalk.ts`, `walkMap.ts` |
| Cư dân, nhiệm vụ ngày, luyện nghe tại cửa | `thanh-pho-dodo/residents.ts`, `quests.ts`, `visits.ts`, `DodoBoard.tsx` |
| Cốt truyện và Sách đỏ | `thanh-pho-dodo/windowStory.ts`, `storyPages.ts`, `StoryBook.tsx` |
| Luyện tập và đơn mua sắm | `thanh-pho-dodo/cityStudy.ts`, `practiceCards.ts`, `StudyPanel.tsx`, `fruitOrder.ts`, `life/kitchen.ts`, `Market.tsx`, `MarketShop.tsx` |

DoDo dùng khóa `dodo-city:v1:<player>` và API `/api/game/dodo/progress`. Khách lưu trên trình duyệt. Tài khoản đồng bộ qua `life/progress.ts`. Giữ ổn định `resident.key` và thứ tự cư dân vì bản lưu cũ dùng hoành độ ban đầu làm mã. Tọa độ hiển thị có thể thay đổi độc lập.

## Kiểm tra khi tiếp quản

1. Xem `git status --short` để nhận diện thay đổi đang làm. Dùng `npm run dev` và mở `/game/thanh-pho-dodo`.
2. Chạy `npm run test:game` và `npm run build`. Kiểm tra đường từ tất cả các cửa tới Dodo và quảng trường, vị trí cư dân, đơn 6 loại quả và việc nhận thưởng sau khi mở lại.
3. Thử WASD, phím mũi tên, cần cảm ứng, phím M và E. Kiểm tra nhân vật vẫn đứng yên khi mở, đóng gợi ý từ Dodo, điện thoại, sơ đồ nhà hoặc chạm vào đường và sàn trống. Đổi mùa ở cả hai màn hình. Xem độ rõ của nhân vật và biển hiệu ở điện thoại lẫn máy tính. Kiểm tra lại ảnh, vạch qua đường và vùng va chạm nếu thay nền.
4. Dự án Vercel liên kết là `chinese-learning-learner`. Sau khi phát hành, kiểm tra trang game và tài nguyên bằng tên miền chính. Không đưa tệp môi trường cục bộ hoặc thay đổi dở dang của phần khác vào bản phát hành.

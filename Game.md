# Thành phố DoDo · Tài liệu bàn giao

Cập nhật ngày 17 tháng 12 năm 2026. Mở game ở `/game/thanh-pho-dodo`. Tiểu Tuyết là nhân vật chính. Cú Dodo đứng bên trái cửa nhà, giao nhiệm vụ và lưu kỷ niệm vào Sách đỏ.

## Mục tiêu thiết kế

Người mới học tiếng Trung nghe một yêu cầu, tìm đúng người hoặc vật, rồi hành động trong thành phố. Khi gặp một câu mới, người chơi có thể nghe lại, xem chữ Hán, pinyin và nghĩa tiếng Việt. Mỗi chương đưa từ đã học vào tình huống khác. Ưu tiên câu ngắn và phản hồi cụ thể khi chọn sai.

- [Hướng dẫn chơi và nội dung hiện có](docs/chinese-life.md)
- [Mười chương, mức XP, hội thoại và phần thưởng](docs/dodo-nhiem-vu-1-10.md)
- [Lộ trình phát triển và cách thử với người học](docs/dodo-lo-trinh-phat-trien.md). Tài liệu này gồm cả đề xuất cho các đợt sau.

## Chiếc bàn bên cửa sổ

Tiểu Tuyết hứa dành một bàn cạnh cửa sổ cho bà Lâm. Mỗi chương yêu cầu đủ cấp và đã nhận thưởng chương trước. Gặp Dodo để nhận việc, ghim mục tiêu, dùng **Chỉ đường**, sau đó quay lại nhận thưởng một lần.

| Cấp | Việc cần làm | Tiếng Trung thực hành |
| --- | --- | --- |
| 1 | Chào bà Lâm và tìm quán cà phê | Chào hỏi và địa điểm |
| 2 | Hoàn thành ca làm đầu tiên | Nghe gọi món, giá và tiền thối |
| 3 | Mua đúng 6 loại quả, thanh toán và cất vào tủ lạnh | Tên quả, số lượng và lượng từ |
| 4 | Đi xe đạp và chọn hoa cho bà | Hỏi người nhận quà, tên hoa |
| 5 | Hẹn Tiểu Mỹ tại quán nước | Thời gian và điểm hẹn |
| 6 | Sửa phiếu gọi món | Độ ngọt, ít đá và bỏ đá |
| 7 | Ghé ngân hàng, tích ¥500 | Gửi tiền và số đếm |
| 8 | Thi lên quản lý C5 và hoàn thành ca trực | Phân công và xử lý yêu cầu |
| 9 | Chuẩn bị mở quán qua sáu bước | Thuê mặt bằng, mua sắm và tuyển người |
| 10 | Đón bà Lâm ở bàn số một, bán đơn đầu và tính lãi | Mời khách, doanh thu và chi phí |

Cấp theo XP và chức vụ C1–C6 là hai hệ thống riêng. Nhiệm vụ hằng ngày gồm Trong nhà, Hàng xóm và Dạo phố. Luyện tập có 20 tình huống theo 10 chủ đề, ôn lỗi và thu âm để tự nghe. Siêu thị có 103 mặt hàng ở 8 quầy với 18 loại quả. Giỏ luyện mở từ cấp 1. Siêu thị chính mở ở cấp 3. Giữ nguyên danh sách khi nghe lại, tải lại trang hoặc đổi chế độ luyện.

## Bản đồ và mùa lễ hội

- Thế giới 6144 × 6144 theo tọa độ game. Bốn khu có tổng cộng 36 cửa và 43 cư dân. Khu nhà ở tây bắc, Phố Đông ở đông bắc, Học khu ở tây nam, Phố cổ ở đông nam. Mỗi khu dùng khung 3072 × 2048, gấp đôi chiều ngang và chiều dọc cũ.
- Quảng trường ở giữa có diện tích bằng bốn khu cũ cộng lại. Hai vườn hoa nối đường bắc và nam. Nhà và cửa hàng ngoài phố hiển thị ở 80% chiều rộng và chiều cao của bản Giáng sinh đầu tiên. Dùng `buildingScale` trong `districts.ts` và `DistrictArt.tsx` để đổi kích thước từng lô theo vị trí cửa. Giữ kích thước nhân vật, lòng đường và đài phun nước khi đổi tỷ lệ nhà. Giữ cây theo cụm nhỏ ở mép đường, tránh che người và cửa.
- Mỗi cặp khu phía bắc và phía nam dùng một mặt đường liên tục trong `DistrictArt.tsx`. Vạch sang đường, đèn và xe buýt lấy vị trí từ `roads` trong `districts.ts`. Các hình chữ nhật `links` chỉ phục vụ tìm đường và va chạm. Vẽ chúng lên bản đồ sẽ tạo vệt xám cắt ngang phố.
- `fronts.ts` lưu đường viền từng mặt tiền theo tọa độ ảnh gốc. Chỉnh cây ven đường trong `streetTrees` ở `StreetTrees.tsx`. Mỗi cây có tọa độ gốc trong khu, kích thước và vị trí trước hoặc sau nhà. Khi dịch cây, kiểm tra cả bề rộng gốc và chậu để giữ lối đi thông thoáng.
- Đối chiếu [Nhà và Siêu thị](docs/dodo-nha-sieu-thi.webp) cùng lối giữa Quán nước và Tiệm bánh vào [mùa đông](docs/dodo-quan-nuoc-tiem-banh.webp) và [mùa thường](docs/dodo-quan-nuoc-tiem-banh-thuong.webp). Gạch lát phải liền mạch qua ranh giới hai khu.
- [Lối đi giữa quán cà phê và tiệm quần áo](docs/dodo-pho-ca-phe.webp) có cây ở sát mép ảnh gốc. `FashionFront` dùng cụm cây nguyên vẹn bên phải cho cả hai bên, giữ riêng hai tủ kính. Tiệm lùi 80 đơn vị theo `fashionSetback`. Khi thay ảnh hoặc đổi vị trí, kiểm tra cả hai mùa, lối đi sau mái và vỉa hè từ quán cà phê đến rạp phim.
- Chọn **Vào thành phố → 🎄 Cây thông** để đi tới cây thông. Chạm **圣诞快乐！** để nghe lời chúc. Mở **Địa điểm → Quảng trường** để nghe **圣诞树** hoặc **喷泉**. Dùng **Cài đặt → Giáng sinh** hoặc công tắc trong **Địa điểm** để đổi mùa trên cùng bản đồ.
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

DoDo dùng mã game `dodo`, khóa `dodo-city:v1:<player>` và API `/api/game/dodo/progress`. Khách lưu trên trình duyệt. Tài khoản đồng bộ theo cơ chế của `life/progress.ts`. Giữ ổn định `resident.key` và thứ tự cư dân vì bản lưu cũ dùng hoành độ ban đầu làm mã. Tọa độ hiển thị có thể thay đổi độc lập. `life/cityMotion.ts` phục vụ trò Cuộc đời tiếng Trung. Khi sửa mã dùng chung, kiểm tra cả hai game.

## Kiểm tra khi tiếp quản

1. Xem `git status --short` để nhận diện thay đổi đang làm. Dùng `npm run dev` và mở `/game/thanh-pho-dodo`.
2. Chạy `npm run test:game` và `npm run build`. Kiểm tra đường từ tất cả các cửa tới Dodo và quảng trường, vị trí cư dân, đơn 6 loại quả và việc nhận thưởng sau khi mở lại.
3. Thử WASD, phím mũi tên, cần cảm ứng, phím M và E. Kiểm tra nhân vật vẫn đứng yên khi chạm vào đường hoặc sàn trống. Đổi mùa ở cả hai màn hình. Xem độ rõ của nhân vật và biển hiệu ở điện thoại lẫn máy tính. Kiểm tra lại ảnh, vạch qua đường và vùng va chạm nếu thay nền.
4. Dự án Vercel liên kết là `chinese-learning-learner`. Sau khi phát hành, kiểm tra trang game và tài nguyên bằng tên miền chính. Không đưa tệp môi trường cục bộ hoặc thay đổi dở dang của phần khác vào bản phát hành.

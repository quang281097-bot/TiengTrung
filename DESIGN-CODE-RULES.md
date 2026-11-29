# Quy tắc thiết kế và code

Tài liệu này ghi lại các quy tắc giao diện và code cho dự án DoDo để các thay đổi sau giữ được trải nghiệm nhất quán.

## Giao diện

- Dùng bảng màu chung của dự án: đỏ đô `#700900` làm màu chủ đạo, vàng kim `#F5CE76` làm màu nhấn, kem ngà `#FFF1D5` cho nền ấm; dùng trắng cho bề mặt nội dung.
- Giữ màu chữ nâu đậm/than có tương phản rõ trên nền sáng. Không phủ một màu mạnh lên toàn bộ bề mặt.
- Phân cấp thị giác rõ: tiêu đề, nội dung, thông tin phụ và trạng thái phải dễ phân biệt.
- Mặc định toàn bộ chữ tiếng Trung (chữ Hán) trên hệ thống dùng font chữ viết tay Khải thư (`DoDo KaiTi` / `KaiTi` qua biến `--font-hanzi`), giao diện tiếng Việt dùng `Be Vietnam Pro` (`--dodo-font`).
- Mọi style hiển thị chữ Hán dùng chung biến `--font-hanzi`.
- Chữ Hán phải hiển thị rõ nét, chuẩn bút pháp Khải thư trên nền sáng; giữ `DoDo KaiTi` đứng đầu danh sách `--font-hanzi`.
- Không để tên dài hoặc nội dung phụ làm vỡ thẻ; dùng xuống dòng, co giãn hoặc dấu ba chấm phù hợp.
- Nút biểu tượng phải có tên truy cập được (`aria-label`) và tooltip khi chức năng không hiển nhiên.

## Bố cục và responsive

- Nội dung chính phải vừa với chiều rộng viewport ở desktop, tablet và mobile.
- Chỉ tạo cuộn ngang cho vùng có chủ đích và độc lập, ví dụ hàng tab sổ tay; không để toàn bộ trang cuộn ngang.
- Trước khi thêm `overflow-x`, xác định phần tử nào cần cuộn và bảo đảm vùng cuộn có `width: 100%`, `min-width: 0`, `max-width: 100%`.
- Các grid/flex item trong vùng nội dung cần được phép co lại (`min-width: 0`, `minmax(0, 1fr)`) nếu nội dung có thể rộng.
- Dùng `box-sizing: border-box` cho vùng có `width: 100%` cùng padding để kích thước không vượt khung.
- Không dùng `overflow: hidden` hoặc `clip` để che lỗi tràn trước khi xác định nguyên nhân; cách đó có thể cắt nội dung, menu hoặc focus ring.
- Không thay đổi căn lề toàn cục (`body`, shell, content) để xử lý lỗi của riêng một trang. Ưu tiên sửa đúng container gây tràn.
- Bố cục xem trước bản in cần giữ đúng tỷ lệ A4, được căn giữa trong vùng xem trước và không bị cắt ở hai bên.

## Quy tắc CSS

- Ưu tiên chỉnh sửa stylesheet của đúng tính năng (`src/styles/review.css`, `src/styles/writing.css`, v.v.) thay vì thêm override toàn cục.
- Tái sử dụng biến màu và quy ước hiện có; tránh thêm nhiều màu gần giống hoặc selector ghi đè trùng lặp.
- Khi thêm style mới, kiểm tra ảnh hưởng của breakpoint, padding, border, `min-width`, `overflow` và `transform`.
- Không dùng `transform: scale()` làm giải pháp thay thế cho bố cục responsive; nếu bắt buộc dùng để xem trước bản in, phải tính lại kích thước vùng chứa và căn giữa.

## Quy tắc code

- Giữ thay đổi nhỏ, đúng phạm vi và theo pattern hiện có trong dự án.
- Giữ nguyên hành vi hiện tại nếu yêu cầu chỉ thay đổi giao diện.
- Dùng phần tử HTML semantic; nút thao tác dùng `<button type="button">` hoặc submit đúng ngữ nghĩa.
- Không bỏ qua lỗi API hoặc hiển thị trạng thái thành công giả. Lỗi cần được báo cho người dùng theo pattern hiện có.
- Cập nhật các bề mặt liên quan của cùng tính năng để giao diện nhất quán giữa desktop và mobile.

## Kiểm tra trước khi hoàn tất

- Kiểm tra trang ở chiều rộng desktop và mobile.
- Xác nhận `document.documentElement.scrollWidth` không lớn hơn `clientWidth`, trừ khi có vùng cuộn ngang riêng được yêu cầu.
- Nếu có vùng cuộn ngang riêng, xác nhận `scrollWidth > clientWidth` chỉ xảy ra trên đúng vùng đó.
- Kiểm tra nội dung không bị cắt, lệch khỏi card hoặc che bởi sidebar, header hay thanh điều hướng.
- Với thay đổi bố cục, xem trực tiếp trang bằng trình duyệt khi môi trường cho phép; không chỉ dựa vào build.
- Chạy lệnh lint/build/test phù hợp với thay đổi và báo rõ nếu không thể chạy.

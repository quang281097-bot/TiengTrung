# Từ điển Trung – Việt DoDo

## Tra từ

Trang `/vocabulary`, cửa sổ tra nhanh và sổ tay dùng chung `GET /api/vocabulary`. Khi chưa nhập từ, trang hiển thị danh sách học trong PostgreSQL. Nếu máy chưa cấu hình PostgreSQL, trang dùng danh sách giáo trình đóng gói sẵn.

Khi nhập từ, hệ thống tìm trong PostgreSQL, giáo trình, phần bổ sung của DoDo và từ điển mở. Các mục trùng chữ và cách đọc được gộp khi tìm. Chữ khác thanh điệu vẫn có mục riêng. Mục đã có nghĩa trong PostgreSQL giữ nguyên ID để sổ tay tiếp tục dùng được. Các mục có ID âm chỉ dùng để tra. Khi lưu vào sổ tay, người học xác nhận nghĩa tiếng Việt trước khi lưu qua luồng thêm từ hiện có.

Bộ lọc khi tra chấp nhận cả từ xuất hiện trong nội dung cùng cấp. Ví dụ, `/api/vocabulary?q=灾荒&level=5` trả về nghĩa “Nạn mất mùa, đói kém do thiên tai” và vị trí trong JJ01, câu 57–60. Trường `hskLevel` vẫn để trống nếu chưa phân cấp. Với bài đọc lưu trong PostgreSQL, API tìm trực tiếp chữ Hán trong tiêu đề và đoạn văn đã xuất bản.

Khi thiếu nghĩa tiếng Việt, tra chính xác chữ Hán có một cách đọc sẽ thử dịch tự động. Giao diện ghi rõ bản dịch tự động và phân biệt phần tiếng Anh. Một từ có nhiều cách đọc sẽ giữ các nghĩa của từng cách đọc để tránh gán một bản dịch chung.

## Cập nhật dữ liệu

| Lệnh | Kết quả |
| --- | --- |
| `npm.cmd run dictionary:scan` | Tạo lại chỉ mục nội dung và báo cáo `.dictionary-cache/pending.tsv`. Đọc thêm PostgreSQL nếu có `DATABASE_URL`. |
| `npm.cmd run dictionary:import -- --download` | Tải và chuẩn hóa lại CC-CEDICT và Wiktionary tiếng Việt. Sau đó chạy lại bước quét. |
| `npm.cmd run dictionary:import` | Dùng hai bản tải sẵn trong `.dictionary-cache`. |
| `npm.cmd run test:dictionary` | Kiểm thử cục bộ với dịch vụ dịch được mô phỏng. |
| `npm.cmd run build` | Tự quét lại phần nội dung tĩnh trước khi Next.js biên dịch. Bước quét tĩnh chạy không cần mạng hoặc PostgreSQL. |

Hai tệp cần đi cùng mã khi phát hành là `public/dictionary/open.tsv.gz` và `src/data/dictionary-context.json.gz`. Từ điển mở được nạp trên máy chủ khi cần tra. Việc nhập và quét không ghi hàng loạt vào bảng từ vựng chung hay sửa tiến độ học.

- [CC-CEDICT do MDBG phát hành](https://www.mdbg.net/chinese/dictionary?page=cedict) cung cấp hai dạng chữ, cách đọc và các nghĩa tiếng Anh.
- [Wiktionary tiếng Việt qua Kaikki](https://kaikki.org/viwiktionary/rawdata.html) cung cấp định nghĩa tiếng Việt. Bộ nhập chỉ ghép các mục tiếng Trung hoặc Quan Thoại có đúng một mục khớp theo cách viết. Các chuyển hướng và mục phiên âm được bỏ qua.
- [Ghi công và giấy phép](../public/dictionary/credits.txt) đi cùng dữ liệu mở. Các cột của tệp TSV được mô tả trong tệp này.

## Xử lý danh sách còn thiếu

Báo cáo xếp theo số ngữ cảnh có mặt rồi tới số lần xuất hiện. Các cụm dài có thể trùng đoạn với từ thành phần. Đây là thống kê để biên tập, không phải tổng số từ độc lập. Trạng thái `needs_vi` cho biết đã có mục từ nhưng chưa tìm thấy nghĩa Việt theo mặt chữ. Trạng thái `check_segmentation` cần kiểm tra ranh giới từ, tên riêng, cụm ngữ pháp hoặc mục từ còn thiếu. Các từ chỉ xuất hiện một lần vẫn được giữ.

Thêm nghĩa đã biên tập vào [dictionary-vi.json](../src/data/dictionary-vi.json) theo thứ tự chữ giản thể, phồn thể (để trống nếu giống nhau), pinyin có thanh, từ loại và nghĩa Việt. Chạy lại bước quét, kiểm thử và build. Báo cáo cục bộ có thể chứa tham chiếu tới nội dung của cơ sở dữ liệu nên đã được loại khỏi Git và tệp phát hành.

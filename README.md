## Build trên Windows PowerShell

Dùng `npm.cmd run build` khi PowerShell chặn `npm.ps1`. Server dev dùng thư mục `.next-dev` và bản production dùng `.next`.

Xem [cách chạy dịch vụ nhận diện phụ đề](docs/listening.md) để bật OCR và nhận diện lời thoại trong Listening.

Xem [hướng dẫn cập nhật từ điển Trung – Việt](docs/dictionary.md) để quét nội dung, nhập dữ liệu mở và kiểm tra các từ còn thiếu nghĩa.

### 1. **Màu sắc và phong cách**
- **Màu sắc chủ đạo**: Sử dụng màu sắc nhẹ nhàng, dễ chịu như xanh lá cây, xanh dương hoặc màu pastel để tạo cảm giác thoải mái cho người dùng.
- **Phong cách thiết kế**: Thiết kế phẳng (flat design) hoặc thiết kế tối giản (minimalist) để tránh gây rối mắt và tập trung vào nội dung.

### 2. **Cấu trúc tổng thể**
- **Header**: Chứa logo của dự án, tên học viên và nút đăng xuất.
- **Sidebar**: Menu điều hướng bên trái với các mục như:
  - Trang chủ
  - Khóa học
  - Bài học
  - Thực hành
  - Thống kê
  - Cài đặt
- **Main Content Area**: Khu vực chính để hiển thị nội dung.

### 3. **Nội dung chính**
- **Thông tin cá nhân**: Hiển thị tên, ảnh đại diện và tiến độ học tập của học viên.
- **Khóa học hiện tại**: Hiển thị thông tin về khóa học mà học viên đang tham gia, bao gồm:
  - Tên khóa học
  - Thời gian còn lại
  - Tiến độ (biểu đồ hoặc thanh tiến độ)
- **Bài học gần đây**: Danh sách các bài học đã hoàn thành gần đây và bài học tiếp theo.
- **Thực hành**: Nút truy cập nhanh đến các bài tập thực hành hoặc quiz.
- **Thống kê học tập**: Biểu đồ thể hiện tiến độ học tập, số lượng từ vựng đã học, số bài kiểm tra đã hoàn thành.

### 4. **Tính năng tương tác**
- **Thông báo**: Khu vực thông báo về các bài học mới, sự kiện hoặc thông tin quan trọng.
- **Chức năng tìm kiếm**: Cho phép học viên tìm kiếm bài học hoặc từ vựng nhanh chóng.
- **Nút gọi hành động**: Các nút như "Bắt đầu học", "Xem bài học", "Thực hành ngay" nên được làm nổi bật.

### 5. **Responsive Design**
- Đảm bảo rằng dashboard hoạt động tốt trên cả máy tính và thiết bị di động. Sử dụng lưới (grid) để bố trí các thành phần một cách linh hoạt.

### 6. **Hình ảnh và biểu tượng**
- Sử dụng hình ảnh minh họa liên quan đến văn hóa Trung Quốc để tạo cảm hứng cho học viên.
- Biểu tượng đơn giản và dễ hiểu cho các chức năng trong menu.

### 7. **Kiểm tra và phản hồi**
- Cung cấp một khu vực để học viên có thể gửi phản hồi về trải nghiệm học tập của họ.

### Ví dụ về bố cục
```
-------------------------------------------------
| Header: Logo | Tên học viên | Đăng xuất       |
-------------------------------------------------
| Sidebar:      | Main Content Area:               |
| - Trang chủ   | Thông tin cá nhân                |
| - Khóa học    | Khóa học hiện tại                |
| - Bài học     | Bài học gần đây                   |
| - Thực hành   | Thống kê học tập                  |
| - Cài đặt     |                                   |
-------------------------------------------------
```

Hy vọng những gợi ý trên sẽ giúp bạn thiết kế một dashboard học viên hiệu quả cho dự án học tiếng Trung!

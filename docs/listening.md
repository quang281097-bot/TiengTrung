# Tự động tạo phụ đề trong Listening

Dán link ở `/listening`. Trang ưu tiên bản đã lưu trên trình duyệt, sau đó thử bài có sẵn và phụ đề YouTube. Nếu không lấy được chữ Hán từ YouTube, trang tự gửi mã video cho dịch vụ nhận diện. Có thể học khi các câu đầu xuất hiện. Chỉ bản hoàn tất mới được lưu vào IndexedDB theo tài khoản và mã video. Khách dùng chung vùng lưu của khách trên trình duyệt này.

## Chạy trên máy phát triển

Dùng Python 3.12. Từ thư mục gốc dự án, chạy một lần trong PowerShell.

```powershell
py -3.12 -m venv .venv-listening
.\.venv-listening\Scripts\python.exe -m pip install -r workers/listening/requirements.txt
```

Khởi động hai tiến trình ở hai cửa sổ terminal.

```powershell
npm.cmd run listening:worker
```

```powershell
npm.cmd run dev
```

Trên Linux, dùng `python3.12 -m venv .venv-listening` và `.venv-listening/bin/python -m pip install -r workers/listening/requirements.txt`. Chạy các lệnh npm tương ứng. Dịch vụ mặc định ở `127.0.0.1:8765`. Nếu dịch vụ dừng, các bài có sẵn, CC và nhập phụ đề thủ công vẫn dùng được.

## Phạm vi nhận diện

- Với link công khai, yt-dlp tải tạm luồng hình riêng, tối đa 720p. FFmpeg lấy 5 khung mỗi giây. RapidOCR đọc chữ sáng có viền tối gần giữa phần dưới khung hình. Chữ dọc, chữ chuyển động, cảnh quá sáng và câu rất ngắn có thể bị bỏ sót. Video trực tiếp, quá 2 giờ, quá 1 GiB hoặc không có luồng hình phù hợp có thể không xử lý được.
- Chỉ sử dụng nội dung có quyền xử lý. Để dùng video hoặc âm thanh có sẵn, đặt tệp tại `.listening-media/<videoId>.mp4` trên máy chạy dịch vụ. Các đuôi khác gồm webm, mkv, mov, wav, m4a và mp3. Tệp cần trùng mốc thời gian với video. Khi tệp có âm thanh và OCR không có kết quả, Faster-Whisper nhận diện tiếng Trung. Lần đầu cần tải mô hình hoặc đặt `LISTENING_WHISPER_MODEL` thành đường dẫn mô hình cục bộ. Dịch vụ không tải âm thanh YouTube.
- Thư viện do người vận hành quản lý. Chỉ đặt nội dung được phép chia sẻ với mọi người học có mã video. Không dùng làm kho tệp cá nhân. Thư mục này cùng môi trường Python được loại khỏi Git.
- Từng câu được tạo Pinyin tại máy chủ. Câu chưa có bản dịch phù hợp trong kho bài học được gửi đến Google Translate để dịch sang tiếng Việt. Nếu dịch vụ dịch gián đoạn, câu có thể thiếu nghĩa. Dùng **Sửa** hoặc **Kiểm tra** để sửa chữ Hán và nghĩa Việt, Pinyin sẽ được tính lại. **Tạo lại phụ đề** có thể thay thế các sửa đổi đã lưu.
- Bộ nhớ đệm trình duyệt chỉ chứa dữ liệu bài học. Phát video cần kết nối YouTube. Khi chuyển link, trang dừng theo dõi công việc cũ. Dịch vụ kiểm tra công việc không còn người theo dõi sau hai phút và xóa tệp tải tạm khi kết thúc. Kết quả tạm trong RAM được dọn ở lần tạo công việc tiếp theo sau 15 phút không dùng.

## Chạy ngoài localhost

Chạy một tiến trình Uvicorn cho mỗi hàng đợi trên máy có CPU, dung lượng lưu tạm và kết nối mạng phù hợp. Giữ dịch vụ trong mạng riêng. Nếu Next.js ở máy khác, dùng kết nối HTTPS được bảo vệ. Cấu hình `LISTENING_WORKER_URL` tại Next.js và cùng một giá trị bí mật `LISTENING_WORKER_TOKEN` ở cả hai phía. Khởi động lại sau khi đổi cấu hình. Không đặt token trong biến `NEXT_PUBLIC_*`. Ngoài localhost ở chế độ phát triển, API yêu cầu phiên đăng nhập và token dịch vụ. Deploy riêng giao diện lên Vercel không khởi động Python.

## Kiểm tra

```powershell
node --test scripts/passage-quiz.test.cjs scripts/listening-passages.test.cjs
.\.venv-listening\Scripts\python.exe -m unittest discover -s workers/listening
```

Để kiểm tra thực tế, dán một link có chữ trong hình nhưng không có CC. Kiểm tra tiến độ tải, câu đầu và cuối, rồi mở lại link để xác nhận thông báo dùng phụ đề đã lưu. Dán một video khác khi quét để kiểm tra không lẫn lời thoại giữa hai bài.

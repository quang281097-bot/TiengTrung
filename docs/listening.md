# Tự động tạo phụ đề trong Listening

Dán link ở `/listening`. Bản chỉnh sửa cá nhân được giữ trên trình duyệt. Chọn trực tiếp bài trong **Kho phụ đề** để xem bản công khai. Khi không có bản riêng, trang ưu tiên bài đã duyệt trước bộ nhớ đệm tự động, bộ bài có sẵn và YouTube CC. Khi không có CC và máy chủ chưa bật nhận diện, người học có thể nhập tệp SRT, VTT hoặc dán lời thoại. Phụ đề tự tạo của học viên được lưu ở IndexedDB theo tài khoản trên trình duyệt, không tự đăng lên kho.

## Tạo phụ đề trên máy rồi đăng cho học viên

1. Cài môi trường Python ở mục bên dưới. Trên máy Windows, mở `scripts/Tao-phu-de.cmd` hoặc chạy `npm.cmd run listening:srt -- "D:\Video\bai-hoc.mp4"`. Có thể chọn nhiều tệp nếu mở không kèm đường dẫn. Dùng tệp có quyền xử lý, cùng phiên bản và mốc thời gian với video YouTube. Hỗ trợ MP3, MP4, M4A, WAV, MKV, MOV, WebM, FLAC dài tối đa 2 giờ.
2. Lần đầu cần mạng để tải mô hình Whisper small. Các tệp âm thanh và video ở lại trên máy. Whisper lấy mốc theo từ, chia câu theo khoảng nghỉ và dấu kết câu. Tệp SRT nằm trong `.listening-media/subtitles`. Tệp cũ được giữ lại. Không cần chạy web hay máy chủ Python thường trực.
3. Đăng nhập quản trị tại `/admin/listening`. Dán liên kết YouTube, chọn **Mở hoặc tạo bài** rồi nhập SRT hoặc VTT UTF-8 (tối đa 1.500 câu, 1,5 MB). Có thể nhập phụ đề song ngữ với chữ Hán và nghĩa Việt trên các dòng riêng trong cùng một mốc.
4. Sửa tiêu đề, chữ Hán, thời gian và nghĩa. Bấm số câu để mở video tại giây tương ứng. **Dịch câu còn thiếu** có thể gửi câu chữ Hán tới Google Dịch sau khi xác nhận. Pinyin tính lại theo chữ Hán. Kiểm tra tên riêng và những đoạn có tiếng nền. Lưu nháp không thay đổi bản đã đăng.
5. **Duyệt và đăng** khi đủ nghĩa và có quyền chia sẻ. Học viên tải lại trang luyện nghe để thấy danh sách mới. **Ẩn bài** gỡ bản công khai, giữ bản nháp. Các bản chỉnh sửa riêng đã lưu trên trình duyệt không bị xóa.

Khi cài mới dùng `database/schema.sql`. Với database cũ, chạy `node --env-file=.env.local scripts/listening-migrate.cjs` trên đúng môi trường. Chạy kiểm thử với `node --env-file=.env.local --test scripts/listening-library.test.cjs`. Hệ thống chỉ lưu nội dung, mốc thời gian, tiêu đề và mã video. Video vẫn phát trên YouTube.

## Phụ đề lấy từ YouTube CC

- Trang hiện chữ Hán và Pinyin trước, sau đó dịch dần từng lô 20 câu, bắt đầu từ câu đang nghe. Câu dịch lỗi có nút **Dịch câu còn thiếu**. Chỉ tự dịch lời thoại từ CC hoặc dịch vụ nhận diện, kể cả câu CC đã sửa mà để trống nghĩa. Tệp SRT/VTT riêng không được gửi đi.
- Các mảnh của một câu chỉ được nối khi bản CC dùng dấu 。. Câu nối dài tối đa 7 giây và 40 ký tự, không nối qua khoảng lặng từ 0,6 giây.
- API phân biệt `NO_CHINESE_CAPTIONS`, `CAPTION_EMPTY`, `YOUTUBE_UNAVAILABLE` và `RATE_LIMITED`. Trang tự thử lại một lần với hai lỗi tạm thời ở giữa. Chỉ `NO_CHINESE_CAPTIONS` mới chuyển sang nhận diện giọng nói.
- Bảng `phu_de_youtube` lưu CC và nghĩa dịch máy trong 30 ngày, tách khỏi kho đã duyệt. Bản quá hạn vẫn được dùng khi YouTube lỗi. Nếu chưa chạy migration, máy chủ tự dùng bộ nhớ RAM. **Tải lại phụ đề** bỏ qua bản lưu.
- Mỗi địa chỉ IP được tải CC mới 30 lần, dịch 120 lô và dán phụ đề cần dịch 20 lần mỗi phút. Số đếm nằm trong RAM của từng tiến trình, nên khi chạy nhiều máy chủ cần thêm giới hạn ở proxy.

## Mở phụ đề riêng

Chọn **Mở SRT/VTT** ở cạnh ô liên kết. Không cần chờ tải CC. Tệp UTF-8 tối đa 300 KB, có tối đa 1.500 câu tiếng Trung, mỗi câu có mốc bắt đầu và kết thúc. Đặt nghĩa Việt ở dòng tiếp theo trong cùng mốc nếu có. Trình duyệt tạo Pinyin và lưu bài theo mã video và tài khoản, không tải tệp lên máy chủ. Khách dùng chung một hồ sơ trình duyệt sẽ dùng chung bộ nhớ dành cho khách.

Tên dạng `Bai-hoc-abcDEF11223.zh-vi.srt` hoặc `Bai hoc [abcDEF11223].vtt` cho phép mở thẳng video bằng mã trong tên. Nếu tệp không có mã, dán liên kết trước. Mở lại đúng liên kết trên cùng trình duyệt để dùng phụ đề đã lưu. Các bản quét hình cũ không được nạp lại.

Khi cần dịch, chọn **Dán lời thoại hoặc phụ đề cần dịch**. Thao tác tạo bài từ ô này sẽ gửi văn bản cho máy chủ và có thể gửi những câu thiếu nghĩa đến Google Dịch. Chỉ dùng khi đồng ý chia sẻ văn bản với dịch vụ dịch.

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

- Dịch vụ chỉ nhận giọng nói từ tệp âm thanh hoặc video do người vận hành cung cấp tại `.listening-media/<videoId>.mp4`. Các đuôi khác gồm webm, mkv, mov, wav, m4a và mp3. Tệp phải có âm thanh, dài tối đa 2 giờ, dung lượng tối đa 1 GiB và khớp mốc phát của video YouTube. Dịch vụ không tải video hay phân tích khung hình. Lần đầu cần tải mô hình Faster-Whisper hoặc đặt `LISTENING_WHISPER_MODEL` thành đường dẫn mô hình cục bộ.
- Thư viện do người vận hành quản lý. Chỉ đặt nội dung được phép chia sẻ với mọi người học có mã video. Không dùng làm kho tệp cá nhân. Thư mục này cùng môi trường Python được loại khỏi Git.
- Từng câu được tạo Pinyin tại máy chủ. Câu chưa có bản dịch phù hợp trong kho bài học được gửi đến Google Translate để dịch sang tiếng Việt. Nếu dịch vụ dịch gián đoạn, câu có thể thiếu nghĩa. Dùng **Sửa** hoặc **Kiểm tra** để sửa chữ Hán và nghĩa Việt, Pinyin sẽ được tính lại. **Tải lại phụ đề** có thể thay thế các sửa đổi đã lưu.
- Bộ nhớ đệm trình duyệt chỉ chứa dữ liệu bài học. Phát video cần kết nối YouTube. Khi chuyển link, trang dừng theo dõi công việc cũ. Dịch vụ kiểm tra công việc không còn người theo dõi sau hai phút. Kết quả tạm trong RAM được dọn ở lần tạo công việc tiếp theo sau 15 phút không dùng.

## Chạy ngoài localhost

Chạy một tiến trình Uvicorn cho mỗi hàng đợi trên máy có CPU, dung lượng lưu tạm và kết nối mạng phù hợp. Giữ dịch vụ trong mạng riêng. Nếu Next.js ở máy khác, dùng kết nối HTTPS được bảo vệ. Cấu hình `LISTENING_WORKER_URL` tại Next.js và cùng một giá trị bí mật `LISTENING_WORKER_TOKEN` ở cả hai phía. Khởi động lại sau khi đổi cấu hình. Không đặt token trong biến `NEXT_PUBLIC_*`. Ngoài localhost ở chế độ phát triển, API yêu cầu phiên đăng nhập và token dịch vụ. Deploy riêng giao diện lên Vercel không khởi động Python.

## Kiểm tra

```powershell
node --test scripts/passage-quiz.test.cjs scripts/listening-passages.test.cjs scripts/listening-captions.test.cjs
.\.venv-listening\Scripts\python.exe -m unittest discover -s workers/listening
```

Để kiểm tra, dán liên kết không có CC, mở tệp song ngữ và kiểm tra câu đầu, câu cuối. Dán lại liên kết để kiểm tra việc đọc bộ nhớ trình duyệt. Với một mã video khác, trình duyệt không được hiện lại các câu đã lưu cho video trước.

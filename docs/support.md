# Chat và góp ý trên DoDo

Học viên mở **Hỗ trợ** cạnh Ghi chú và Tra từ hoặc vào `/support`. Khách gửi được góp ý và ảnh màn hình. Đăng nhập để chat riêng và nhận hồi âm. Góp ý là kênh một chiều. Tin nhắn có lịch sử riêng theo tài khoản.

Admin vào `/admin/support` để xem ảnh và chuyển góp ý giữa **Chờ xử lý** và **Đã xử lý**. Mở `/admin/support?view=chat` để trả lời học viên. Hộp thư và trạng thái đã đọc được dùng chung cho các admin. Chuông trên web hiển thị số tin chưa đọc và số góp ý đang chờ.

## Cài đặt

- Database mới dùng `database/schema.sql`. Database cũ đã có bảng chat thì chạy [bản cập nhật hỗ trợ](../database/migrations/2026-12-23-support-live.sql) trước khi triển khai web. Nếu chỉ có bảng `phan_hoi`, chạy [bản tạo bảng chat](../database/migrations/2026-12-14-support.sql) trước. Các lệnh có thể chạy lại. Tin nhắn cũ chưa có dữ liệu đọc sẽ xuất hiện là chưa đọc.
- Dùng `DATABASE_URL` như các trang hiện tại. API `/api/support/events` dùng SSE để báo có thay đổi. Nếu kết nối qua transaction pool, đặt `SUPPORT_LISTEN_URL` trỏ đến kết nối trực tiếp hoặc session pool cùng database. Mỗi tiến trình Node có tối đa một kết nối lắng nghe. Nếu máy chủ không hỗ trợ SSE hoặc LISTEN, đặt `SUPPORT_LISTEN_DISABLED=1` để trình duyệt kiểm tra lại sau mỗi 8 giây khi tab đang hiện.
- Trạng thái trực tuyến dựa trên phiên admin đang mở trang học hoặc quản trị trong 90 giây gần đây. Admin có thể trả lời muộn hơn qua hộp thư. Khách được gửi tối đa 5 góp ý trong 10 phút cho mỗi địa chỉ trên Vercel. Bên ngoài Vercel khách dùng chung hạn mức. Ảnh đầu vào PNG, JPG hoặc WebP tối đa 10 MB được nén trong trình duyệt thành JPEG tối đa 512 KB rồi lưu trong PostgreSQL. Chỉ admin xem được ảnh đã lưu.

## Telegram tùy chọn

Khi chưa điền đủ ba biến bên dưới, hệ thống chỉ dùng hộp thư web. Bật Telegram sẽ chuyển tên hiển thị cùng nội dung tin nhắn và góp ý tới tài khoản admin qua bot. Ảnh đính kèm vẫn chỉ xem trên web. Tin nhắn đã lưu trên web không mất nếu Telegram gián đoạn. Hệ thống không tự gửi lại những thông báo bị lỗi.

1. Dùng [BotFather](https://t.me/BotFather) để tạo bot riêng, rồi mở chat riêng với bot từ tài khoản admin và nhấn **Start**. Không dùng chung bot đang chạy long polling.
2. Đặt các biến sau trong môi trường máy chủ và trong `.env.local` dùng để đăng ký webhook. Giữ kín giá trị, không đưa vào Git hoặc biến `NEXT_PUBLIC_*`.
   - `SUPPORT_TELEGRAM_BOT_TOKEN` là token của bot.
   - `SUPPORT_TELEGRAM_ADMIN_ID` là ID số của tài khoản Telegram nhận tin. Dùng ID của chính người quản trị trong cuộc trò chuyện riêng.
   - `SUPPORT_TELEGRAM_WEBHOOK_SECRET` là chuỗi ngẫu nhiên dùng riêng cho webhook. Có thể tạo bằng `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
3. Triển khai bản web đã cấu hình ở tên miền HTTPS công khai. Đăng ký webhook một lần bằng lệnh dưới đây với đúng tên miền đang chạy DoDo. Chạy lại sau khi đổi secret.

```powershell
node --env-file=.env.local scripts/support-telegram.mjs https://dodotiengtrung.com
```

4. Gửi một tin từ tài khoản học viên. Trên Telegram dùng **Trả lời** đúng tin nhắn do bot gửi, nhập văn bản tối đa 2.000 ký tự. Chỉ câu trả lời từ tài khoản admin đã cấu hình mới được đưa vào cuộc trò chuyện tương ứng. Góp ý được xử lý trên web.

Tham khảo [Telegram Bot API](https://core.telegram.org/bots/api#setwebhook) về webhook và secret token.

## Kiểm tra

Chạy `node --env-file=.env.local --test scripts/support.test.cjs`. Bộ kiểm thử dùng bảng PostgreSQL tạm và giả lập API Telegram. Kiểm thử trên web bằng hai phiên trình duyệt độc lập cho học viên và admin, rồi kiểm tra cả khi thu gọn hộp chat và khi đang xem tin nhắn.

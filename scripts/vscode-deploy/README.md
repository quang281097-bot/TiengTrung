# DoDo Deploy

Mở thư mục gốc `chinese-learning-learner` trong VS Code. Bấm chuột phải vào một file, thư mục trong Explorer hoặc vùng soạn thảo, rồi chọn **DoDo • Build → Push → Vercel Production**. Theo dõi từng bước trong Terminal.

Lệnh áp dụng cho **toàn bộ dự án**, kể cả file mới và file đã xóa. Lệnh lưu các file đang sửa, chạy `npm run build`, commit mọi thay đổi Git không bỏ qua, push nhánh hiện tại lên `origin` và triển khai production trên [dodotiengtrung.com](https://dodotiengtrung.com). Khi không có thay đổi, lệnh bỏ qua commit và vẫn push, deploy. Lệnh không gộp nhánh và không chạy migration cơ sở dữ liệu.

Nếu build hoặc push lỗi, lệnh dừng trước khi deploy. Nếu Vercel lỗi sau khi push, commit vẫn còn trên GitHub. Sửa lỗi rồi chạy lại cùng lệnh.

## Cài lại trên máy Windows khác

Cần Node.js, Git, VS Code, quyền push lên `origin` và tài khoản Vercel đã đăng nhập, liên kết đúng dự án qua `.vercel/project.json`. Chạy trong PowerShell từ thư mục gốc.

```powershell
Push-Location scripts/vscode-deploy
npx.cmd --yes @vscode/vsce@4.1.1 package --no-dependencies --allow-missing-repository --skip-license --out "$env:TEMP\dodo-deploy.vsix"
code.cmd --install-extension "$env:TEMP\dodo-deploy.vsix"
Pop-Location
```

Cũng có thể chạy `node scripts/deploy.mjs` từ thư mục gốc để thực hiện cùng quy trình với các file đã lưu trên ổ đĩa.

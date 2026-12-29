# DoDo Bốn Mùa · Sổ triển khai chung

Nhánh `feat/dodo-living-city` bắt đầu từ `36d7738`. Bản thử ngày 29/12/2026 thêm Bốn mùa vào chính thành phố pixel hiện có. Mở `/game/thanh-pho-dodo#bon-mua` hoặc chọn **Bốn mùa · Chơi tự do**. Khách có thể chơi ngay trên trình duyệt. Xem [hướng dẫn dành cho người chơi](dodo-noi-dung-game.md#bon-mua).

**Mỹ thuật bắt buộc theo yêu cầu của chủ game** — Game 2D pixel. Giữ bản đồ, Tiểu Tuyết, Mướp và cư dân hiện hành. Chỉ dùng Blender làm công cụ tạo sprite 2D bằng bảng màu và lưới pixel. Không chuyển sang cảnh 3D, không trộn với thư mục thử nghiệm dodo-25d. Khi phóng to dùng nearest-neighbor.

## Cách tiếp tục bằng Claude, Gemini hoặc Codex

Dán đoạn dưới vào phiên mới có quyền đọc repo. Nếu dùng máy khác, hãy chuyển cả nhánh Git và ảnh đã render.

> Đọc docs/dodo-bon-mua-cong-doan.md và docs/dodo-noi-dung-game.md. Kiểm tra git branch --show-current, git status -sb, git log -3 --oneline. Đối chiếu tiến độ với mã thực tế. Chọn một công đoạn còn mở, ghi tên công đoạn mình nhận, các file sẽ sửa và cập nhật sổ khi xong. Chạy kiểm thử liên quan và báo rõ lỗi còn lại. Không ghi đè phần của người khác. Nếu sửa nhân vật hoặc vật phẩm, sửa nguồn Blender và render lại. Giữ tương thích với bản lưu cũ.

Nếu chạy hai trợ lý cùng lúc, dùng hai worktree từ cùng commit đã bàn giao. Để một bên làm cơ chế và kiểm thử, bên kia làm art hoặc giao diện. Thống nhất tên lệnh và cấu trúc dữ liệu trước. Khi gộp, chạy lại bộ kiểm thử trên nhánh chung. Không đưa khóa truy cập hay file môi trường vào hội thoại.

## Mốc thực hiện

| Mốc | Kết quả cần thấy | Trạng thái |
| --- | --- | --- |
| 01 | Tách nhánh, kiểm tra bản gốc và tìm Blender | Xong |
| 02 | Tạo 20 sprite pixel trong Blender, giữ bản đồ và nhân vật pixel gốc | Xong |
| 03 | Dùng chung giờ, ví, XP, bản lưu và đổi nghề giữa hai nhiệm vụ 06–40 | Xong |
| 04 | Ba quầy hàng, lối vào nông trại, câu cá, tặng quà, sáu chuyện phố, ngày hội, đồ nhà và xe đạp | Xong bản đầu |
| 05 | Giao diện cảm ứng, đường dẫn chơi nhanh, chia sẻ từ Giỏ đồ | Xong bản đầu |
| 06 | Kiểm thử, build riêng và hướng dẫn bàn giao | Đã chạy cục bộ, xem biên bản bên dưới |

## Cách làm song song mà không ghi đè nhau

Trên máy đã có repo, lấy phiên bản chung trước khi mở hai phiên làm việc. Chạy một lần cho mỗi cặp thư mục mới.

```sh
git fetch origin feat/dodo-living-city
git worktree add -b dodo/claude-events ../dodo-claude origin/feat/dodo-living-city
git worktree add -b dodo/gemini-pixel ../dodo-gemini origin/feat/dodo-living-city
```

Mở từng thư mục riêng, chạy `npm ci` ở mỗi thư mục. Ghi tên việc, file, tiêu chí hoàn thành và kết quả kiểm thử trong nhật ký ở cuối sổ. Khi gộp hai nhánh, giữ cả hai mục nhật ký. Chỉ đưa các file thuộc công đoạn đã nhận vào commit.

### Bản đồ mã nguồn

Trong `src/app/game/thanh-pho-dodo/` có các nhóm sau.

| Phần | File và quy ước |
| --- | --- |
| Vào game | `CityMenu.tsx`, `DoDoGame.tsx`, `../Games.module.css`. Giữ cả đường vào Hành trình và liên kết chơi nhanh. |
| Di chuyển | `NewCityMap.tsx`, `NewCityMap.module.css`, `useResidentWalk.ts`. Dùng đường đi và điểm cửa của bản đồ. Cư dân đang được dẫn đường tới phải đứng yên. |
| Cơ chế | `seasons.ts`, `cityGame.ts`, `../life/model.ts`. Tạo lệnh bằng `seasonKey`, xử lý trong `playCity`. Kiểm tra ngày và phiên bản lượt để tránh nhận thưởng hai lần. Ví lưu theo đơn vị 1/10 tệ. |
| Lưu game | `dodoSeasons` là trường tùy chọn. `restoreSeasons` đọc bản lưu cũ. Khi đổi ngày, giữ giỏ cá, bộ sưu tập, kinh nghiệm, nội thất, huy hiệu và kết thúc truyện. Điểm bạn bè dùng `dodoLife.points`. |
| Nghề chính | `missions50.ts`, `Missions50Panel.tsx`. `pausedCareers` ghi mốc riêng. Không đổi khi nhiệm vụ đang chạy hoặc còn ca chưa nhận tiền. |
| Giao diện | `SeasonBoard.tsx`, `SeasonBoard.module.css`, `Furnishings.tsx`. Hiển thị kết quả từ game, kiểm tra vị trí trước khi thao tác. Không cộng tiền trực tiếp trong React. |

### Tạo lại vật phẩm bằng Blender

Đã chạy Blender 4.3.2 ở chế độ nền. Chạy từ gốc repo, thay `blender` bằng đường dẫn chương trình nếu cần.

```sh
blender --background --factory-startup --python-exit-code 1 --python tools/dodo-seasons/pixel_items.py
```

Nguồn Python dùng bảng màu phẳng, viền tối, nền trong suốt và ghi thẳng từng điểm ảnh vào `public/game/seasons/items.png`. Ảnh 80×100 gồm 4 cột × 5 hàng. Mỗi ô 20×20, đánh số từ 0 theo hàng ngang. Hàng đầu là nguyên liệu pha chế, tiếp theo là hàng siêu thị, áo, cá và đồ nhà kèm xe. Khi thêm vật phẩm, giữ nguyên ID cũ. Nếu đổi kích thước, sửa đồng thời `Pixel`, CSS, nội thất và bài kiểm tra kích thước ảnh. Commit cả nguồn lẫn PNG. Người chơi chỉ tải PNG.

### Kiểm tra trước khi gộp

```sh
npx tsc --noEmit --incremental false
node --test --test-reporter=tap scripts/dodo-seasons.test.cjs scripts/dodo-farm.test.cjs scripts/game.test.cjs scripts/missions50.test.cjs scripts/city-life.test.cjs scripts/open-city.test.cjs scripts/admin-city.test.cjs scripts/pixel-editor.test.cjs
npm run build
npm run start
```

Biên bản Codex ngày 29/12/2026 trên bản tách riêng của nhánh này — TypeScript và 170/170 kiểm thử của tám file trên đạt. Build Next.js thành công, còn cảnh báo đã có về thẻ `<img>`. Đã chơi thử bằng Chrome ở 390×844 và 1280×800. Đây là mô phỏng kích thước màn hình. Cần kiểm tra thêm trên máy Android cấu hình thấp và Safari iOS thật.

1. Với hồ sơ khách mới, vào từ menu và từ đường dẫn nhanh. Thử đơn cà phê đầu tiên. Số dư tăng từ ¥200 lên ¥228, giờ chuyển từ 06:30 sang 07:00.
2. Vào hồ, kiểm tra không còn thông báo trả tiền. Thả câu, kéo cần, đóng sổ và tải lại. Số đơn ở quán vẫn là 1/3.
3. Mở **Chuyện phố** ngày đầu, tìm hai dấu vết ở công viên và quán cà phê, đến bến xe chọn nhận tiền. Kiểm tra không nhận tiền lần hai.
4. Khi kiểm thử bổ sung, thử ca chưa trả lương, quay lại một nghề đã tạm dừng, mở bản lưu trước Bốn mùa và thử chia sẻ khi thiết bị từ chối quyền sao chép.

### Công đoạn mở cho phiên sau

| Gợi ý nhận việc | Kết quả cần kiểm chứng |
| --- | --- |
| 07 · Claude, đa dạng ngày hội | Trong file sự kiện riêng, thiết kế thử thách khác nhau cho từng mùa. Hiện bốn hội dùng chung điều kiện. Kiểm tra ngày 7/14/21/28 và giới hạn một thưởng mỗi ngày. |
| 08 · Gemini, mỹ thuật pixel | Tạo bộ sprite trang trí theo mùa trong PNG mới bằng Blender. Giữ nguyên nhân vật và va chạm. So sánh ảnh cùng góc máy ở 360 px và máy tính. |
| 09 · Kiểm tra thiết bị và khả năng tiếp cận | Đo độ mượt khi bốn cư dân di chuyển, thử cảm ứng, bàn phím, tắt âm, phóng to chữ và chia sẻ trên thiết bị thật. |

Phạm vi hiện tại là chơi đơn. Chia sẻ gửi lời mời và số loài cá, không gửi bản lưu. Giao dịch giữa người chơi, nhiều người cùng bản đồ, khu mỏ, hẹn hò và đặt đồ tùy ý trong nhà vẫn là ý tưởng để cân nhắc.

## Nhật ký nhận việc

### 06a · Kiểm thử cơ chế Bốn mùa và đổi nghề (Claude, 29/12/2026)

- **Trạng thái** — Xong phần kiểm thử cơ chế. Mốc 06 vẫn mở, xem “Còn lại”.
- **File đã sửa** — `scripts/dodo-seasons.test.cjs` (mới) và mục này trong sổ.
- **Không đụng tới** — `seasons.ts`, `SeasonBoard`, `useResidentWalk.ts`, `NewCityMap`, `CityMenu`, `DoDoGame`, `missions50.ts` và art. Các file này vừa có phiên khác sửa. Lỗi tìm thấy sẽ ghi ở đây.
- **Kết quả lúc 11:24** — 16 kiểm thử mới và 160 kiểm thử game cũ đều đạt. `tsc` sạch. Lint `src/app/game` không có lỗi, còn 1 cảnh báo `<img>` ở `NewCityMap.tsx`. Chưa phát hiện lỗi trong `seasons.ts`.
- **Đã kiểm** — Lịch bốn mùa, đơn hàng cả năm ở ba tiệm, câu cá, quà sinh nhật, sáu chuyện phố, lễ hội, mua đồ, giới hạn nửa đêm, lệnh giả hoặc gửi lại, bản lưu cũ hoặc hỏng, đổi nghề và giữ tiến độ từng nhánh.
- **Đối chiếu với mã** — Mốc 03, 04 và 05 đã có mã dù bảng còn ghi “Chờ”. Phiên đang làm các mốc này tự cập nhật bảng.
- **Còn lại** — Chưa chạy `next build`, chưa chơi thử trên trình duyệt và điện thoại, chưa render lại `tools/dodo-seasons/pixel_items.py`.
- **Cần xem khi chơi thử** — `useResidentWalk.ts` cập nhật vị trí mỗi 100 ms và làm `NewCityMap` vẽ lại, nên đo độ mượt trên máy yếu. Đổi nghề giữa ca cà phê bị từ chối nhưng `Missions50Panel` không báo lý do.

Chạy lại: `node --test scripts/dodo-seasons.test.cjs`

### 06b · Build và chơi thử Bốn mùa trên trình duyệt (Claude, 29/12/2026)

- **Trạng thái** — Đang làm, bắt đầu 11:28.
- **File sẽ sửa** — Mục này trong sổ. Nếu gặp lỗi chặn người chơi, tôi ghi tên file ở đây trước khi sửa.
- **Cách làm** — Build ở bản sao tạm ngoài repo, không dùng `.next`, `.next-dev`, cổng 3000 hay 3001.

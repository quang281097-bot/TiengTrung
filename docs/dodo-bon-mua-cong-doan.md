# DoDo Bốn Mùa · Tổng hợp tiến độ và bàn giao

**Cập nhật ngày 29/12/2026** · Nhánh `feat/dodo-living-city` · [Bản game d4d59cc](https://github.com/quang281097-bot/TiengTrung/commit/d4d59cc5c91c5171e277d82025826343b67d4f52) · [Chơi thử trên Vercel](https://chinese-learning-learner-8aike6q4f-tonydtran1.vercel.app/game/thanh-pho-dodo#bon-mua) · [Hướng dẫn chơi](dodo-noi-dung-game.md#bon-mua)

## Tổng hợp công đoạn

**19 việc đã làm · 1 việc đang làm · 0 việc chưa làm · 1 việc tạm hoãn.** Mục 09 tạm hoãn theo yêu cầu của chủ game. Bản chơi đơn có trên Vercel Preview. Các thay đổi ở mục 13 và 14 mới có trên máy phát triển.

### Đã làm

| Mã | Công đoạn | Kết quả |
| --- | --- | --- |
| 01 | Tách nhánh | Tạo `feat/dodo-living-city` từ `36d7738`, giữ thành phố pixel, Hành trình 50 nhiệm vụ, nông trại và vụ trộm. |
| 02 | Mỹ thuật pixel 2D | Tạo 20 vật phẩm 20×20 bằng Blender. |
| 02a | Chỉnh nội thất và xe đạp | Đặt đèn tránh tivi, chuyển ghế khỏi điểm xuất hiện, chỉnh kích thước ba đồ nội thất và xe đạp. |
| 02b | Vẽ lại nội thất | Đèn lồng có giá đỡ, chậu hoa gốm và ghế bành có đệm dùng bộ hình riêng 120×144 pixel mỗi món. Đã xem trong phòng khách và phòng ngủ. |
| 03 | Nghề và lưu tiến độ | Bốn nhánh nghề, đổi giữa các nhiệm vụ 06–40, nhớ mốc từng nghề, dùng chung giờ, ví và XP. Đã thêm lời nhắc kết ca cà phê trước khi đổi nghề. |
| 04 | Chơi tự do | Ba quầy hàng, nông trại, câu cá, tặng quà, sáu chuyện phố, bốn mùa, ngày hội, nội thất và xe đạp. |
| 05 | Vào game và chia sẻ | Khách vào từ menu hoặc `#bon-mua`. Có giao diện cảm ứng và nút mời bạn trong Giỏ đồ. |
| 05a | Vào nhà | Tính cả khoảng cách tới cửa lẫn nhãn nhà. Đã bấm **Vào Nhà** ngay tại điểm xuất hiện ở cả bốn mùa. |
| 05b | Thanh nhiệm vụ trong nhà | Nhiệm vụ tự xuống dòng bên dưới thông tin nhân vật và túi đi chợ, chừa chỗ cho sơ đồ. Đã thử ở 360×740 và sáu kích thước khác. |
| 06 | Kiểm thử và bản thử | Build Next.js, kiểm tra kiểu và 174/174 kiểm thử trong bộ lệnh bên dưới đã đạt. |
| 06c | Đồng bộ tài khoản | Đăng ký và tặng cá trong Chrome, đăng nhập lại trên Edge. Nghề siêu thị, 12 nhiệm vụ đã xong, ví ¥200, XP, giỏ cá và tình bạn khớp qua PostgreSQL cục bộ. |
| 06d | Quà, ngày hội và chia sẻ | Đã thử trên giao diện cả bốn hội, kiểm tra sau tải lại, chặn tặng quà lần hai. Đã mô phỏng chia sẻ và quyền sao chép. Khi bị từ chối, người chơi có thể chọn đường dẫn để sao chép thủ công. |
| 07 | Thử thách ngày hội | Xuân cắm hoa, hạ cân cá, thu ghép câu, đông thắp đèn. Đã kiểm tra 16 kỳ hội, gồm trả lời sai, quá giờ và nhận thưởng lặp. |
| 08 | Cảnh trí pixel | Blender xuất 12 sprite trong `fair.png`. Biển trang trí đổi theo mùa tại năm địa điểm, không chặn thao tác hoặc thay đổi đường đi. Đã so sánh ở 360 và 1280 px. |
| 10 | Kiểm tra chéo bản 5f82ac3 | Bản d4d59cc chấp nhận cả hai trật tự từ đúng ở câu ngày 63. |
| 11 | Rà lỗi các công đoạn đã làm | Bản d4d59cc khóa thao tác không còn đủ thời gian trước nửa đêm và giải thích cho người chơi. |
| 12 | Kiểm tra lại bản ac0e14e | Đã thử chơi, tải lại và đồng bộ tài khoản giữa hai trình duyệt. |
| 13 | Dọn phố, sửa điều khiển và thời gian trồng cây | Bỏ phần trồng cây ven đường. Ghim chỉ đường để người chơi tự đi. Cà rốt chín sau 6 giờ trong game kể từ lúc tưới xong. |
| 14 | Kiểm tra liên kết nhiệm vụ | Kiểm thử logic từ hồ sơ mới đến hết 50 nhiệm vụ ở từng nghề. Đã sửa lượt đi chợ đầu tiên. [Xem các mốc đã thử trên Chrome](../output/dodo-audit-29dec/kiem-tra-luong-nhiem-vu.md). |

### Đang làm

**15 · Cách chơi dễ hiểu và chơi lâu không chán** — Claude nhận ngày 29/12/2026 theo yêu cầu của chủ game. Phạm vi, file và tiêu chí nằm ở [nhật ký mục 15](#15--cách-chơi-dễ-hiểu-và-chơi-lâu-không-chán-claude-29122026).

### Chưa làm

Không còn việc mở trong phạm vi hiện tại.

### Tạm hoãn

**09 · Thử trên thiết bị thật** — Chủ game yêu cầu tạm dừng kiểm tra trên Android và iPhone. Giữ phiếu bên dưới để dùng khi mở lại mục này.

### Kế hoạch mở rộng

**Chơi cùng bạn bè** — Đã có [kế hoạch multiplayer 2–4 người](dodo-ke-hoach-multiplayer.md). Phần này chưa triển khai và được theo dõi riêng với tiến độ bản chơi đơn.

**Ý tưởng chưa chốt** — Giao dịch giữa người chơi, khu mỏ, hẹn hò và đặt đồ tự do trong nhà. Các ý tưởng này chưa tính vào tổng số việc.

**Cách cập nhật sổ** — Mỗi mã chỉ nằm trong một nhóm. Khi hoàn thành, chuyển dòng sang **Đã làm**, ghi kết quả kiểm tra và commit nếu có, rồi cập nhật số lượng ở đầu bảng. Giữ [nhật ký nhận việc](#nhật-ký-nhận-việc) làm lịch sử từng phiên. Trạng thái hiện tại nằm ở phần tổng hợp này.

**Mỹ thuật bắt buộc theo yêu cầu của chủ game** — Game 2D pixel. Giữ bản đồ, Tiểu Tuyết, Mướp và cư dân hiện hành. Chỉ dùng Blender làm công cụ tạo sprite 2D bằng bảng màu và lưới pixel. Không chuyển sang cảnh 3D, không trộn với thư mục thử nghiệm dodo-25d. Khi phóng to dùng nearest-neighbor.

## Cách tiếp tục bằng Claude, Gemini hoặc Codex

Dán đoạn dưới vào phiên mới có quyền đọc repo. Nếu dùng máy khác, hãy chuyển cả nhánh Git và ảnh đã render.

> Đọc docs/dodo-bon-mua-cong-doan.md và docs/dodo-noi-dung-game.md. Kiểm tra git branch --show-current, git status -sb, git log -3 --oneline. Đối chiếu tiến độ với mã thực tế. Chọn một công đoạn còn mở, ghi tên công đoạn mình nhận, các file sẽ sửa và cập nhật sổ khi xong. Chạy kiểm thử liên quan và báo rõ lỗi còn lại. Không ghi đè phần của người khác. Nếu sửa nhân vật hoặc vật phẩm, sửa nguồn Blender và render lại. Giữ tương thích với bản lưu cũ.

Nếu chạy hai trợ lý cùng lúc, dùng hai worktree từ cùng commit đã bàn giao. Để một bên làm cơ chế và kiểm thử, bên kia làm art hoặc giao diện. Thống nhất tên lệnh và cấu trúc dữ liệu trước. Khi gộp, chạy lại bộ kiểm thử trên nhánh chung. Không đưa khóa truy cập hay file môi trường vào hội thoại.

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
| Ngày hội | `festival.ts` tạo đề theo tuần và kiểm tra chuỗi lựa chọn. `SeasonBoard.tsx` xử lý lượt thử, `seasons.ts` kiểm tra điều kiện và phát thưởng. Chỉ kết quả nhận thưởng được lưu, thoát bảng sẽ đặt lại đề đang làm. |
| Lưu game | `dodoSeasons` là trường tùy chọn. `restoreSeasons` đọc bản lưu cũ. Khi đổi ngày, giữ giỏ cá, bộ sưu tập, kinh nghiệm, nội thất, huy hiệu và kết thúc truyện. Điểm bạn bè dùng `dodoLife.points`. |
| Nghề chính | `missions50.ts`, `Missions50Panel.tsx`. `pausedCareers` ghi mốc riêng. Không đổi khi nhiệm vụ đang chạy hoặc còn ca chưa nhận tiền. |
| Giao diện | `SeasonBoard.tsx`, `SeasonBoard.module.css`, `Furnishings.tsx`. Hiển thị kết quả từ game, kiểm tra vị trí trước khi thao tác. Không cộng tiền trực tiếp trong React. |

### Tạo lại vật phẩm bằng Blender

Đã chạy Blender 4.3.2 ở chế độ nền. Chạy từ gốc repo, thay `blender` bằng đường dẫn chương trình nếu cần.

```sh
blender --background --factory-startup --python-exit-code 1 --python tools/dodo-seasons/pixel_items.py
blender --background --factory-startup --python-exit-code 1 --python tools/dodo-seasons/fair.py
blender --background --factory-startup --python-exit-code 1 --python tools/dodo-seasons/furnishings.py
```

Nguồn Python dùng bảng màu phẳng, viền tối, nền trong suốt và ghi thẳng từng điểm ảnh vào `public/game/seasons/items.png`. Ảnh 80×100 gồm 4 cột × 5 hàng. Mỗi ô 20×20, đánh số từ 0 theo hàng ngang. Hàng đầu là nguyên liệu pha chế, tiếp theo là hàng siêu thị, áo, cá và đồ nhà kèm xe. Khi thêm vật phẩm, giữ nguyên ID cũ. Nếu đổi kích thước, sửa đồng thời `Pixel`, CSS, nội thất và bài kiểm tra kích thước ảnh. Commit cả nguồn lẫn PNG. Người chơi chỉ tải PNG.

Ảnh `public/game/seasons/fair.png` 80×60 có ba hàng. Hàng đầu là biểu tượng bốn hội, hàng hai là cảnh trí đường phố, hàng cuối là bốn màu hoa. Mỗi ô 20×20. `NewCityMap` và `SeasonBoard` đọc cùng ảnh.

Trong nhà, `Furnishings.tsx` đọc `public/game/seasons/furnishings.png` kích thước 360×144. Từ trái sang phải là đèn lồng, chậu hoa và ghế bành. Giữ nguyên thứ tự ID và các giá trị lưu phòng. Cửa hàng vẫn dùng biểu tượng nhỏ từ `items.png`.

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

### Phiếu kiểm tra cho mục 09 · Tạm hoãn

Khi chủ game mở lại mục 09, vào bản Preview bằng chế độ khách. Thử đi bộ qua khu đông người, vào nhà, ra hồ câu, tắt âm, tăng cỡ chữ, mở bảng chia sẻ rồi hủy. Tải lại và đối chiếu số cá. Thử bàn phím ngoài nếu có. Ghi thiết bị, hệ điều hành, trình duyệt và bước tái hiện nếu thấy lỗi.

| Thiết bị | Đi bộ và cảm ứng | Âm thanh và chữ | Chia sẻ và lưu | Kết quả |
| --- | --- | --- | --- | --- |
| Android cấu hình thấp | — | — | — | Chờ máy thật |
| iPhone dùng Safari | — | — | — | Chờ máy thật |

## Nhật ký nhận việc

Các mục dưới đây ghi nhận kết quả tại thời điểm từng phiên chạy. Claude dùng bộ kiểm thử riêng ở 06b. Số lượng kiểm thử của các phiên không cộng dồn.

### 06a · Kiểm thử cơ chế Bốn mùa và đổi nghề (Claude, 29/12/2026)

- **Trạng thái** — Xong phần kiểm thử cơ chế. Mốc 06 vẫn mở, xem “Còn lại”.
- **File đã sửa** — `scripts/dodo-seasons.test.cjs` (mới) và mục này trong sổ.
- **Không đụng tới** — `seasons.ts`, `SeasonBoard`, `useResidentWalk.ts`, `NewCityMap`, `CityMenu`, `DoDoGame`, `missions50.ts` và art. Các file này vừa có phiên khác sửa. Lỗi tìm thấy sẽ ghi ở đây.
- **Kết quả lúc 11:24** — 16 kiểm thử mới và 160 kiểm thử game cũ đều đạt. `tsc` sạch. Lint `src/app/game` không có lỗi, còn 1 cảnh báo `<img>` ở `NewCityMap.tsx`. Chưa phát hiện lỗi trong `seasons.ts`.
- **Đã kiểm** — Lịch bốn mùa, đơn hàng cả năm ở ba tiệm, câu cá, quà sinh nhật, sáu chuyện phố, lễ hội, mua đồ, giới hạn nửa đêm, lệnh giả hoặc gửi lại, bản lưu cũ hoặc hỏng, đổi nghề và giữ tiến độ từng nhánh.
- **Đối chiếu với mã** — Mốc 03, 04 và 05 đã có mã dù bảng còn ghi “Chờ”. Phiên đang làm các mốc này tự cập nhật bảng.
- **Còn lại** — Build và chơi thử đã làm ở 06b. Chưa render lại `tools/dodo-seasons/pixel_items.py`.
- **Cần xem khi chơi thử** — `useResidentWalk.ts` cập nhật vị trí mỗi 100 ms và làm `NewCityMap` vẽ lại, nên đo độ mượt trên máy yếu. Đổi nghề giữa ca cà phê bị từ chối nhưng `Missions50Panel` không báo lý do.

Chạy lại: `node --test scripts/dodo-seasons.test.cjs`

### 06b · Build và chơi thử Bốn mùa trên trình duyệt (Claude, 29/12/2026)

- **Trạng thái** — Xong lúc 11:37. Không sửa mã game.
- **File sẽ sửa** — Mục này trong sổ. Nếu gặp lỗi chặn người chơi, tôi ghi tên file ở đây trước khi sửa.
- **Cách làm** — Build ở bản sao tạm ngoài repo, không dùng `.next`, `.next-dev`, cổng 3000 hay 3001.
- **Build** — `next build` thành công với mã lúc 11:33, không có file môi trường. Chưa chạy bước `prebuild` quét từ điển. 176/176 kiểm thử game đạt, `tsc` sạch.
- **Chơi thử** — Chrome ẩn, khách chưa đăng nhập, cỡ 1280×800 và 390×844 (giả lập cảm ứng). Không có lỗi console. Bảng Bốn mùa không tràn ngang.
- **Đã chạy được** — Mở từ `#bon-mua`, đi ra hồ, câu cá, một đơn ở mỗi tiệm, trọn một chuyện phố, mua bốn món đồ, đồ hiện trong nhà, đi xe, ngủ sang ngày 2, tải lại trang. Bản lưu cũ ở NV 12 nghề siêu thị giữ nguyên nghề, tiến độ và XP.
- **Tải khi cư dân đi lại** — Giả lập CPU chậm 4 lần, luồng chính bận 70–71% khi cư dân đi và 64–65% khi mở bảng, khoảng 140 khung hình/giây. Chưa thấy cần sửa `useResidentWalk.ts`. Vẫn nên thử trên điện thoại thật.
- **Lỗi nhỏ, chưa sửa** — Khi vừa vào phố ở cửa nhà, thanh dưới không có nút “Vào Nhà”. Điểm xuất hiện cách nhãn nhà 62 px, còn bán kính là 56 px (`newCityLayout.ts`, `spawnFor`). Phần này có từ trước Bốn mùa.
- **Cần chỉnh ở mốc 02** — Trong phòng khách, đèn lồng đè lên tivi, ghế bành nằm ngay chỗ nhân vật xuất hiện (`Furnishings.tsx`). Điểm ảnh của đồ trang trí và xe đạp to hơn hẳn nền và nhân vật.
- **Chưa kiểm** — Tài khoản đăng nhập và đồng bộ máy chủ, nút chia sẻ, tặng quà và lễ hội trên giao diện, Safari, điện thoại thật.

### 02a, 05a, 06c, 06d, 07 và 08 · Codex, 29/12/2026

- **Đã hoàn thành trong 5f82ac3** — Sửa hai lỗi trong biên bản 06b và bổ sung bốn thử thách, 16 đề theo tuần, 12 sprite ngày hội. Đã cập nhật hướng dẫn người chơi. Không thay đổi cấu trúc bản lưu.
- **Kiểm tra cơ chế** — TypeScript, 171/171 kiểm thử trong tám file và build Next.js đạt. Còn cảnh báo lint đã có trong dự án. Các đề chạy vào ngày 7, 14, 21 và 28 của từng mùa. Lệnh nhận thưởng cũ bỏ qua thử thách bị từ chối.
- **Kiểm tra giao diện** — Dùng hồ sơ mẫu có đủ điều kiện dự hội vào ngày 7, 35, 63 và 91. Đi từ quán tới quảng trường, giải đề, nhận đúng ¥100, tải lại và kiểm tra không thể nhận lần hai. Kiểm tra cửa nhà và nội thất trên Chrome 360×800 và 1280×840.
- **Kiểm tra đồng bộ** — Chạy ứng dụng và PostgreSQL 17 trong môi trường thử riêng. Dùng tài khoản thử và dữ liệu mẫu ở nghề siêu thị. So sánh bản lưu sau khi tặng cá vàng cho Khả Khả giữa Chrome và Edge. Đã dừng máy chủ thử. Các lệnh kiểm thử tự động ở trên không bao gồm lượt thử trình duyệt này.
- **Preview** — Ảnh `fair.png` trả HTTP 200 và trùng khớp ảnh Blender. Đã thử hội xuân ngày 7 bằng hồ sơ khách mẫu, kiểm tra huy hiệu sau tải lại và vào nhà từ hồ sơ khách mới. Đã dọn cụm PostgreSQL tạm sau khi kiểm thử cục bộ.
- **Phần còn lại** — Đã thử giả lập cảm ứng, tăng chữ lên 18 px, tắt tiếng và chơi bằng bàn phím trên Chrome. Đã mô phỏng API chia sẻ, sao chép thành công và bị từ chối. Chưa kiểm tra bảng chia sẻ hệ thống hoặc hiệu năng trên điện thoại thật. Dùng phiếu 09 cho hai thiết bị này.

### 10 · Kiểm tra chéo bản 5f82ac3 (Claude, 29/12/2026)

- **Trạng thái** — Xong. Bản sửa đang nằm trong thư mục làm việc, chưa commit và chưa có trên Vercel Preview.
- **File đã sửa** — `festival.ts`, `scripts/dodo-seasons.test.cjs` và sổ này.
- **Lỗi đã sửa** — Đề ghép câu ngày 63 chỉ nhận “今晚我们一起赏月”. “我们今晚一起赏月” cũng đúng ngữ pháp nhưng bị báo sai. Nay nhận cả hai. Kiểm thử mới duyệt mọi cách xếp của cả bốn đề thu.
- **Kiểm tra cơ chế** — TypeScript và 172/172 kiểm thử trong tám file đạt. Build Next.js đạt trên bản sao ngoài repo, chưa chạy bước `prebuild` quét từ điển.
- **Kiểm tra giao diện** — Chrome ẩn, hồ sơ khách mẫu, 360×740 giả lập cảm ứng và 1280×800. Ngày 7, 35, 63 và 91 đều đi được tới quảng trường, giải đề và nhận đúng ¥100. Huy hiệu còn sau khi tải lại. Nút **Vào Nhà** dùng được ngay khi ra phố. Không có lỗi console.
- **Còn lại** — Hai lỗi hiển thị 02b, 05b và phiếu 09. Chưa thử Safari.

### 11 · Rà lỗi các công đoạn đã làm (Claude, 29/12/2026)

- **Trạng thái** — Xong, chưa commit. File đã sửa: `seasons.ts`, `SeasonBoard.tsx`, `scripts/dodo-seasons.test.cjs` và sổ này.
- **Lỗi đã sửa** — Gần nửa đêm, các nút tặng quà, bán cá và chuyện phố vẫn sáng nhưng bấm không có gì xảy ra. Nay nút bị khóa và nói rõ lý do. Hồ câu báo đã khuya thay vì báo nhầm là hết lượt. Giao diện và cơ chế dùng chung `fitsToday`.
- **Kiểm tra cơ chế** — TypeScript và 173/173 kiểm thử trong tám file đạt. Chơi ngẫu nhiên khoảng 7.700 ngày trong game, gồm Bốn mùa, đổi nghề và các lệnh trong phố. Không thấy ví âm, giờ chạy lùi, lỗi lưu hoặc lệnh bị từ chối sai.
- **Kiểm tra giao diện** — Bản build tạm ngoài repo, dùng CSS trong nhà của commit b590a91. Đã thử câu cá, bán cá lúc 23:52 và 23:57, vào nhà, hội ngày 7, 63 và 91.
- **Không phải lỗi** — Vạch câu cá vẫn chạy khi thiết bị bật Giảm chuyển động.
- **Chưa kiểm** — Đồng bộ tài khoản, Safari và các thay đổi 02b, 05b đang làm dở.

### 02b và 05b · Nội thất và thanh nhiệm vụ (Codex, 29/12/2026)

- **Đã hoàn thành** — Commit `d4d59cc` gồm 02b, 05b và hai sửa lỗi 10, 11 do Claude ghi ở trên. Bộ tám file kiểm thử đạt 174/174. Build riêng đã chạy cả bước quét từ điển.
- **Nội thất** — Đã xuất ảnh nền trong suốt bằng Blender 4.3.2. Thử đặt cả ba món vào phòng khách, sau đó đặt trong phòng ngủ trên hồ sơ mẫu. Đi bộ từ phòng khách lên phòng ngủ, kiểm tra kích thước so với Tiểu Tuyết và vị trí của đèn so với tivi và nút thắt đỏ.
- **Thanh nhiệm vụ** — Chrome mô phỏng 320×640, 360×740, 375×812, 430×900, 740×360, 768×1024 và 1280×800. Thử thêm trường hợp có túi đi chợ ở 320, 360 và 390 px. Đo vùng hiển thị của nút “Mướp mất tích!” so với thẻ tên, đồng hồ, nút âm thanh, túi, sơ đồ và nút thu phóng. Không chồng lấn hoặc cắt chữ. Bấm nhiệm vụ mở đúng sơ đồ chỉ cửa ra phố.
- **Mục 09** — Chỉ thử bằng trình duyệt trên máy tính theo yêu cầu. Chưa thử Android hoặc iPhone thật.

### 12 · Kiểm thử lại toàn bộ công đoạn (Claude, 29/12/2026)

- **Trạng thái** — Xong trên bản `ac0e14e`. Không thấy lỗi mới, không sửa mã game. Chỉ sửa sổ này.
- **Kiểm tra cơ chế** — TypeScript, build có bước quét từ điển và 174/174 kiểm thử game đạt. Các file kiểm thử còn lại của dự án cũng đạt, gồm sáu bài cần PostgreSQL. Chơi ngẫu nhiên thêm khoảng 4.300 ngày trong game, không thấy lỗi.
- **Kiểm tra giao diện** — Chrome ẩn, 360×740 và 1280×800. Khách mới vào từ `#bon-mua`, làm một đơn ở mỗi tiệm, xong một chuyện phố, mua và đổi chỗ đèn lồng, ngủ sang ngày 2, tải lại. Cả bốn hội, vào nhà và nội thất đều chạy đúng. Riêng ở 360×740 đã thử câu cá, tặng quà, đổi nghề rồi quay lại, khóa nút lúc khuya và thanh nhiệm vụ trong nhà. Chia sẻ thử ở 1280×800.
- **Đồng bộ tài khoản** — PostgreSQL tạm. Bản lưu trên Chrome và Edge khớp nhau. Khi hai máy lệch nhau, game hỏi chọn bản lưu, đã thử chọn bản tài khoản.
- **Chưa kiểm** — Render lại sprite vì không tìm thấy Blender, Safari, điện thoại thật, bản Vercel và nông trại trên giao diện.

### 13 · Phố tự do, di chuyển và thu hoạch (Codex, 29/12/2026)

- **Phố tự do** — Gỡ sáu chậu cây ven đường và mục Vườn nhỏ. Bản lưu cũ vẫn giữ dữ liệu chậu cây. Ba chuyến đi, bưu thiếp và Nông trại ven hồ vẫn hoạt động.
- **Di chuyển** — Thử bấm nền phố, chạm điểm ở xa và ghim Bến xe. Nhân vật phải đứng yên cho đến khi người chơi dùng cần, WASD hoặc phím mũi tên. Kiểm tra cả quầy siêu thị, bàn cà phê và đồ cần dọn trong nhà.
- **Thu hoạch** — [Bảng giờ của tám cây trồng](dodo-noi-dung-game.md#nong-trai). Đã đi bộ vào trại, kiểm tra cà rốt tưới lúc 09:00 còn 5 phút lúc 14:55, thu được lúc 15:00 và vẫn có trong kho sau khi tải lại.
- **Cổng trại** — Cầu thang cuối phố Tây giữa công viên và tiệm hoa có biển 农场. Giữ điểm `farm` riêng với `park` khi gộp các thay đổi bản đồ. Đã thử vào bằng E, ghim từ bản đồ, dẫn đường nhiệm vụ 06, quay ra đúng vị trí và đi tiếp tới điểm câu cá. Ảnh Chrome ở [1280 px](../output/dodo-audit-29dec/sau-sua/farm-steps-1280-stairs.jpg), [360 px](../output/dodo-audit-29dec/sau-sua/farm-steps-360-approach.jpg) và [390 px](../output/dodo-audit-29dec/sau-sua/farm-steps-390-bottom.jpg).
- **Kiểm tra cục bộ** — TypeScript và 186/186 kiểm thử trong chín tệp, gồm cả trình sửa bản đồ. Đã thử trên Chrome mô phỏng kích thước màn hình điện thoại. Mục 09 vẫn tạm hoãn.

### 15 · Cách chơi dễ hiểu và chơi lâu không chán (Claude, 29/12/2026)

- **Trạng thái** — Đang làm. Đợt 1 đã chép vào đây và đạt 201/201 kiểm thử, chưa commit. Khi commit cần đưa cả các file mới. Đợt 2 đã xong trong bản sao ngoài repo, chờ chủ game đồng ý mới chép.
- **Đợt 1** — Màn nói chuyện chỉ còn người nói, câu hỏi và câu trả lời. Menu có nút **Chơi** và **Chơi tự do**. Bỏ bảng tự mở khi vừa vào phố, bà Lâm gọi và đường vàng dẫn tới bà. Năm nhiệm vụ đầu chỉ hiện việc đang làm, bản đồ và menu. Sau đó gộp Phố tự do và Bốn mùa vào bảng **Hôm nay**. Sửa phím WASD khi bật bộ gõ tiếng Việt và biển địa điểm đè nhau.
- **Đợt 2** — Quán cà phê dùng đủ 18 kiểu pha và 12 cách gọi món. Làm sai lần đầu khách nhắc lại câu, lần hai mới có gợi ý, đúng ngay thì thêm tiền. Cá theo mùa, mưa và buổi tối. Hàng mới mỗi tuần trong tiệm đồ.
- **File sẽ sửa** — `CityMenu.tsx`, `DoDoGame.tsx`, `NewCityMap.tsx`, `NewCityMap.module.css`, `Missions50Panel.tsx`, `DodoBoard.tsx`, `SeasonBoard.tsx`, `OpenCityPanel.tsx`, `seasons.ts`, `cafeLesson.ts`, `gameKeys.ts` và các chỗ nghe phím, `Furnishings.tsx`, `tools/dodo-seasons/`, kiểm thử liên quan, hướng dẫn chơi và sổ này.
- **Tiêu chí** — Hai lần bấm tới câu tiếng Trung đầu tiên. Ở 390×844 và 360×740, câu hỏi và đủ ba câu trả lời hiện cùng lúc. Bản lưu cũ, `#bon-mua` và việc tự đi bộ giữ nguyên.

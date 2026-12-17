# Agent.md — Quy Chuẩn Tạo & Bảo Trì Bài Học HSK (DoDo. Chinese Learning)

Tài liệu này là **hướng dẫn chuẩn bắt buộc** dành cho AI Agent và lập trình viên khi biên soạn bài học mới (HSK 1 Bài 6–15, HSK 2–6) hoặc chỉnh sửa nội dung khóa học trong dự án **DoDo.** (`chinese-learning-learner`).

---

## 0. QUY TẮC TUYỆT ĐỐI KHÔNG ĐƯỢC VI PHẠM

- **TUYỆT ĐỐI KHÔNG** được tự ý viết các từ/nhãn **"nguồn"**, **"mẫu"**, **"trích dẫn"** (hoặc dẫn link nguồn gốc, nguồn sách, nguồn audio, trích dẫn từ sách/trang ngoài) ở bất kỳ đâu trên giao diện người dùng, nội dung bài học, đề thi hay dữ liệu hiển thị.
- Nếu có bất kỳ trường hợp nào dự định viết **"nguồn"**, **"mẫu"**, hoặc **"trích dẫn"**, **BẮT BUỘC phải dừng lại và hỏi người dùng xác nhận có cho viết không** trước khi thêm vào code hoặc nội dung.

---

## 1. Kiến trúc tổng quan khóa học HSK

- **Giáo trình tham chiếu:** Bộ 《新HSK教程》 (chuẩn HSK 3.0).
  - **Nguồn sách giáo khoa gốc HSK 1 (《新HSK教程 1》 Textbook):**
    - AnyFlip chính thức: `https://online.anyflip.com/tipgo/pkak/mobile/index.html`
    - FlipHTML5 dự phòng để đối chiếu nội dung và số trang `https://online.fliphtml5.com/Leo_Ebooks/zvwq/` (`printedPage = flipIndex - 14`).
  - **Nguồn sách bài tập HSK 1 (《新HSK教程 1 学练手册》 Workbook — FlipHTML5):** `https://online.fliphtml5.com/zpmay/fuqd/` (140 trang, kích thước chuẩn `978 × 1417.5`, quy đổi trang in `printedPage = flipIndex - 2`). Tranh hiển thị trong bài học và bài tập HSK 1 theo mục 1.1.
  - **Nguồn Audio phòng thu gốc Sách bài tập HSK 1 (MP3):** `https://audiotiengtrung.com/sbt-hsk-1-file-nghe-giao-trinh-chuan-hsk/` (34 track MP3 trong `data-shortcode-data`, tải trực tiếp qua `webContentLink` Google Drive vào `public/audio/hsk1-wb/<N>-<part>.mp3`).
  - **Nguồn Audio phòng thu gốc HSK 1 (MP3):** `https://audiotiengtrung.com/audio-giao-trinh-chuan-hsk-1-ban-3-0/` — mục *Audio Giáo trình chuẩn HSK 1 New (HSK 3.0)* (lưu vào `public/audio/hsk1/<N>-<track>.mp3` và đăng ký tại `src/data/hsk1OfficialAudio.ts`).
  - **Nguồn chính thức khóa học HSK 2 (《新HSK教程 2》 — Baulchino New HSK 2026):**
    - Trang tổng hợp sách New HSK 2026: `https://www.baulchino.com/new-hsk-books-2026`
    - Giáo trình gốc (Textbook PDF, 15 bài, trang `001–140`, `printedPage = pdfPage - 16`): `https://cdn.baulchino.com/new-hsk-books/hsk-course-2.pdf` (đối chiếu nội dung và số trang, dùng tranh ở mục 1.2 để hiển thị).
    - Sách bài tập (Workbook PDF): `https://cdn.baulchino.com/new-hsk-books/hsk-course-2-workbook.pdf`
    - Sách tập viết chữ Hán (Writing PDF): `https://cdn.baulchino.com/new-hsk-books/hsk-course-2-writing.pdf`
    - Nguồn Audio phòng thu gốc HSK 2 (120 track MP3 `1-1.mp3` .. `15-8.mp3`, 8 track/bài): `https://www.baulchino.com/new-hsk-audios-2026#hsk-2` (gói ZIP `https://cdn.baulchino.com/new-hsk-books-audios/HSK-2-textbook-audio-files.zip`, lưu vào `public/audio/hsk2/<N>-<track>.mp3` và đăng ký tại `src/data/hsk2OfficialAudio.ts`).
- **Cấu trúc bài học:**
  - **HSK 1:** Gồm đúng **6 Slide tương tác** thống nhất (`Bài khóa 1–3`, `Bảng Từ vựng`, `Vè luyện âm / Trứng phục sinh`, `Kiểm tra & Tổng kết`).
  - **HSK 2:** Gồm đúng **7 Slide tương tác** thống nhất (vì mỗi bài 《新HSK教程 2》 có **4 bài khóa**: 3 bài hội thoại `课文 1–3` + 1 bài tự sự `课文 4 叙述体`, kèm `Bảng Từ vựng & Nét viết`, `Hoạt động lớp học & Trứng phục sinh`, `Bài tập tổng hợp & Kiểm tra`), nạp động theo từng bài từ Server Component (`loadHsk2Lesson`) để giữ bundle `/learn` gọn nhẹ.
  1. **Slide 1 — Mục tiêu & Bài khóa 1 (`课文 1`)**: Mục tiêu bài học (Trung – Pinyin – Việt – Anh), hình minh họa theo bài khóa, hội thoại có loa từng câu + audio gốc MP3, hộp Từ mới (`生词`), mẹo Tiểu Ngữ (`小语助力`), điểm ngữ pháp (`小语讲堂` nếu có), hoạt động luyện tập.
  2. **Slide 2 — Bài khóa 2 (`课文 2`)**: Cấu trúc tương tự Slide 1.
  3. **Slide 3 — Bài khóa 3 (`课文 3`)**: Cấu trúc tương tự Slide 1.
  4. **Slide 4 — Bảng Từ vựng tổng hợp (`生词表`)**: Bảng 7 cột (`STT`, `Chữ Hán`, `Loại từ`, `Pinyin`, `Nghĩa tiếng Việt`, `Nghe`, `Thao tác`), hỗ trợ:
     - Click trực tiếp chữ Hán hoặc nút **`Nét viết →`** để mở **Slide Phân tích bộ thủ, Ô Mễ viết từng nét & Mẹo nhớ**.
     - Nút **`Tra từ`** mở cửa sổ tra từ trực tiếp (`FloatingDictionaryChat`).
     - Nút **`Thêm tất cả vào Flashcard`** (lưu toàn bộ từ vựng của bài vào sổ ôn tập).
     - Nút **`In phiếu A4 luyện chữ`** (chuyển sang `/writing?chars=...`).
  5. **Slide 5 — Vè luyện âm (`跟读绕口令`) & Trứng phục sinh (`小语的彩蛋`)**: Luyện phát âm từng chữ/từng câu, thẻ mẫu thanh điệu/thanh mẫu, và hộp **Quy tắc biến điệu (`sandhiRule`) kèm danh sách ví dụ có loa nghe**.
  6. **Slide 6 — Kiểm tra nhanh & Tổng kết**: 5–6 câu trắc nghiệm trọng tâm (`QUIZ`), bài tập dịch bổ sung (nếu có), và màn hình tổng kết **"Chúc mừng bạn đã hoàn tất bài học!"** khi hoàn tất.

---

### 1.1. Nhân vật và phong cách minh họa HSK 1

**Giữ nguyên nội dung bài học và nội dung chính của tranh.** Trước khi vẽ, đọc hội thoại, mô tả ảnh (`alt`) và yêu cầu bài tập. Ghi rõ ai làm gì với ai, ở đâu, có bao nhiêu người và đồ vật, chi tiết nào quyết định đáp án. Giữ nguyên cả hướng chỉ tay, vị trí tương đối, thời điểm và cảm xúc nếu chúng mang nghĩa. Không sửa lời thoại, từ vựng, âm thanh hay đáp án để khớp với tranh mới.

#### Ảnh mẫu cần mở trước khi vẽ

- **Nhận diện nhân vật** — [Bảng 16 chân dung](public/lessons/hsk1-art/cast.webp). Tra `id` trong `HSK1_L<N>_SPEAKERS` của `src/data/hsk1Lesson<N>Data.ts`. Đếm ô từ 1, trái sang phải, trên xuống dưới, mỗi hàng 4 ô. Dùng đúng ô kể cả khi hai người có cùng tên vai trò.
- **Nét vẽ và ánh sáng** — [Bài 1, slide 1](public/lessons/hsk1-lesson1/office-greeting.webp). Tiểu Ngữ đứng bên trái ôm sách, cô Vương Nhất Phi ngồi bên phải. Dùng [các cảnh lớp học](public/lessons/hsk1-lesson1/classroom.webp) để đối chiếu cùng nhân vật ở góc khác.
- **Bài tập** — [Tranh hội thoại](public/lessons/hsk1-wb-lesson1/dialogues.webp) làm mẫu cho cảnh có bối cảnh. [Thẻ từ vựng](public/lessons/hsk1-wb-lesson1/vocabulary.webp) làm mẫu cho hình tách riêng trên nền trắng.

#### Bảng nhận diện

| Ô | ID | Nhân vật | Đặc điểm cần giữ và trang phục mẫu |
|---|---|---|---|
| 1 | `chen_tianzhong` | 陈天中 · Trần Thiên Trung | Nam du học sinh Thái Lan. Tóc đen ngắn, mái dày vuốt lệch hơi rối, lông mày đậm, không kính. Áo thun xanh navy. |
| 2 | `bai_jiayue` | 白家月 · Bạch Gia Nguyệt | Nữ du học sinh Pháp. Tóc vàng mật ong gợn sóng ngang vai, mái thưa, khuyên ngọc trai. Áo tím nhạt. |
| 3 | `li_wen` | 李文 · Lý Văn | Nam sinh viên Trung Quốc. Tóc đen rẽ giữa, mái cong hai bên, kính đen mảnh bo tròn. Áo có mũ xanh rêu. |
| 4 | `anni` | 安妮 · Annie / An Nhi | Nữ du học sinh. Tóc nâu hạt dẻ dài qua vai, uốn sóng lớn, rẽ ngôi, khuyên ngọc trai thả. Sơ mi màu san hô. |
| 5 | `wang_yixue` | 王一雪 · Vương Nhất Tuyết | Chị của Nhất Phi, vợ Lưu Minh. Tóc sẫm uốn nhẹ buộc thấp lệch bên, vài lọn ôm má, khuyên ngọc trai. Áo khoác len cam đất ngoài áo kem. |
| 6 | `liu_ming` | 刘明 · Lưu Minh | Bác sĩ, chồng Nhất Tuyết. Mặt hơi vuông, tóc đen cắt gọn, trán thoáng, sơ mi xanh da trời nhạt. Có thể khoác blouse trắng ở bệnh viện. |
| 7 | `yang_tongle` | 杨同乐 · Dương Đồng Lạc | Nam đồng nghiệp của Nhất Tuyết. Tóc đen rẽ lệch, mái cong phủ một phần trán. Sơ mi trắng, cà vạt xanh cổ vịt khi đi làm. |
| 8 | `liu_xiaoxue` | 刘小雪 · Lưu Tiểu Tuyết | Con gái của Nhất Tuyết và Lưu Minh, chị Tiểu Minh. Mặt tròn, mái thưa, tóc buộc hai bên bằng nơ hồng. Áo hồng. |
| 9 | `liu_xiaoming` | 刘小明 · Lưu Tiểu Minh | Em trai Tiểu Tuyết. Bé trai nhỏ hơn chị, má tròn, tóc đen ngắn lòa xòa trên trán. Áo thun trắng. |
| 10 | `hu_yisheng` | 胡医生 · Bác sĩ Hồ | Nam bác sĩ trẻ, đồng nghiệp Lưu Minh. Mái đen gợn sóng, khẩu trang xanh y tế, ống nghe, blouse trắng ngoài áo xanh. |
| 11 | `shouhuoyuan_1` | 售货员 · Nữ nhân viên cửa tiệm | Tóc nâu sẫm búi thấp, lọn tóc cong cạnh má. Sơ mi kem, tạp dề xanh lá có cúc vàng. |
| 12 | `shouhuoyuan_2` | 售货员 · Người bán hoa quả | Nam trung niên, mặt đầy, đuôi mắt có nếp cười, mũ nâu dẹt. Sơ mi ca rô vàng, dây tạp dề xanh. |
| 13 | `fuwuyuan_1` | 服务员 · Nữ phục vụ quán cà phê | Tóc sẫm búi cao trên đỉnh đầu, vài lọn tóc mai. Sơ mi trắng, tạp dề đỏ san hô. |
| 14 | `fuwuyuan_2` | 服务员 · Nam phục vụ nhà hàng | Nam trẻ, tóc đen ngắn, mái rẽ lệch bồng nhẹ. Sơ mi trắng, dây tạp dề nâu nhạt. |
| 15 | `wang_yifei` | 王一飞 · Vương Nhất Phi | Cô giáo tiếng Trung, em gái Nhất Tuyết. Tóc đen dài thẳng thả qua vai, khuyên ngọc trai thả. Blazer kem, sơ mi xanh cổ vịt. |
| 16 | `xiaoyu` | 小语 · Tiểu Ngữ | Trợ giảng AI mang hình dáng cô gái trẻ. Tóc đen nâu dài gợn sóng, buộc đuôi ngựa cao bằng dây xanh ngọc, tai nghe xanh ngọc có mic, áo len xám nhạt. Không vẽ thành robot. |

**Nhóm `students` (学生们) của Bài 1** dùng mẫu ở ô trên bên phải của [tranh lớp học](public/lessons/hsk1-lesson1/classroom.webp). Từ trái qua phải là nam tóc đen áo xanh navy, nữ tóc vàng áo tím nhạt và nữ tóc nâu búi thấp áo xanh lá. Chân dung nhóm ở góc dưới bên phải. Không tự gán tên riêng cho từng người trong nhóm.

#### Cách giữ cùng nét vẽ qua các bài

- **Chất liệu và màu sắc** — Gouache vẽ tay trên giấy có vân mịn, mảng màu chồng lớp, thấy nét cọ ở tóc, nếp vải và tán lá. Viền mềm, bóng đổ có màu. Phối vàng nắng, kem, cam đất với xanh ngọc, xanh lá và xanh trời. Ánh nắng lọc qua cửa sổ khi phù hợp với thời gian, địa điểm.
- **Khuôn mặt và dáng** — Giữ dáng mặt, tỉ lệ tuổi, đường ngôi, độ dài tóc, kính và phụ kiện nhận diện theo đúng ô mẫu. Mắt nâu đậm có điểm sáng, mũi nhỏ, má ửng hồng. Hướng mắt và cử chỉ theo lời thoại. Khi ốm, ngạc nhiên hay lo lắng, thể hiện đúng cảm xúc. Chỉ đổi trang phục theo tình huống và giữ nhất quán giữa các cảnh liên tiếp.
- **Bố cục** — Ưu tiên trung cảnh, tách rõ từng người, chừa chỗ cho bàn tay và vật được nhắc đến. Giữ nền vừa đủ gợi bối cảnh. Tránh nét viền đen dày, ảnh chụp, 3D bóng nhựa, chữ trang trí, logo và watermark.

#### Mẫu prompt dùng lại

Đính kèm tranh Bài 1 làm mẫu nét vẽ và `cast.webp` làm mẫu nhận diện khi có nhân vật. Ghi rõ số ô, hàng, cột, đặc điểm và vị trí của từng người. Nếu có cảnh đã duyệt của cùng nhân vật, đính kèm để đối chiếu trang phục. Thay các phần trong ngoặc vuông trước khi tạo ảnh.

```text
Use reference 1 for painting style and lighting only. Use reference 2 (4 × 4 cast)
for character identity. Count cells from the top left, across each row.
Draw only [participants and exact count]. For each person match [cell, row, column,
face, hair, signature accessories, outfit, position]. Keep each identity distinct.
Scene: [place, time, who does what to whom, gaze, gesture, expression].
Preserve [essential objects, counts, positions and clues needed to answer the exercise].
Warm hand-painted gouache on finely textured paper, layered brushwork, soft edges,
expressive dark eyes, rosy cheeks, natural poses, warm cream and terracotta with
teal and leafy greens. Keep faces, hands and key objects clear of the crop edges.
Output [one scene with aspect ratio OR specified sheet layout in reading order].
Do not reproduce the reference grid or import its background or extra people.
No heavy outlines, photorealism, glossy 3D, captions, logos or watermarks.
```

**Ví dụ cho Bài 1, slide 1** — `Left: Xiaoyu (cell 16, row 4, column 4), high wavy ponytail and teal headset, standing with two books. Right: Wang Yifei (cell 15, row 4, column 3), long straight hair, pearl earrings and cream blazer, seated behind her desk. They look at each other and wave hello. One 3:2 landscape scene.`

#### Kiểm tra trước khi thay ảnh

1. So mặt và phụ kiện với đúng ô trong bảng. Kiểm tra số người, hành động, đồ vật và đáp án theo từng cảnh. Nếu sai, sửa tranh và giữ nguyên dữ liệu học.
2. Giữ tỉ lệ của vị trí hiển thị. Tranh đơn như slide 1 dùng khung ngang 3:2. Các bảng cảnh như [campus.webp](public/lessons/hsk1-art/campus.webp) có 2 cột × 3 hàng. Thẻ từ có 4 cột × 5 hàng, mỗi hình nằm gọn trên nền trắng. Tra đúng tên bảng và số ô trong dữ liệu, tránh suy ra từ số bài.
3. Xem từng vùng cắt trên slide thực tế, kể cả slide 1, ảnh đại diện và bài tập. Không để lẹm mặt, mất đồ vật hay lẫn hình ô bên cạnh. Giữ nguyên thứ tự 16 ô của `cast.webp`. Khi cần nhân vật mới, lưu mẫu riêng và bổ sung ID, ảnh tham chiếu cùng mô tả vào mục này.

---

### 1.2. Minh họa tiếp nối cho HSK 2 và HSK 3

Giữ phong cách và khuôn mặt ở mục 1.1. Đối chiếu tuổi, trang phục, vai trò và quan hệ theo từng bài. Ví dụ trong HSK 3, Tiểu Tuyết 14 tuổi và Tiểu Minh 7 tuổi. Xem [cảnh ở trường](public/lessons/hsk3-art/study.webp) và [cảnh ở sân bay](public/lessons/hsk3-art/arrival.webp). Lý Văn đeo kính, mặc áo đen khi đến sân bay theo đúng hội thoại Bài 1.

- HSK 2 dùng [bảng nhân vật chung](public/lessons/hsk1-art/cast.webp) và hai chân dung cuối trong [bảng luyện tập B](public/lessons/hsk2-art/practice-b.webp). Ô 11 là ông nội Lưu (`liu-yeye`), ô 12 là nữ lễ tân khách sạn (`fuwuyuan`).
- HSK 3 dùng bảng chung và [bảng chân dung bổ sung](public/lessons/hsk3-art/portraits.webp) gồm 4 cột × 4 hàng. Đếm ô như mục 1.1. ID của nhân vật phụ cần tra theo đúng cấp học.

| Ô | ID trong HSK 3 | Đặc điểm nhận diện |
|---|---|---|
| 1 | `waiter` | Nữ phục vụ nhà hàng, búi tóc cao, sơ mi trắng và tạp dề đen. |
| 2 | `xiao-li` | Tài xế Tiểu Lý, nam trẻ, tóc đen rẽ lệch, sơ mi trắng. |
| 3 | `dianyuan` | Nam bán trái cây, tóc ngắn, áo thun trắng và tạp dề xanh. |
| 4 | `classmate`, `tongxue` | Bạn cùng lớp Tiểu Tuyết ở Bài 10 và 17, nam sinh tóc cắt ngắn, kính đen chữ nhật, áo đồng phục trắng. |
| 5 | `li-laoshi` | Cô Lý, tóc ngắn ngang cằm, áo xám. |
| 6 | `colleague` | Nữ đồng nghiệp, tóc đen dài thẳng, sơ mi xanh nhạt. |
| 7 | `fuwuyuan` | Nữ nhân viên cửa hàng thú cưng, tóc buộc thấp, tạp dề kem. |
| 8 | `li-shushu` | Bố Lý Văn, tóc thưa ở trán, áo khoác len đỏ rượu. |
| 9 | `zhang-ayi` | Mẹ Lý Văn, tóc ngắn, đeo kính, áo len đỏ. |
| 10–16 | Nhóm `emotions` | Cùng một cô gái tóc nâu áo tím với bảy biểu cảm của Bài 17. |

Tra `art` trong dữ liệu bài để xác định bảng và ô. Với HSK 2 và HSK 3, lưu ảnh trong `public/lessons/hsk<N>-art/` và khai báo kích thước, đường chia trong `src/data/hsk<N>Sheets.ts`. Các bảng bài tập có thể dùng chung giữa hai bài. Khi thay một ô, kiểm tra tất cả vị trí tham chiếu tới ô đó. Giữ chữ và số cần chính xác trong bảng bằng HTML như thời khóa biểu và bảng luyện câu ở [Hsk3ImageCrop.tsx](src/components/practice/Hsk3ImageCrop.tsx).

---

### 1.3. Giáo trình HSK 4

- Trang đầu dùng `goals` và `warmup`. Giữ hai câu hỏi theo cặp và thứ tự hình của từng bài. Bài 5 có thêm phần ghép hương vị. Phần `comprehensive` bám theo 综合练习 của từng tập, tách khỏi Tự luyện. Dấu `~` là một ô điền, chỉ số đáp án bắt đầu từ 0. Ghi rõ các hiệu đính ở `editorNote`. Câu tự viết chỉ có ví dụ tham khảo.
- Mỗi dòng bài khóa có `meaningVi` riêng. `grammar.lineIndex` bắt đầu từ 0, `markers` chứa các cụm chữ có thật trong dòng đó. Kiểm tra lại vị trí và phần giải thích khi thay đổi cách ngắt câu.
- Giải thích ngữ pháp HSK 4 lấy từ mục 小语讲堂 của đúng bài khóa trong hai tập giáo trình. Giữ đủ các cách dùng, điều kiện và phạm vi mà bài giới thiệu. Lưu số trang in trong `grammar.sourcePages` và phần giải thích tiếng Việt trong `grammar.explanation`. Ví dụ và bài tập có thể biên soạn thêm theo điểm ngữ pháp đó, có nhãn phân biệt với phần giải thích theo sách.
- Liên kết trong bảng từ vựng mở hướng dẫn viết theo tham số `word`. Các từ trong bài khóa vẫn cho tra nhanh. Dữ liệu nét theo bài và nguồn giấy phép ở `public/lessons/hsk4-writing/`, hình bài tập ở `public/lessons/hsk4-practice/`.

- Hai tập 4A và 4B có 10 bài mỗi tập. Bài 11 bắt đầu lại từ trang 001 của 4B. Mỗi tệp trong `src/data/hsk4/` gồm hai hội thoại, hai bài đọc và từ mới theo thứ tự từng bài khóa. Kiểm tra chữ Hán với trang sách và MP3, đặc biệt các trang có lời dịch tiếng Việt thay cho tiếng Trung.
- Mỗi bài có 8 MP3 ở `public/audio/hsk4/`. Bài khóa thứ k dùng bản nghe 2k−1 cho nội dung và 2k cho từ mới. Giữ nguyên cả danh từ riêng. Phần `summaryVi` là tóm tắt nội dung. Các câu hỏi nghe hiểu, điền từ và chọn nghĩa phục vụ tự luyện.
- Dùng bảng nhân vật ở mục 1.1. Xem [prompt và tranh HSK 4](docs/hsk4-illustrations.md), `Hsk4Scene.tsx` và `hsk4Sheets.ts` để xác định đúng ô tranh. Nội dung hội thoại do giáo trình quyết định. Khi sai vai nhân vật, sửa tranh.
- Mục lục ở `/lessons?level=4`. Sau khi cập nhật, chạy `node scripts/check-hsk4.mjs`, kiểm tra lượt nghe và ôn tập theo bài. Trên cơ sở dữ liệu đã tồn tại, tệp `database/migrations/2026-12-14-hsk4.sql` đăng ký 20 bài để lưu tiến độ.

## 2. Quy trình từng bước để thêm 1 Bài học HSK mới

Giả sử cần thêm **HSK 1 – Bài `N`** (ví dụ Bài 6):

### Bước 1: Chuẩn bị tài nguyên tĩnh (Ảnh & Audio gốc)
1. **Tranh minh họa HSK 1 (`.webp`)** theo mục 1.1.
   - Lưu tranh mới trong `public/lessons/hsk1-art/`. Dùng [hsk1Art.ts](src/data/hsk1Art.ts) để khai báo bảng ảnh và chọn ô bằng `picture(page, sheet, cell, alt)` hoặc xác định vùng cắt bằng `illustrationSheet`.
   - Giữ `page` để đối chiếu nội dung. Tính tọa độ theo tranh mới. Với giờ, ngày tháng và sơ đồ cần chính xác, dùng `diagram` nếu đã có kiểu tương ứng.
2. **Audio phòng thu gốc (`.mp3`):**
   - Đặt vào thư mục `public/audio/hsk1/<N>-1.mp3`, `<N>-2.mp3`, ...
   - Đăng ký đầy đủ metadata vào `HSK1_OFFICIAL_AUDIO_TRACKS` trong `src/data/hsk1OfficialAudio.ts` với đúng `category: 'text' | 'newwords' | 'tonguetwister'`.

### Bước 2: Tạo file dữ liệu bài học `src/data/hsk1Lesson<N>Data.ts`
File dữ liệu phải export đủ **8 khối chuẩn** (khớp kiểu dữ liệu trong `hsk1Lesson1Data.ts` và `hsk1Lesson3Data.ts`):
- `HSK1_L<N>_META`: `{ course, lessonNumber, pageRange, titleZh, titlePinyin, titleEn, titleVi }`
- `HSK1_L<N>_XIAOYU_TIP_AVATAR_CROP` dùng `Hsk1Picture`, ví dụ `picture(page, 'cast', 16, 'Tiểu Ngữ')`. Bài 1 có vùng cắt riêng trong `classroom.webp`.
- `HSK1_L<N>_SPEAKERS`: danh sách nhân vật thoại (`id, nameZh, namePinyin, nameVi, roleVi, voiceIndex, avatarCrop`)
- `HSK1_L<N>_OBJECTIVES`: mảng mục tiêu (`id, zh, pinyin, en, vi`)
- `CHAR_DETAILS_L<N>`: bản đồ phân tích chi tiết từng chữ Hán (`Record<string, Hsk1CharacterBreakdown>`) — **xem Mục 3 bên dưới về quy tắc bút thuận bắt buộc!**
- `HSK1_L<N>_VOCABULARY`: mảng `Hsk1VocabEntry[]` (gồm cả từ thường và `isProperNoun: true` cho danh từ riêng; mỗi từ gắn mảng `characters` lấy từ `CHAR_DETAILS_L<N>`)
- `HSK1_L<N>_TEXT_SLIDES`: mảng 3 bài khóa (`textNumber: 1 | 2 | 3`, `turns`, `vocabIds`, `grammarPoints`, `activities`, `sceneImage`, `xiaoyuTip`)
- `HSK1_L<N>_TONGUE_TWISTER`: vè luyện âm + `bonusContent` (**bắt buộc có `sandhiRule.examples`** với 3–4 ví dụ minh họa có `hanzi`, `pinyin`, `speakPinyin`, `vi`)
- `HSK1_L<N>_QUIZ`: 5–6 câu `QuizItem[]` kiểm tra từ vựng, biến điệu, ngữ pháp trọng tâm của bài.

### Bước 3: Đăng ký bài học vào Slide Deck & Trang `/learn`
1. **`src/components/practice/Hsk1Lesson1Slides.tsx`:**
   - Import toàn bộ export từ `src/data/hsk1Lesson<N>Data.ts`.
   - Mở rộng kiểu `SupportedHsk1LessonNumber = 1 | 2 | ... | N`.
   - Khai báo `LESSON_<N>_BUNDLE: UnifiedLessonBundle` và thêm vào `ALL_LESSON_BUNDLES`.
   - Cập nhật danh sách nút chuyển bài trong `tb-lesson-switcher` và điều kiện nút `"Học tiếp Bài ..."` (so sánh với tổng số bài hiện có thay vì hardcode `< 5`).
2. **`src/app/(learn)/learn/page.tsx`:**
   - Import `HSK1_L<N>_META`, `HSK1_L<N>_VOCABULARY` và thêm vào `HSK1_LESSONS_MAP`.
   - Mở rộng điều kiện `if (lessonNumber >= 1 && lessonNumber <= N)`.
3. **`src/data/homeData.ts`:**
   - Cập nhật `courseLevels` khi tăng số bài hoặc mở khóa khóa học mới (`HSK 2`–`HSK 6`, bỏ `locked: true` khi đã có bài).
4. **Đồng bộ từ vựng ôn tập / từ điển (nếu cần):**
   - Bổ sung từ mới vào database (`tu_vung`, `tu_vung_nghia`) qua `scripts/seed-review-vocab.mjs` để người học tra từ và ôn Flashcard xuyên suốt.

---

## 3. Quy tắc VÀNG về Bút thuận & Phân tích Chữ Hán (BẮT BUỘC)

> **Bài học kinh nghiệm quan trọng:** Không bao giờ tự đoán hoặc viết thứ tự nét chữ Hán theo trí nhớ! Sai thứ tự nét hoặc sai tên nét (ví dụ gọi nét sổ hất `𠄌` của chữ `叫` là "sổ gập vuông góc `竖折`", hoặc chỉ ghi 5 nhãn `"Ngang (横)"` chung chung) sẽ làm người học mới hiểu sai hoàn toàn so với Ô Mễ (`米字格`).

Khi biên soạn `CHAR_DETAILS` cho bất kỳ bài học HSK nào, **BẮT BUỘC** tuân thủ 5 nguyên tắc sau:

1. **Đối chiếu tự động 1-1 với `hanzi-writer-data@2.0`:**
   - Thành phần Ô Mễ (`CharacterStrokeBox`) tải nét vẽ từ `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/<char>.json`.
   - Trước khi hoàn tất bài học, phải chạy script kiểm tra đối chiếu từng chữ Hán:
     - `detail.strokes === detail.strokeNamesVi.length === hanziWriterData.strokes.length`.
     - Kiểm tra từng vector tọa độ `medians[i]` (hệ tọa độ `x` từ trái sang phải `0 → 1024`, `y` từ trên xuống dưới `900 → -124`) để xác nhận chính xác hướng bút, điểm đặt bút và loại nét của từng nét `1..N`.

2. **Định dạng chuẩn của `strokeNamesVi`:**
   - Công thức: `'<STT>. <Tên nét tiếng Việt kèm vị trí cụ thể> (<Ký hiệu nét trực quan>)'`
   - **KHÔNG** ghi chữ Hán tên nét kiểu `(横折提)`, `(竖弯钩)` vì học viên HSK 1 chưa học các chữ đó.
   - **KHÔNG** lặp lại các nhãn vô nghĩa giống hệt nhau (như 4 pill cùng ghi `'Ngang'`). Phải nêu rõ vị trí để học viên phân biệt ngay (ví dụ: `'3. Ngang trên của 青 (一)'`, `'4. Ngang giữa ngắn của 青 (一)'`, `'5. Sổ giữa phần trên 青 (丨)'`, `'6. Ngang dài đỡ phần trên 青 (一)'`).
   - **Bảng ký hiệu nét trực quan thống nhất toàn dự án:**
     | Loại nét | Ký hiệu | Tên tiếng Trung |
     |---|---|---|
     | Chấm | `丶` | 点 |
     | Ngang | `一` | 横 |
     | Sổ | `丨` | 竖 |
     | Phẩy / Phẩy nằm / Phẩy sổ | `丿` | 撇 / 平撇 / 竖撇 |
     | Mác / Mác phẳng | `㇏` | 捺 / 平捺 |
     | Hất | `㇀` | 提 |
     | Ngang gập | `𠃍` | 横折 |
     | Ngang móc | `乛` | 横钩 |
     | Ngang gập móc | `𠃌` | 横折钩 |
     | Ngang phẩy | `㇇` | 横撇 |
     | Ngang gập hất | `㇊` | 横折提 |
     | Ngang gập cong (không móc) | `㇍` | 横折弯 |
     | Ngang gập cong móc | `㇈` | 横折弯钩 |
     | Ngang phẩy cong móc (tai 阝) | `㇌` | 横撇弯钩 |
     | Ngang gập cong phẩy (bộ 辶) | `㇋` | 横折折撇 |
     | Sổ móc | `亅` | 竖钩 |
     | Cong móc (bộ 子, 豕) | `㇁` | 弯钩 |
     | Sổ cong móc | `乚` | 竖弯钩 |
     | Sổ hất (chữ 叫, 很, 饭) | `𠄌` | 竖提 |
     | Sổ gập (chữ 山, 亡, 凶) | `∟` | 竖折 |
     | Sổ gập gập móc (chữ 马, 号) | `㇉` | 竖折折钩 |
     | Phẩy gập (chữ 么, 东, 云) | `𠃋` | 撇折 |
     | Phẩy chấm (bộ 女) | `𡿨` | 撇点 |
     | Nghiêng móc (chữ 我) | `㇂` | 斜钩 |
     | Nằm móc (bộ 心) | `㇃` | 卧钩 |

3. **Định dạng chuẩn của `writingOrderVi` ("Cách viết"):**
   - Luôn nêu rõ **quy tắc bút thuận chi phối** (`Trái trước phải sau`, `Trên trước dưới sau`, `Ngang trước sổ sau`, `Phẩy trước mác sau`, `Ngoài trước trong sau`, `Vào trước đóng sau`, `Giữa trước hai bên sau`, `Bộ 辶 viết sau cùng`, `Bộ 走 viết trước làm bệ đỡ`).
   - Liệt kê mạch lạc **từng bước từ nét 1 đến nét N** khớp 100% với mảng `strokeNamesVi`.
   - Chủ động cảnh báo các chữ có bẫy bút thuận dễ viết sai:
     - `叫`: nét 4 là **sổ hất (`𠄌`)**, không phải sổ gập vuông góc.
     - `请 / 青`: viết 2 nét ngang trên rồi mới kéo nét sổ giữa; phần `月` ở đáy viết nét 7 sổ thẳng (`丨`).
     - `门` (`问`, `们`): chấm trên trái trước → sổ trái → ngang gập móc phải.
     - `我`: nét 2 là ngang dài xuyên suốt cả 2 bên chữ (không chỉ nửa trái).
     - `很 / 艮`: viết 3 nét đầu trên (`𠃍 → 一 → 一`) trước rồi mới kéo nét sổ hất dài bên trái ở nét 7 (`𠄌`).
     - `事`: viết đủ các tầng ngang từ trên xuống rồi mới kéo nét sổ móc xuyên tâm ở nét cuối cùng (nét 8).
     - `没`: nét 5 là ngang gập cong (`㇍`), đuôi bằng **không móc lên** (phân biệt với `几`).
     - `也`: ngang gập móc (`𠃌`) → sổ giữa (`丨`) → sổ cong móc (`乚`).
     - `阝` (`陈`, `哪`): tai `㇌` viết liền 1 nét trước → nét sổ thẳng sau.
     - `女` làm bộ thủ bên trái (`好`, `妮`, `妈`, `姐`, `她`, `妹`): nét 3 biến thành nét hất gọn (`㇀`).
     - `艹` (`菜`, `草`): ngang → sổ trái → phẩy ngắn phải (`丿`).

4. **Hiển thị trực quan trên Ô Mễ (`CharacterStrokeBox`):**
   - Ô Mễ luôn hiển thị chấm tròn đánh dấu **điểm đặt bút (`medians[activeStep][0]`)** trên nét đỏ đang chọn và hiện tên nét đang xem ngay dưới ô Mễ để người học phân biệt rõ hướng bút (nhất là nét phẩy nằm `平撇` kéo từ phải sang trái).

---

## 4. Quy tắc chuẩn Pinyin, Phát âm (TTS) & Font chữ

1. **Font Pinyin đồng nhất:**
   - Mọi vị trí hiển thị Pinyin đều dùng `var(--font-pinyin)` (`Noto Sans` đã nạp `latin-ext` + `vietnamese`) để các dấu thanh `ā á ǎ à ǖ ǘ ǚ ǜ` có kích thước và nét chữ đồng đều.
   - Không dùng `v` thay cho `ü` trong Pinyin hiển thị (`nǚ`, `lǜ`, `lǚyóu`, không viết `nv`, `lv`).

2. **Quy tắc ghép âm tiết & dấu cách âm `'` (`隔音符号`):**
   - **CHỈ** chèn dấu `'` **giữa 2 âm tiết liền nhau** khi âm tiết đứng sau bắt đầu bằng `a / e / o` (ví dụ: `nǚ'ér`, `xī'ān`, `tuō'érsuǒ`).
   - **Tuyệt đối không** dùng regex chèn `'` lên chuỗi đã nối sẵn (dễ gây lỗi chèn nhầm vào trong 1 âm tiết như `l'ǎo`, `ji'ān`).

3. **Chuẩn thanh nhẹ (`轻声`) trong khẩu ngữ HSK:**
   - Luôn kiểm tra kỹ thanh nhẹ ở các từ thông dụng: `早上 zǎoshang`, `晚上 wǎnshang`, `还是 háishi`, `谢谢 xièxie`, `什么 shénme`, `名字 míngzi`, `饺子 jiǎozi`, `孩子 háizi`, `儿子 érzi`, `朋友 péngyou`, `学生 xuésheng`, `喜欢 xǐhuan`, `认识 rènshi`, `休息 xiūxi`, `多少 duōshao`, `客气 kèqi`, `关系 guānxi`, `漂亮 piàoliang`, `我们 wǒmen`, `你们 nǐmen`, `他们 tāmen`, `妈妈 māma`, `爸爸 bàba`, `哥哥 gēge`, `姐姐 jiějie`, `妹妹 mèimei`.

4. **Quy tắc biến điệu (`变调`) trong bài học & TTS:**
   - Thanh 3 + Thanh 3 (`你好` → đọc `ní hǎo`), biến điệu của `不` (`不是 bú shì`, `不对 bú duì`, `不客气 bú kèqi`), biến điệu của `一` (`一个 yígè`, `一起 yìqǐ`, `一些 yìxiē`).
   - Với âm tiết đơn / chữ đa âm (`多音字` như `种 zhòng` trong câu vè Bài 1), luôn truyền trường `pinyin` hoặc `speakPinyin` vào `SpeakButton` / `playSingleText` để `/api/tts` chọn đúng âm đọc.

---

## 5. Quy tắc giao diện & trải nghiệm người học (UX)

- **Không đưa nút `"Xem trang sách gốc"`** vào giao diện Slide bài giảng.
- **Chuyển bài / chuyển slide:** luôn tự động cuộn mượt lên đầu trang (`window.scrollTo({ top: 0, behavior: 'smooth' })`).
- **Bật/tắt Pinyin & Nghĩa tiếng Việt:** phải áp dụng đồng bộ trên toàn bộ bài khóa, từ mới, câu ví dụ và vè luyện âm.
- **Tra từ trực tiếp tại chỗ:** mọi từ vựng trong bài học, bài đọc, bảng từ vựng và phụ đề luyện nghe YouTube đều gọi `openQuickDictionaryLookup(word, { hanzi, pinyin, meaningVi })` — tuyệt đối không chuyển hướng rời khỏi trang đang học.
- **Viết hoa nhất quán:** chữ cái đầu các đáp án trắc nghiệm / nghĩa tiếng Việt hiển thị đồng bộ theo chuẩn tiếng Việt.

---

## 6. Quy Chuẩn Tạo & Số Hóa Đề Thi HSK (Phòng Thi `/hsk`)

Mục này hướng dẫn chuẩn cách **tải đề, số hóa, kiểm chứng và mở rộng đề thi HSK** (hiện đã có đủ **12/12 đề HSK 5 chuẩn Hanban**: `H51001`, `H51002`, `H51003`, `H51004`, `H51005`, `H51006`, `H51008`, `H51113`, `H51328`, `H51329`, `H51332`, `H51333`, và dùng lại cùng quy chuẩn khi mở rộng thêm HSK 1–4 hoặc HSK 6).

### 6.1. Kiến trúc file & cơ chế nạp động (Lazy-loading)
- **Trang route:** `src/app/(learn)/hsk/page.tsx`
- **Giao diện phòng thi & menu chọn đề:** `src/components/practice/HskExamCenter.tsx` + `src/styles/hskExam.css`
- **Kiểu dữ liệu & công thức chấm điểm:** `src/data/hsk5Types.ts` (`Hsk5Exam`, `Hsk5ExamSummary`, `gradeHsk5Attempt`)
- **Danh mục metadata nhẹ + bộ nạp động:** `src/data/hsk5ExamsData.ts`
  - **Bắt buộc dùng nạp động (`loadHsk5ExamById` với `await import('./hsk5<CODE>')`)** — **KHÔNG** import tĩnh toàn bộ các đề vào `HskExamCenter.tsx` để giữ First Load JS của `/hsk` thật nhẹ (~16 kB).
- **Dữ liệu từng đề thi:** `src/data/hsk5<CODE>.ts` (ví dụ `src/data/hsk5H51001.ts` .. `src/data/hsk5H51333.ts`).
- **Tài nguyên tĩnh đi kèm:**
  - Audio phòng thu gốc: `public/audio/hsk5/<CODE>.mp3`
  - Ảnh đề viết theo tranh (Câu 100): `public/images/hsk5/<code-lower>-q100.jpg` (hoặc `.svg`).

### 6.2. Cấu trúc chuẩn 1 đề thi HSK 5 (100 câu · 115 phút · Thang 300 điểm)
1. **Phần 1 — Nghe hiểu (`听力`, 45 câu, 30 phút = `1800s`):**
   - `part: 1` (Câu 1–20): Hội thoại ngắn 2 lượt + 4 lựa chọn `A/B/C/D`.
   - `part: 2` (Câu 21–30): Hội thoại dài 4–5 lượt; Câu 31–45: Nhóm theo đoạn thoại/đoạn văn chung (`sharedTranscript?: string[]`).
   - Nếu PDF gốc có lời thoại (`听力材料`): điền đầy đủ `transcript` / `sharedTranscript` + `questionPrompt` và đặt `hasTranscript: true` trong `HSK5_EXAM_SUMMARIES`.
   - Nếu PDF gốc không có lời thoại văn bản: vẫn giữ đủ 4 lựa chọn + đáp án chính thức, đặt `questionPrompt: '听录音，选出正确答案（Đề gốc không kèm lời thoại văn bản）'` và `hasTranscript: false`.
2. **Phần 2 — Đọc hiểu (`阅读`, 45 câu, 45 phút = `2700s`):**
   - `part1Cloze` (Câu 46–60): 4 đoạn văn điền từ; **mọi chỗ trống trong `paragraphs` phải dùng đúng định dạng `__46__` .. `__60__`** để UI hiển thị ô tương tác trực tiếp trong đoạn văn.
   - `part2Single` (Câu 61–70): 10 đoạn ngắn chọn câu đồng nghĩa.
   - `part3Passages` (Câu 71–90): 5 đoạn văn dài. **Mọi từ/câu gạch chân trong đề gốc phải bọc bằng `[[u]]...[[/u]]`** (ví dụ `[[u]]倾诉[[/u]]`) để giao diện tự gạch chân đúng vị trí câu hỏi yêu cầu.
3. **Phần 3 — Viết (`书写`, 10 câu, 40 phút = `2400s`):**
   - `part1Order` (Câu 91–98): Sắp xếp từ thành câu — `words: string[]` đúng thứ tự in trên đề, `acceptedAnswers: string[]` liệt kê **đầy đủ mọi phương án được Hanban chấp nhận** (chấm tự động bỏ qua dấu câu/khoảng trắng).
   - `part2Keyword` (Câu 99): Đủ đúng 5 từ khóa `keywords`, kèm `sampleEssay` (~80–95 chữ Hán dùng đủ cả 5 từ khóa) và `sampleTranslationVi`.
   - `part2Picture` (Câu 100): Kèm `imageUrl`, `imageAlt`, `sceneHintVi`, `sampleEssay` (~80–95 chữ Hán) và `sampleTranslationVi`.

### 6.3. Quy trình 5 bước để tải & số hóa thêm đề thi HSK mới
1. **Bước 1 — Tải PDF & MP3 gốc:**
   - Lưu file PDF tạm vào thư mục scratch ngoài repo (**tuyệt đối không commit PDF gốc vào repo**); lưu file MP3 trực tiếp vào `public/audio/hsk<cấp>/<CODE>.mp3`.
   - Kiểm tra kỹ link Google Drive dạng thư mục (folder) để lấy đúng ID file PDF tương ứng (tránh tải nhầm file đầu tiên trong thư mục).
   - Luôn xác minh magic bytes sau khi tải: `%PDF` (`25504446`) cho PDF và `ID3` (`494433`) hoặc `fffb` cho MP3.
2. **Bước 2 — Đọc & số hóa PDF chuẩn xác:**
   - Dùng `read_file` đọc trực tiếp file PDF (đọc cả OCR lẫn ảnh chụp từng trang để đối chiếu các từ gạch chân `[[u]]...[[/u]]`, phát hiện lỗi đánh máy của bản PDF gõ lại, và xem tranh câu 100).
   - Khi số hóa nhiều đề cùng lúc (từ 4 đề trở lên), chia nhỏ chạy song song bằng subagent (2 đề/subagent) để đảm bảo tốc độ và độ chính xác.
3. **Bước 3 — Tạo ảnh câu 100 khớp đề gốc:**
   - Tạo ảnh minh họa sắc nét (không chữ, không watermark) khớp đúng bối cảnh trong tranh gốc và lưu vào `public/images/hsk5/<code-lower>-q100.jpg` (hoặc tạo SVG minh họa sạch nếu công cụ sinh ảnh hết hạn mức).
4. **Bước 4 — Đăng ký vào hệ thống:**
   - Thêm metadata vào `HSK5_EXAM_SUMMARIES` và thêm `case` nạp động trong `loadHsk5ExamById()` tại `src/data/hsk5ExamsData.ts`.
   - Cập nhật danh sách link lưu trữ trong `HSK5_NGUYENKHOI_ARCHIVE` tại `src/data/hsk5Types.ts`.
5. **Bước 5 — Chạy script kiểm chứng toàn bộ đề:**
   - Xác minh **100/100 câu hỏi** (`1..100`, 0 thiếu, 0 trùng), đủ 15 chỗ trống `__46__..__60__`, đáp án 1–90 hợp lệ (`A|B|C|D`), câu 91–98 khớp tổ hợp chữ, câu 99 dùng đủ 5 từ khóa, và 100% file `audioUrl` + `imageUrl` tồn tại thật trong `public/`.

### 6.4. Chuẩn UX bắt buộc của Phòng thi HSK (`/hsk`)
- **Đồng hồ từng phần & tự động chuyển phần:** Hết giờ phần hiện tại trong chế độ *Thi đủ đề* tự động dừng audio, khóa phần cũ và chuyển sang phần tiếp theo; hết phần cuối tự động nộp bài và chấm điểm.
- **Luyện thi từng phần:** Cho phép chọn riêng từng kỹ năng (Nghe / Đọc / Viết) kèm công tắc bật/tắt giới hạn thời gian.
- **Đánh dấu câu đã làm & câu cần lưu ý (`⚑ Lưu ý`):** Hiển thị trực quan trên từng thẻ câu hỏi và **Bảng câu hỏi** cố định bên phải (có lọc `Tất cả / Chưa làm / Đã làm / Lưu ý / Câu sai`).
- **Highlight từ để tra cứu lại sau khi làm:** Bôi đen bất kỳ chữ Hán nào trong đề để đánh dấu vàng và lưu kèm số câu; **khóa tra từ điển trong lúc đang làm bài** để giữ đúng chuẩn thi thử; sau khi nộp bài mở khóa tra 1 chạm qua `openQuickDictionaryLookup(word)`.
- **Menu chọn đề trực quan, dễ thao tác:** Lưới thẻ 3 cột hiển thị đủ toàn bộ đề kèm ô tìm kiếm nhanh theo số đề/mã đề, bộ lọc trạng thái cá nhân (`Chưa làm / Đã làm / Đạt / Có lời thoại Nghe`), hiển thị điểm cao nhất của từng đề, và dropdown **Chuyển đề nhanh** ngay trên thanh tiêu đề phòng thi.
- **Tham chiếu thời gian chuẩn Hanban khi mở rộng sang các cấp khác:**
  - **HSK 1:** Nghe 15p (20 câu) · Đọc 17p (20 câu) — Tổng 200 điểm (Đạt ≥ 120).
  - **HSK 2:** Nghe 25p (35 câu) · Đọc 22p (25 câu) — Tổng 200 điểm (Đạt ≥ 120).
  - **HSK 3:** Nghe 35p (40 câu) · Đọc 30p (30 câu) · Viết 15p (10 câu) — Tổng 300 điểm (Đạt ≥ 180).
  - **HSK 4:** Nghe 30p (45 câu) · Đọc 40p (40 câu) · Viết 25p (15 câu) — Tổng 300 điểm (Đạt ≥ 180).
  - **HSK 5:** Nghe 30p (45 câu) · Đọc 45p (45 câu) · Viết 40p (10 câu) — Tổng 300 điểm (Đạt ≥ 180).
  - **HSK 6:** Nghe 35p (50 câu) · Đọc 50p (50 câu) · Viết 45p (1 bài tóm tắt) — Tổng 300 điểm (Đạt ≥ 180).

---

## 7. Quy trình tạo Bài tập Sách bài tập (《新HSK教程 学练手册》 Workbook)

Quy trình chuẩn bắt buộc khi số hóa trọn bộ bài tập từ Sách bài tập (`学练手册`) cho từng bài học HSK (ví dụ HSK 1 Bài 1–15), **tuyệt đối không cắt bớt bất kỳ mục hay câu hỏi nào trong sách gốc**:

### Bước 1: Tải ảnh từng trang sách bài tập (FlipHTML5)
1. Tải cấu hình FlipHTML5 (`https://online.fliphtml5.com/zpmay/fuqd/javascript/config.js`) và bộ giải mã WASM (`https://static.fliphtml5.com/resourceFiles/html5_templates/js/deString.js`) về thư mục **scratch ngoài repo**.
2. Giải mã `htmlConfig.fliphtml5_pages` bằng hàm `_DeString` trong WASM (`wasmBinary` nhúng sẵn dạng base64 trong `deString.js`) để lấy mảng tên file `.webp` gốc cho toàn bộ 140 trang (`https://online.fliphtml5.com/zpmay/fuqd/files/large/<hash>.webp`).
3. Đối chiếu trang Mục lục (`flip-002.webp`) để xác định chính xác dải trang của **Bài `N`** (ví dụ Bài 1: trang in `001–004` = `flip-003..006`; Bài 2: `005–008`; Bài 3: `009–012`; Bài 4: `013–021`; ...; `printedPage = flipIndex - 2`).
4. Giữ trang sách HSK 1 trong thư mục tạm ngoài repo để đối chiếu. Dùng tranh minh họa theo mục 1.1 cho phần hiển thị trong ứng dụng.

### Bước 2: Tải Audio phòng thu gốc Sách bài tập (MP3)
1. Tải HTML trang nguồn `https://audiotiengtrung.com/sbt-hsk-1-file-nghe-giao-trinh-chuan-hsk/` vào thư mục scratch.
2. Giải mã base64 trong thuộc tính `data-shortcode-data="..."` của khối `.igd-shortcode-wrap` để lấy danh sách đầy đủ các track MP3 cùng `webContentLink` Google Drive và dung lượng chuẩn (`size`).
3. Tải đủ các file MP3 của Bài `N` vào `public/audio/hsk1-wb/<N>-1.mp3`, `<N>-2.mp3`, `<N>-3.mp3` (tùy số phần của bài) và xác minh kích thước byte khớp 100% metadata (tránh file HTML lỗi).

### Bước 3: Đọc trực quan từng trang sách & nghe băng gốc để đối chiếu đáp án
1. Dùng `read_file` đọc **từng trang `.webp`** của Bài `N` và lập danh sách đủ 100% các phần:
   - **一、语音 (Ngữ âm):** giải thích, bảng phân tích âm tiết, bảng thanh mẫu–vận mẫu, biểu đồ thanh điệu, toàn bộ âm tiết luyện đọc, và **đủ mọi thẻ ảnh minh họa** (đối chiếu từng thẻ với đúng ô trong bảng tranh theo mục 1.1).
   - **二、听读练 (Nghe, đọc & luyện tập):** giữ nguyên 100% tất cả các bài (đọc âm tiết, nghe điền thanh mẫu, nghe điền vận mẫu, nghe chọn thanh điệu, nhìn tranh chọn hội thoại, và từ Bài 4 trở đi có thêm phần luyện thi mô phỏng HSK `模拟练习`).
2. **BẮT BUỘC nghe trực tiếp file MP3 phòng thu gốc** (`read_file` trên `public/audio/hsk1-wb/<N>-2.mp3`, `<N>-3.mp3`) để ghi nhận **100% đáp án chính xác theo đúng băng gốc** cho mọi bài nghe điền thanh mẫu, điền vận mẫu, đánh dấu thanh điệu, chọn tranh/chọn đáp án — tuyệt đối không tự bịa đáp án khác với băng thu âm.

### Bước 4: Tạo file dữ liệu & thành phần giao diện tương tác
1. **File dữ liệu chuẩn hóa:** `src/data/hsk1WorkbookL<N>Data.ts` (tham khảo chuẩn mẫu `src/data/hsk1WorkbookL1Data.ts`):
   - Khai báo hằng `HSK1_WB_L1_PAGE_WIDTH = 978`, `HSK1_WB_L1_PAGE_HEIGHT = 1417.5`.
   - Gắn `audioSrc: '/audio/hsk1-wb/<N>-<part>.mp3'` cho từng phần có băng thu âm.
   - Mọi ô điền vận mẫu/từ chấp nhận cả dạng không dấu lẫn có dấu (`acceptedFinals` / `acceptedAnswers`) để chấm điểm thân thiện với bàn phím thông thường.
2. **Thành phần giao diện tương tác:** `src/components/practice/Hsk1WorkbookL<N>Widget.tsx` (hoặc widget dùng chung):
   - Tích hợp thanh phát **Audio phòng thu gốc** (`WorkbookAudioBar` hỗ trợ tua + chỉnh tốc độ `0.75x / 1x / 1.25x`) ở đầu mỗi phần có băng thu âm.
   - Gắn nút phát âm từng mục (`SpeakButton` / bấm trực tiếp vào thẻ ảnh & ô âm tiết) để học viên tự nghe lại từng từ lẻ.
   - Hỗ trợ đầy đủ công tắc `showPinyin` và `showMeaning` của bài học.
   - Có nút **Kiểm tra (Submit)** chấm điểm từng bài, hiển thị số câu đúng/tổng, tô xanh/đỏ từng ô và nút **Làm lại**.
   - Dùng class `.tb-wb-*` trong `src/styles/hsk1TextbookExtras.css`.

### Bước 5: Tích hợp vào Slide 6 bài học & tránh trùng lặp bài tập
1. Gắn widget Sách bài tập vào `renderQuizSlide()` trong `src/components/practice/Hsk1Lesson1Slides.tsx`.
2. **Tránh lặp đôi "Thực hành cuối bài":** Khi bài học đã có Sách bài tập (`hasWorkbook`) hoặc Bài tập tổng hợp chuẩn SGK (`lessonExtras?.comprehensiveExercises`), **ẩn khối `Kiểm tra nhanh kiến thức` cũ** bị trùng phía dưới, nhưng **giữ nguyên khối Tổng kết hoàn thành bài học (`lx-summary`)** để học viên vẫn đánh dấu hoàn thành và chuyển sang bài kế tiếp bình thường.
3. Chạy `npx tsc --noEmit` và `npm run build` (0 lỗi), kiểm tra đủ mọi ảnh crop và file MP3 trong `public/`, sau đó commit & deploy Production.

---

## 8. Checklist kiểm tra bắt buộc trước khi Commit & Deploy

Trước khi đẩy code lên GitHub (`main`) và triển khai lên Vercel Production (`npx vercel --prod --yes`), Agent phải kiểm tra đủ các mục sau:

- [ ] **Đối chiếu bút thuận (khi thêm bài học):** 100% chữ Hán mới khớp số nét và thứ tự nét với `hanzi-writer-data@2.0`; không có tên nét tiếng Trung thô trong ngoặc; `writingOrderVi` giải thích rõ từng nét.
- [ ] **Đối chiếu Pinyin:** không có dấu `'` sai vị trí, không có `v` thay `ü`, đúng thanh nhẹ và biến điệu.
- [ ] **Kiểm chứng đề thi HSK (khi thêm đề thi):** đủ 100% số câu không thiếu/trùng, đủ chỗ trống `__46__..__60__`, giữ nguyên chữ gạch chân `[[u]]...[[/u]]`, nạp động qua `import()`, đủ file MP3 và ảnh câu 100 trong `public/`.
- [ ] **Kiểm tra Audio & Hình ảnh:** mọi đường dẫn `/lessons/...`, `/audio/...`, `/images/...` tồn tại thật trong thư mục `public/`.
- [ ] **Kiểm tra kiểu & biên dịch:**
  ```bash
  npx tsc --noEmit
  npm run build
  ```
  phải chạy sạch **0 lỗi**.
- [ ] **Không để lại file rác/script tạm/PDF gốc** trong repository (script và PDF tạm lưu ngoài repo trong thư mục scratch).
- [ ] **Commit, Push & Deploy Production:**
  - `git add -A` → `git commit -m "..."` → `git push origin main`
  - `npx vercel --prod --yes` và xác nhận `readyState: READY` trên `https://chinese-learning-learner.vercel.app`.


---

## Quy trình thêm Đề thi mô phỏng HSK 5 (`《汉语水平考试模拟试题集 HSK五级（第2版）》` — Đề 1–10)

### 1. Nguồn dữ liệu chuẩn
- **Sách đề thi (FlipHTML5 — 322 trang):** `https://online.fliphtml5.com/kmtdt/zorr/`
  - Công thức quy đổi trang: `flipbook_page = printed_page + 11` (Mục lục ở flipbook trang `11`).
  - Mỗi đề gồm 3 phần trong sách: **Đề thi (Q1–100)**, **Lời thoại Nghe `听力文本` (Q1–45)**, và **Đáp án & Giải thích `答案及说明` (Q1–100)**.
  - Lấy URL ảnh từng trang từ `window.fliphtml5_pages[pageIndex - 1].n` → ghép `https://online.fliphtml5.com/kmtdt/zorr/{n}`.
- **Audio phòng thu gốc (Nhân Trí Việt):** `https://www.nhantriviet.com/MP3-MPDTHSK-5?audiogallery_startitem_ag1=0`
  - Link MP3 trực tiếp cho Đề `N` (`01`..`10`):
    `https://www.nhantriviet.com/ntv/wp-content/uploads/2020/03/{NN}-模拟试卷{N}-HSK五级.mp3`
  - Lưu về `public/audio/hsk5/hsk5-m{NN}.mp3` (ví dụ `public/audio/hsk5/hsk5-m02.mp3`).

### 2. Cấu trúc file & Quy chuẩn số hóa
- **Schema:** `src/data/hsk5Types.ts` (`Hsk5Exam`, có trường `explanationVi?: string` cho Nghe Q1–45, Đọc Q46–90, Viết Q91–98).
- **File mẫu chuẩn:** `src/data/hsk5M01.ts` (`HSK5_M01_EXAM`).
- Tạo file mới `src/data/hsk5M{NN}.ts` (export `HSK5_M{NN}_EXAM: Hsk5Exam`):
  - `id: 'hsk5-m{NN}'`, `code: 'HSK5-M{NN}'`, `audioUrl: '/audio/hsk5/hsk5-m{NN}.mp3'`.
  - Để trống `sourceUrl: ''`, `pdfDriveUrl: ''`, `mp3DriveUrl: ''` (không hiển thị link nguồn ngoài).
  - **Đầy đủ 100 câu (Q1–100):**
    - Nghe Q1–45: đủ 4 đáp án A–D, `answer`, `transcript` (Q1–30) / `sharedTranscript` (Q31–45), `questionPrompt`, và **`explanationVi`** giải thích bằng tiếng Việt vì sao chọn đáp án đúng (trích cụm từ khóa trong bài nghe).
    - Đọc phần 1 (Q46–60): đoạn văn có `__46__`..`__60__`, đáp án A–D, `answer`, **`explanationVi`**.
    - Đọc phần 2 (Q61–70): đoạn văn, đáp án A–D, `answer`, **`explanationVi`**.
    - Đọc phần 3 (Q71–90): đoạn văn (bọc cụm gạch chân bằng `[[u]]...[[/u]]`), `prompt`, đáp án A–D, `answer`, **`explanationVi`**.
    - Viết phần 1 (Q91–98): `words`, `acceptedAnswers`, **`explanationVi`** (giải thích cấu trúc câu/ngữ pháp).
    - Viết phần 2 (Q99–100): `sampleEssay`, `sampleTranslationVi`; ảnh câu 100 lưu vào `public/hsk5/hsk5-m{NN}-q100.webp` và trỏ `imageUrl: '/hsk5/hsk5-m{NN}-q100.webp'`.
- **Đăng ký đề thi:** Thêm vào `HSK5_EXAM_SUMMARIES` và `loadHsk5ExamById` trong `src/data/hsk5ExamsData.ts`.
- **Kiểm tra:** Chạy `npx tsc --noEmit` (0 lỗi) trước khi commit/deploy.

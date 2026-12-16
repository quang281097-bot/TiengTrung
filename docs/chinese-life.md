# 我的中文人生 · Cuộc đời tiếng Trung của tôi

## Kiến trúc

Trang /game lấy quyền quản trị và mã người chơi từ phiên Next.js. React điều khiển màn hình, đồng hồ, âm thanh và các lớp ảnh pixel. World dựng cảnh bằng sprite theo từng khung hình. Bản đồ dùng SVG để vẽ đường và đặt nhân vật theo tọa độ thực. Chế độ một ngày cũ dùng riêng bộ kịch bản có sẵn.

Luật chơi nằm trong các mô-đun TypeScript độc lập với trình duyệt. Mỗi thao tác tạo một trạng thái mới. Hàm xử lý kiểm tra màn hiện tại, lượt, điều kiện mở khóa, tiền và nguyên liệu trước khi ghi thay đổi. Giao diện lưu trạng thái mới ngay cả khi hoạt ảnh chưa kết thúc. Khi phát âm, xem sổ tay, tạm dừng hoặc chuyển cảnh, đồng hồ câu hỏi dừng. Bản lưu localStorage có phiên bản và khóa riêng cho mỗi người dùng trên thiết bị. Chế độ kiểm tra của quản trị viên dùng bản sao trong bộ nhớ.

## Luồng chơi

```mermaid
flowchart TD
  Menu[Chọn màn hoặc chơi tiếp] --> Morning[Thức dậy và sinh hoạt]
  Morning --> Hub[Nhà và bản đồ thành phố]
  Hub --> Route[Chọn nơi đến và phương tiện]
  Route --> Turn{Đúng đường và bến?}
  Turn -- Không --> Recover[Hỏi đường hoặc tìm đường lại]
  Recover --> Turn
  Turn -- Có --> Place[Hoạt động tại điểm đến]
  Place --> Shift[Ca làm và thi thăng chức]
  Place --> Shop[Mua theo danh sách và thanh toán]
  Place --> Meet[Hẹn bạn và gọi món]
  Place --> Business[Thuê và kinh doanh]
  Shift & Shop & Meet & Business --> Hub
  Hub --> Kitchen[Chọn món và kiểm tra tủ lạnh]
  Kitchen -- Thiếu --> Route
  Kitchen -- Đủ --> Cook[Sơ chế, nấu và ăn]
  Cook --> Hub
  Hub --> Sleep[Đi ngủ ở nhà]
  Sleep --> Summary[Tổng kết và từ cần ôn]
  Summary --> Morning
```

## Dữ liệu và giới hạn

- Hồ sơ gồm ngày, phút, vị trí, cấp theo XP tổng, XP tiếng Trung, nghề nghiệp, đời sống, kỹ năng, năng lượng, độ no, tâm trạng, danh tiếng và quan hệ.
- Ngày chơi gồm hàng đợi nhiệm vụ, chặng đường, hướng, phương tiện, sự kiện, số lần sai, trợ giúp, chuỗi đúng và các khóa đã nhận XP. Mỗi lượt có mã để loại thao tác lặp.
- Sổ từ lưu cụm từ, ngữ cảnh, ngày gặp, số lần đúng và sai, thời gian, gợi ý, từ dễ nhầm, mức thành thạo và ngày ôn.
- Tiền dùng số nguyên theo đơn vị hào. Số dư tính từ số tờ thực có trong ví. Khay tiền, tiền thối và giao dịch mua hàng chỉ quyết toán một lần. Quỹ dự phòng và tiết kiệm kinh doanh tách biệt.
- Công thức liên kết số lượng nguyên liệu với các bước chế biến. Danh sách mua bằng nhu cầu trừ tồn kho. Giỏ chưa trả tiền chưa thuộc người chơi.
- Hồ sơ nghề có bậc, số ca, kết quả phục vụ, lịch sử lương và thi. Cửa hàng có hợp đồng, thiết bị, trang trí, thực đơn, nhân sự, hàng tồn và sổ thu chi.

## Màn hình và thứ tự kiểm tra

1. Menu 20 màn, phòng ngủ, phòng tắm, bếp, phòng khách, sổ tay, bảng tổng kết. Kiểm tra trả lời, tính giờ, điểm, ôn tập và tải lại.
2. Bản đồ, ngã rẽ, bến xe, quán cà phê và ca làm. Kiểm tra đi sai, lỡ bến, đối thoại và trả lương.
3. Tủ lạnh, danh sách, kệ hàng, giỏ, quầy tiền, bàn sơ chế và bếp. Kiểm tra tồn kho, ngân sách, tiền thối và nấu ăn.
4. Lời mời, quán nước, nhà hàng và ví. Kiểm tra nhánh đối thoại, mức thân thiết và dự phòng.
5. Thi nghề, quỹ khởi nghiệp, mặt bằng và cửa hàng. Kiểm tra điều kiện mở khóa, chi phí và lợi nhuận. Sau cùng chạy kiểm tra kiểu, bản dựng và giao diện.

## Chạy và kiểm thử

Mở /game để chơi hành trình. 20 màn luyện tập mở theo hoạt động đã gặp. Mỗi màn mở một bản chơi độc lập để thử lại. Tài khoản quản trị có thể chọn bất kỳ màn nào bằng danh sách Admin, sau đó dùng Qua cảnh để thử bước tiếp theo. Bản chơi thử kết thúc khi về menu. Chế độ không tính giờ áp dụng cho cả hành trình và màn thử.

Chạy `npm run test:game` từ thư mục dự án để kiểm tra logic. Bộ kiểm thử dùng trình biên dịch TypeScript của dự án và node:test. Một kịch bản bắt đầu từ 06:30, chơi nhiều ngày, thi thăng chức, tích lũy vốn và bán hàng. Trạng thái được tuần tự hóa và đọc lại giữa các thao tác để phát hiện lỗi lưu.

### Quy ước của bản web

- Hồ sơ đăng nhập đồng bộ với tài khoản. Hồ sơ khách lưu trong trình duyệt. Mỗi lần chọn sai lưu lại thời gian đã dùng và giới hạn của câu đó. Hết giờ chỉ tính một lần, người chơi vẫn có thể sửa đáp án.
- Mỗi lần sai hoặc hết giờ tốn 5 phút trong game. Với câu phải thử lại, mỗi giây suy nghĩ cộng thêm 2 phút. Khi tắt tính giờ, thời gian suy nghĩ không làm trễ ca. Ca bắt đầu lúc 09:30. Cứ trễ thêm 15 phút hoặc một phần của 15 phút sẽ mất 25 XP, tối đa 150 XP mỗi ca.
- Trò chơi phạt ¥5 khi đi bộ vượt đèn đỏ, ¥20 khi đạp xe vượt đèn đỏ, ¥10 khi không giảm tốc trước trường hoặc đỗ sai. Mỗi tình huống lập một biên bản, phần còn thiếu trừ từ thu nhập kế tiếp. Sai lần ba khi khóa nhà hoặc xe làm mất tối đa ¥15 và giảm 10 điểm tâm trạng.
- Từ ngày 2, trước khi bắt đầu buổi sáng, hãy ôn 3 từ đã gặp hôm trước. Thi lên C2, C3, C4 và C5 gồm lần lượt 2, 4, 6 và 8 từ đã học, sau đó là một tình huống nghề nghiệp.
- Trong phòng tắm, chạm vào bàn chải rồi kem đánh răng trước khi đánh răng. Từ cấp 3 có thêm bài tìm đồ vật không hiện nhãn. Từ cấp 4 có thêm phòng khách và dụng cụ nấu ăn. Bữa sáng có bốn món tự chọn.
- Chọn món hoặc danh sách trái cây, xem lại đồ cần mua, bấm Đi siêu thị rồi chọn phương tiện trên bản đồ. Dừng khi gặp đèn đỏ và chỉ qua đường khi đèn xanh. Tại [siêu thị](sieu-thi-tieu-tuyet.webp), hỏi nhân viên, chạm biển tên quầy, chọn món trên kệ và nhập số lượng. Khi đủ hàng, chọn 收银区 và kiểm tra tiền thối. Giữ cần điều khiển, phím mũi tên hoặc WASD để di chuyển. Thả tay để dừng. Có thể chạm sàn hoặc biển tên để xe tự đi đến vị trí đã chọn. Khi tên quầy hiện trên nút tương tác, bấm nút này hoặc phím E để chọn quầy. Xe giữ chỗ khi chuyển sang món tiếp theo. Giá trong ngày áp dụng cho cả dự toán, giỏ và thanh toán.
- Màn luyện tập số 4 dùng danh sách mẫu gồm 2 cà chua, 6 trứng, 1 bó rau, 1 miếng đậu phụ và 1 chai sữa. Ở màn 4 đã mở khóa, bạn có thể chọn thêm một trong hai thử thách tìm hàng. Trong hành trình chính, danh sách phụ thuộc công thức hoặc thử thách đã chọn. Đồng hồ mua sắm tính tổng thời gian trả lời, sau 10 phút hiển thị phần vượt giờ. Đồng hồ từng câu vẫn áp dụng luật trả lời sai và hết giờ.
- Tại quán nước và nhà hàng, chỉ món đã thanh toán mới được đánh dấu đã dùng trong ngày. Người chơi vẫn có thể gọi các món khác nếu đủ tiền.
- Ngày đầu có 2 khách, mỗi ngày thêm 1 khách. Đơn đầu tiên là bánh. Các ca sau có thêm topping, mức đường, lượng đá và số ly. Chọn đúng ngay mỗi bước ghi đơn trong 10 giây và không dùng gợi ý sẽ nhận ¥2–5 tiền tip. Khi khách phàn nàn, hãy trả lời rồi sửa đơn. Bước sửa giữ thời gian đã dùng. Hóa đơn cuối ca thay đổi theo lượt, có thể kiểm tra lại trong bài luyện thu ngân.
- Từ cấp 7 có thể nhập số tiền gửi theo đơn vị 0,1 tệ hoặc chọn Tất cả để chuyển phần còn lại sau dự phòng và danh sách mua sắm.
- 10 cấp XP độc lập với 20 màn. Các bậc nghề C2 tới C5 cần lần lượt 2, 4, 7, 10 ca cùng XP nghề, uy tín, độ nhớ từ và tỷ lệ đúng ngay từ 65%. Thi sai có thể thi lại ngày tiếp theo.
- Cửa hàng dùng ngưỡng uy tín 60 và 5 từ nghề nghiệp ở D3. Quỹ riêng chi cho thuê mặt bằng, trang trí, thiết bị và nguyên liệu. Có thể mở quán ở cấp 9 và bán từ cấp 10.
- Đơn vị tiền nhỏ nhất là 0,1 tệ. Có thể trả dư và đếm tiền thối. Trong ca làm, két quán dùng cho bài tập trả lại tiền khách, tách khỏi tiền cá nhân.
- Bếp có 14 món, một bài nấu hai món ở K7 và một yêu cầu riêng của Tiểu Mỹ ở K8.

## Thử thách tìm hàng trong siêu thị

Từ cấp 3, mở **Lập danh sách** ở nhà hoặc vào siêu thị khi chưa có danh sách hay công thức. Chọn **Tìm 3 loại quả** hoặc **Mua 4 món ở 4 quầy**. Ở màn luyện tập 4 đã mở khóa, cả hai thử thách chạy độc lập với tiến độ hành trình.

1. Hỏi nhân viên bằng tiếng Trung, sau đó nghe yêu cầu mua hàng. Ví dụ, 两串葡萄 là hai chùm nho, còn 三根香蕉 là ba quả chuối.
2. Chạm một biển quầy trên [bản đồ](sieu-thi-ban-do.webp) để Tiểu Tuyết tự đi và mở kệ, hoặc di chuyển bằng cần, WASD hay phím mũi tên rồi nhấn E. Bạn được xem các quầy mà không bị tính sai. Bấm **Đi quầy khác** hoặc Esc để quay lại.
3. Chạm từng cụm chữ Hán để nghe lại, chọn đúng hình trên [kệ trái cây](sieu-thi-ke-qua.webp) rồi bấm số lượng từ 1 đến 6. Có thể dùng phím số. Các món có thể lấy theo thứ tự bất kỳ. 58 mặt hàng ở 8 quầy đổi chỗ giữa các lượt và giữ nguyên trong một lượt, kể cả sau khi tải lại.
4. Chọn sai sẽ hiện tên món vừa chọn, pinyin và nghĩa. Nút **Gợi ý** chỉ một món còn thiếu. Sau hai lỗi, game tự hiện gợi ý. Chọn sai số lượng sẽ giữ nguyên giỏ và thời gian đã dùng.
5. Nếu hết kem đánh răng, nhiệm vụ trái cây có thêm một tuýp kem. Nhiệm vụ bốn quầy tính món này vào quầy đồ dùng. Đến 收银区 khi lấy đủ. Sau khi thanh toán, hàng gia dụng vào túi và thực phẩm vào tủ lạnh.

## Tài nguyên minh họa

Các bộ ảnh mới tạo bằng ImageGen, chuyển sang WebP và lưu trong public/game. Ảnh tham chiếu lấy từ bộ hình có sẵn của dự án. Các ô được chọn bằng vị trí nền CSS.

### public/game/neighborhood.webp

Draw an ORIGINAL game background atlas that matches the supplied pixel art rooms in scale, art style, tiny hand-placed dithered clusters, color depth and perspective. EXACT landscape aspect ratio 3:2, 1536x1024, a perfect 2x2 contact sheet of four new empty side-on rooms separated only by a HARD cut at exact image halves. Equal 768x512 edge-to-edge full bleed tiles, absolutely NO borders, NO gaps, NO lettering or logos, NO people or characters. Each room viewed straight across from side for a pixel life sim. Back wall occupies upper 65%, lower 35% completely empty plank floor to walk across with warm sunbeams. Top left: cozy light sage & apricot apartment living room with sofa along back left, low table with phone and book, armchair, television on right and wastebasket. Top right: fresh cheerful Taiwanese bubble tea shop, pink and mint counter along back, cute illustrated boba sign without words, fruit, pastel drinks, equipment, bench. Bottom left: welcoming neighborhood Chinese noodle restaurant with red lanterns, wooden tables, red stools, steaming bowls and open kitchen. Bottom right: cozy little startup coffee shop with turquoise awning, back bar espresso machine, cups and menu chalkboard with drink drawings, plants. Keep the warm golden dappled lighting and painterly chunky pixel shapes as reference.

### public/game/neighbors.webp

Create a transparent isolated sprite atlas for an original cozy Chinese language RPG, 4 equal columns x 2 equal rows. Same pixel art game, chibi proportions with big heads, detailed brown outlines, same colors and exact alignment as reference. Wide landscape 3:2. Eight full-body figures centered one per imaginary cell, each with 12% empty padding all around, identical scale. NO lines text shadows or background. Row one left to right: 1. young woman from reference wearing her rust cardigan navy pants ponytail riding a mint green bicycle to the right, include both complete wheels, 2. friendly middle-aged Chinese male cafe manager glasses white shirt green apron, facing left, 3. young Chinese male barista in tan apron facing left, 4. cheerful elderly Chinese market lady with red apron gray bun facing left holding basket. Row two left to right: 5. male Chinese bus driver blue uniform cap facing left, 6. Chinese shop owner lady professional business suit facing left, 7. Chinese male customer black hair gray jacket carrying satchel facing left, 8. young woman from reference brown ponytail rust cardigan navy pants facing left wearing a dark green barista apron holding a cup of latte. All standing except the cyclist. Clear transparent space separating sprites.

### public/game/groceries.webp

Make an original pixel-art inventory sheet for a cozy Chinese cooking game for Vietnamese learners. Perfect square, 4 columns by 4 rows of 16 different thumbnail icons on uniform flat pale cream #fff8de background. Each icon centered in its own equal square cell. No grid lines, labels, shadows or letters. Crisp warm outlined legible hand-crafted pixel art. Substantial 16% margins around each object. Exact cell order left to right. Row 1: fresh red tomato, one light brown chicken egg, bunch of scallions, glass cooking oil bottle. Row 2: salt shaker, bundle of dry yellow noodles, green bok choy, white rice in a china bowl. Row 3: garlic bulb, potato, green bell pepper, raw pork steak. Row 4: raw chicken wing, bottle of cola, ginger root, white tofu block on plate. Keep all items separate.

### public/game/workday.webp

Create a real transparent 4-column x 3-row game sprite atlas for the same protagonist, young adult Chinese woman dark wavy ponytail from reference. Exact same 3:4 cells aligned exactly with the reference sheet, 12 completely separate full bodies one per invisible cell, centered horizontally with at least 10% clear margins around each body, feet aligned near bottom. No captions, no background, no shadows or extra scenery. Warm hand-crafted crisp pixel art, big head chibi proportions. Facing right. Row 1 pink pajamas and slippers from reference, four standing poses left to right: (1) standing on two feet stretching both arms high, (2) brushing ponytail with comb, (3) washing hands with soap bubbles, (4) holding a broom sweeping the floor. Row 2 wears orange cardigan dark trousers and a forest green barista apron; (1) standing holding a folded tea towel, (2) leaning forward wiping tiny wood table with towel, (3) washing a cup with bubbles, (4) checking a little notepad and writing down a customer's order. Row 3 same orange cardigan green apron dark trousers, four stages of assembling a drink: (1) holding clear empty latte glass, (2) pouring milk from pitcher into the tall glass, (3) adding dark espresso, (4) handing completed latte drink to right with a smile. Every figure occupies just its own cell as in the reference grid.

### public/game/dishes.webp

Original pixel art game menu sprite sheet of 16 little cooked dishes for an educational Chinese life simulator. Uniform flat pale cream #fff9e7 backdrop all the way to edges. EXACT square grid 4 equal columns times 4 equal rows, one isolated fully visible plate or bowl centered in each cell. Exact horizontal and vertical alignment, 14% clear margins in each tile. Detailed cozy 16 bit hand-dithered pixel graphics, chunky outline, three-quarter overhead view. No writing, shadows, text, dividers or frame. EXACT ORDER. Row 1 left to right fried sunny side up egg, egg noodle bowl with leafy greens, Chinese red tomato stir-fried with scrambled eggs, egg fried rice. Row 2 garlic stir fried bok choy, tomato egg drop soup, Chinese stir fry shredded pale potato and thin green pepper, sliced pork with green peppers. Row 3 glazed brown chicken wings, red-braised pork belly chunks, steamed Chinese dumplings on plate, beef noodle soup. Row 4 mapo tofu, Chinese hot pot with mushrooms, glass of pearl milk tea, latte with heart foam art in china cup.

### public/game/supermarket.webp (nền gốc)

Ảnh nền và nhân vật được tạo từ ảnh mẫu người dùng cung cấp bằng công cụ imagegen tích hợp và lưu dưới dạng WebP. Biển tên, hội thoại, nhiệm vụ, sơ đồ và các nút tương tác do React hiển thị.

```text
Use the uploaded game screenshot as the edit target. Reconstruct ONLY its gorgeous full-bleed supermarket background plate, a widescreen landscape 16:9 view for an interactive game. Seamlessly remove every single UI element, ALL text and signage, all buttons, icons, arrows, outlines and panels everywhere. Remove the central player and shopping cart and remove the green-uniform employee; keep the wide, warm sunlit tiled central walkway completely clear so sprites can be added later. Preserve perspective and the same cozy, beautifully detailed hand-painted anime game illustration, warm morning light, glints off the peach polished tiles, ceiling strip lights, rear picture windows, colorful packages, plants, and 3 small adult NPC shoppers far back on the sides. Maintain this layout: elevated view straight down a wide center aisle with vanishing point in upper center, left foreground shelves of jars and condiments, right foreground shelves of bottles of cooking oil, rice bags and drinks, rear left-of-center abundant fresh green vegetable bins at x39%, fresh citrus and apples at x57%, refrigerated meats at x74%, staffed checkout with till and red rope at right edge x90%, several milk and egg displays on left. Leave open walkable floor from x36% to 61% at bottom and x32% to 74% in middle. All elements rendered to all four edges, no margins or vignette. No letters or readable text, no logos, no HUD, no interface, no central character.
```

### public/game/market-characters.webp

```text
Use the uploaded game screenshot as the edit target. Extract and redraw only TWO separate full-body game sprites side by side on a transparent background. Left sprite is the original heroine seen FROM BEHIND pushing her small metal wire shopping cart, brown high ponytail, loose warm off-white hoodie, small beige backpack with coral trim, blue jeans, white sneakers. Show whole girl AND her trolley with red handle to her right as a single sprite, seen from the same slightly elevated rear 3/4 viewpoint as the center player in the reference, walking away toward upper right. Right sprite is the completely separate friendly adult female supermarket employee seen from FRONT facing the camera with brown hair in high bun, white short sleeve polo, dark green apron with small name badge, dark trousers and brown shoes, gesturing welcomingly, just as in screenshot. Original lively chibi anime 3D painted game artwork, softly outlined detailed illustration, rosy cheeks, polished highlights, warm soft shop lighting. Landscape canvas, each character with their props centered completely within their own HALF of the canvas, equal standing heights, both entirely visible from top of hair to soles with small transparent padding, separated by a generous gap at vertical midline. No ground, no background, no shadow, no HUD or signage or words or arrows or icons or panels, no extra items, no overlap, transparent alpha.
```

### public/game/market-aisles.webp

Nền siêu thị có lối đi ngang. Dùng imagegen tích hợp với nền gốc làm tham chiếu.

```text
Edit this supermarket background for better game walkability. Keep the same exact setting, children's book anime game background art, viewpoint, fluorescent lights and sunlit tiles, shelves, distant NPC shoppers and rich colors. The goal is a big empty SPACE FOR THE PLAYER to move around in the middle. Change the arrangement of the lower foreground shelf islands to leave a broad horizontal cross-aisle of empty peach tiled floor, running uninterrupted from the left to the right, all the way across the middle of the frame. The whole band from 39% to 65% of image height must be EMPTY tiled floor. Pull the camera higher so we can look down at the floor. Keep the existing wall displays, eggs & milk on the left, green veg and apple stands at the back, meat cooler and cash register on the right strictly in the UPPER 38% of the frame, shrink upper objects where necessary. Remove the posts across the checkout and move the man near the meat case back by the cooler. Only two low stocked foreground shelf islands in the lower corners. Shorten the shelves, their tops MUST start below 65% height. The low shelves with sauce jars and toiletries should be entirely at bottom left x=12-29%, and the low shelves with rice bags and yellow cooking oil bottles, soft drinks should be at bottom right x=68-84%. Keep the central vertical path clear from left x=30% to right x=67% through entire foreground. Keep all floor and walls connected and naturally perspectival, same camera axis. No protagonist, no cart, no foreground people, no text, no arrows, no HUD, no posts, no signs, no outlines. Wide 16:9 uninterrupted game background illustration.
```

### public/game/market-walk.webp (bản cũ)

Ảnh 4 cột và 3 hàng, mỗi cột là một tư thế bước và mỗi hàng là một hướng. Dùng imagegen tích hợp với ảnh market-characters.webp làm tham chiếu.

```text
Create a transparent game walk-cycle sprite sheet for the shopper character from the attached game artwork. Use ONLY the woman on the LEFT with her shopping trolley as design reference. Do not include the employee. A precise rectangular 4-column x 3-row grid of 12 isolated full body action sprites. All four frames in each row show a consistent view of the SAME short chibi woman, a high dark brown ponytail, cream hoodie, blue jeans, white sneakers, beige backpack with red buckles, pushing the same SMALL silver supermarket trolley with a red handle, tiny packages inside and visible small wheels. Same sweet polished warm anime game art and detailed fine outlines. Camera elevated 20 degrees. Landscape 4:3 sheet, each cell square, equal invisible spacing, generous transparent gaps between cells. Entire figures with feet and full shopping trolley in every frame. No labels, no grid lines, no shadows or floor or decoration.
Top row: four frames from REAR facing AWAY from viewer, walking toward the upper right, three quarter REAR view with backpack and ponytail visible, pushing the cart forward as in reference.
Middle row: four frames strictly SIDE VIEW walking towards the RIGHT, hands pushing trolley in front to the right.
Bottom row: four frames seen from the FRONT walking TOWARD viewer, slightly to the right in a front three-quarter view, cute smiling brown eyes and bangs, trolley in foreground on the right.
Within each row animate the walking LEGS. Column 1 left foot forward and right heel raised behind. Column 2 passing pose both feet close together. Column 3 right foot forward left leg extended behind, sole raised. Column 4 passing pose other foot forward. Make the legs visibly different from frame to frame, cart and upper body stable. Match the height, baseline, scale and angle within every row. Three precise horizontal bands of FOUR sprites each, one view per row. Consistent character silhouette, uniform sprite sizes with each sprite plus cart centered in its square cell. Genuine transparent alpha background.
```

### public/game/nhat-tuyet-market.webp

Dùng imagegen tích hợp với hàng cuối của `public/game/nhat-tuyet.webp` làm mẫu cho gương mặt, mái tóc và trang phục Tiểu Tuyết. Ảnh `public/game/market-walk.webp` chỉ dùng để tham chiếu bố cục và chuyển động. Mỗi hàng có 4 khung hình, lần lượt nhìn từ sau, bên cạnh và phía trước. Nhân viên siêu thị tiếp tục dùng `market-characters.webp`.

```text
Edit the second image, a game sprite atlas. Replace the shopper in ALL 12 frames with the SAME EXACT adult woman in the BOTTOM ROW of image 1. Image 1 bottom row is the ONLY source for her character identity, body proportions, clothing and warm, crisp pixel-art illustration style. Match her softly rounded face with open forehead, large gentle dark oval eyes, slightly rosy cheeks, tiny curved smile, and very distinctive full chestnut brown WAVY hair, side parted, tied at the NAPE with a tiny ivory tie in a big, loose, wavy LOW ponytail falling to the shoulder blades, round white pearl drop earrings. In every view she wears her rust burnt-orange ribbed KNIT CARDIGAN with sleeves and buttons, plain ivory crew-neck top underneath, charcoal navy straight wide ankle trousers, brown leather flats. The back of the cardigan is plain. Absolutely NO hoodie, no backpack, no sneakers, no jeans, no high ponytail, no bangs, no apron, no pajamas. Show this precise character pushing a shiny small red-handled wire metal shopping trolley with a few grocery packages and four small wheels. Keep image 1's charming retro 2D cozy RPG look, delicate dark brown pixel edges and warm hand-shaded pixel clusters. Keep the game shopper's large chibi head and small body.
Image 2 is layout and movement reference ONLY. Keep EXACTLY its 4:3 canvas and 4 columns by 3 rows of twelve SQUARE cells. In each invisible cell, center the shopper together with trolley, full-body from hair to shoes and full cart. Slightly elevated view. The same camera, placement, size, head height and wheel baseline for each frame in the same row. Leave at least 5 percent transparent margin inside each cell on all sides. Four poses per row: 1 left leg reaching forward, right foot behind with heel raised, 2 feet coming together at rest, 3 right leg forward, left foot trailing with heel raised, 4 feet passing close together on opposite leg. Make the two leg strides visibly alternate. Hands stay on the cart.
ROW ONE: 4 consecutive frames of three-quarter REAR view walking AWAY from us slightly to the RIGHT, show her LOW ponytail against the rust orange cardigan back, NO BAG. ROW TWO: 4 consecutive frames of SIDE profile walking RIGHT with trolley to the right. ROW THREE: 4 consecutive frames of three quarter FRONT view coming toward viewer slightly to right, with smiling face and earrings clearly visible, trolley to right in foreground.
Pure transparent alpha channel between and around the sprites, no shadows, no ground, no lettering, no grid lines, no additional characters.
```

### public/game/market-goods.webp

ImageGen tích hợp, tham chiếu phong cách từ `public/game/fruits.webp`. Ảnh trong suốt 4 cột × 4 hàng theo thứ tự `extraArt` trong `kitchen.ts`.

```text
Create a new transparent square game asset, one 4 by 4 sprite sheet, containing exactly 16 different colorful grocery item icons. Match the reference's cute pixel art, glossy pixel highlights, simple playful rounded shapes, rich saturated colors, warm dark brown pixel outlines and hand-shaded shadows. Reference for style only. Each item is unmistakable when seen very small. All items isolated on pure transparent alpha. No lettering, no numerals, no grid, no floor, no cast shadows. No extra objects. Very regular spacing. Four equal-width columns and four equal-height rows of SQUARE cells. Center each sprite on its cell center, icons fill about 78% of cell, leave a fully transparent margin around every sprite with absolutely no touching across cell boundaries. Strict exact order left to right:
Row 1: yellow green pear with brown stem and leaf; pink peach with a crease and a leaf; golden pineapple with green crown; plump yellow orange mango with green shading at stem and long leaf.
Row 2: bright pink dragon fruit sliced open to show white flesh and tiny black dots; one bright yellow lemon; a white and pink single serving yogurt cup with little strawberry picture and foil lid; yellow Swiss cheese wedge with holes.
Row 3: stick of pale yellow butter partly wrapped in silver foil; loaf of fresh golden brown bread with 3 diagonal cuts; one whole silvery blue fish; one curved orange shrimp with tail.
Row 4: clear green tea bottle with green cap and green leaf symbol; clear amber apple juice bottle with red apple picture; cloth sack brimming with white rice grains; red chili sauce jar with red chili pepper picture.
Every cell contains only the one specified object. Square atlas, 4 rows of 4 completely independent sprites.
```

### public/game/market-pantry.webp

ImageGen tích hợp, cùng ảnh tham chiếu. Ảnh trong suốt 5 cột × 4 hàng theo thứ tự `pantryArt` trong `kitchen.ts`.

```text
Create one transparent 5-column by 4-row sprite sheet, exactly 20 distinct single game item icons. Canvas width:height ratio 5:4, landscape. Style only from the reference: cute retro pixel art, chunky warm brown pixel outlines, glossy highlights, mouthwatering bright colors and detailed shading, very distinctive even at tiny size. Store inventory for a Mandarin learning game. Center each object in its own invisible square cell, about 75% of cell height, equal generous transparent padding between isolated items, no touching. No ground plane or cast shadows. No writing except single specified Chinese characters on condiment labels. No brand logos or typography or grid lines. No decoration. Strict order of 5 objects per row left to right:
Top row (meals) — 1 rectangular raw pork belly slab with distinctive horizontal pink and white fat layers, 2 small clear pink plastic bag of white sugar crystals with red label 糖, 3 tall slender clear bottle dark soy sauce with red cap and yellow label 酱, 4 small neat stack of round pale uncooked dumpling wrappers, 5 blue bowl of loose pink minced meat.
Second row — 1 whole upright napa cabbage, light green ruffled leaves with thick white stalks, 2 raw deep red beef steak white marbling, 3 orange spice seasoning sachet with red chili and star anise picture, 4 plump brown mushroom with cream stem, 5 light blue clear water bottle with blue cap.
Third row — 1 mint toothpaste tube, 2 blue toothbrush, 3 pink soap bar with bubbles, 4 white milk carton with blue gable top and black cow print spots, 5 glass of bright orange juice with orange slice.
Last row — 1 stack of folded turquoise bath towels, 2 purple pump shampoo bottle decorated with flower, 3 wooden hair comb with teeth, 4 short bulbous brown glass bottle of black vinegar with big cream paper label 醋 and gold cork, 5 clear takeaway cup of tan milk tea with dark tapioca pearls and fat straw.
Precisely FIVE icons horizontally and FOUR rows vertically on transparent alpha.
```

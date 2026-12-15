# Tranh Khởi động HSK 4

Bộ tranh gồm 118 tệp WebP trong `public/lessons/hsk4-practice/`. Mỗi tệp có tên `{số bài}-warm-{số hình}.webp`. Trong phần Khởi động, hình thứ i ứng với từ `warmup.choices[warmup.answers[i - 1]]` trong `src/data/hsk4/{số bài}.json`. Bài 5 dùng chung bốn hình cho cả bài ghép món ăn và bài ghép hương vị.

ImageGen tích hợp đã vẽ tranh dựa trên hai ảnh tham chiếu, theo thứ tự sau.

1. `public/lessons/hsk1-lesson1/office-greeting.webp` làm mẫu về màu sắc, chất liệu và ánh sáng.
2. `public/lessons/hsk1-art/cast.webp` làm mẫu về nhân vật. Số thứ tự chân dung đếm từ trái sang phải, từ trên xuống dưới, bắt đầu bằng 1. Tên và số chân dung được đối chiếu với `Hsk4Speaker.tsx`.

Mỗi lần vẽ tạo một bảng gồm ba cột và bốn hàng. Hai hàng đầu dành cho bài lẻ, hai hàng cuối dành cho bài chẵn. Riêng bài 5 chỉ lấy bốn ô đầu. Các hình được tách theo đường phân ô thực tế và xuất WebP. Khi thay tranh, kiểm tra phiên bản URL của ảnh Khởi động trong `Hsk4Exercises.tsx`.

## Hướng dẫn dùng chung

Ghép nguyên văn khối sau với phần mô tả tương ứng bên dưới để có prompt của từng cặp bài.

```text
Paint ONE SQUARE full bleed sprite atlas of TWELVE finished color vocabulary illustrations for a Chinese textbook. STRICT LAYOUT: 3 equal columns ACROSS and 4 equal horizontal rows DOWN. All cells landscape 4:3, left-to-right row order. Thin straight pure white dividing lines at x=33.33%,66.67% and y=25%,50%,75%. Exactly 12 panels. No outer margins, no frames, no captions, no words or letters, no watermarks. Each cell is a standalone scene. Keep faces and important objects well inside each tile, away from edges. Reference 1 is the precise art style: luminous hand-painted gouache on softly textured paper, beautiful warm afternoon light, cream, gold, soft coral, fresh greens, teal, soft shadows, charming expressive faces with clear dark eyes and blush. Reference 2 is the exact character casting board ONLY (count portraits from 1 at top left to 16 bottom right in row-major order). Match face, age, hair, signature clothes exactly where specified. Do not replicate that portrait grid! Design for a small thumbnail, bold clear focal point in each cell, minimal clutter, strong readable silhouettes. Fully clothed. No photography, no 3D. Follow this storyboard exactly. Do not print the instructions:
```

## Bài 1 và 2

```text
ROW ONE, left to right:
1 A Chinese female classroom teacher in her 30s with dark hair in a high neat bun, cream blazer and teal shirt teaching in front of a green chalkboard, chalk in one hand, open book in other.
2 A busy sunny university cafeteria, wide view, students queue with trays at a long serving counter behind rows of dining tables.
3 Chen (1, tousled black hair navy T-shirt) and Bai (2, shoulder length honey-blonde wavy bob with bangs and lavender top) are enthusiastic fans cheering in stadium seats with raised fists, exuberant open mouths.
ROW TWO:
4 Closeup of a thick messy stack of paper documents and a couple of manila folders, no people.
5 Closeup of a small red passport and a plastic university ID card with the smiling headshot of Bai (2, blonde with bangs) and abstract lines, on desk. No readable text.
6 Proud young man Chen (1, tousled dark hair) wearing a black doctoral graduation cap with gold tassel and black doctorate robe with broad red velvet stole holding a rolled diploma.
ROW THREE:
7 A sunny spacious apartment living room with a sofa, rug, coffee table and TV, no people.
8 Young man Li Wen (3, middle parted dark hair, thin round glasses, moss-green hoodie) kneeling in sunny garden, actively planting a small seedling in soil by hand, trowel.
9 College CLASS graduation ceremony outdoors: group of jubilant students in black graduation robes throw several mortarboard hats into the air. Bai (2 blonde wavy bob) and Li Wen (3 dark hair round glasses) front center.
ROW FOUR:
10 Bright modern home kitchen, stove, kettle, hanging utensils, wooden cabinets and counter with sink, no people.
11 Bai (2 blonde bob, lavender blouse) tidies a messy apartment, putting neatly folded clothing into a storage box.
12 Close up of a large cream price tag with bold red ¥ 99 tied onto a new tan handbag in a boutique, simple background.
```

## Bài 3 và 4

```text
ROW ONE, left to right:
1 An insurance concept. Two very large cupped protective hands shelter a miniature family of three standing on a signed paper policy with round gold seal. Teal background.
2 Closeup of Chen (reference portrait 1, dark tousled hair, navy tee) holding up a smartphone payment code to a store checkout reader, focus on device.
3 Bai (2, French young woman, wavy honey blond bob with bangs, lavender top) shopping online from her laptop. Big shopping cart icon and thumbnails of shoes on the screen, a parcel next to her.
ROW TWO:
4 A friendly male parcel delivery courier in blue uniform, blue cap holding a big taped cardboard parcel out towards viewer, delivery van behind him outdoors.
5 Wide rear view of two friends sitting on sofa watching a large TV showing a soccer match in living room.
6 Protection concept. Chen (1, navy T-shirt, tousled black hair) shields a kitten from heavy rain with an umbrella. Big falling raindrops all around the dry kitten.
ROW THREE:
7 A single bright red electric scooter with step-through body, saddle, mirrors and wheels parked next to a sunny wall.
8 A crowd of bus passengers standing and sitting, interior bus scene with hand loops. Chen (1, tousled dark hair, navy tee and backpack) stands holding a hanging loop.
9 A small group of supermarket carrier bags with soft loop handles, grocery produce peeking out, no people.
ROW FOUR:
10 A bouquet of fresh pink, white and yellow flowers wrapped in brown paper, close up.
11 Bai (2, honey-blond shoulder length wavy hair and bangs, lavender) bows gratefully with hands clasped and joyful smile to an older Chinese woman who has returned her wallet.
12 A complete traditional Chinese breakfast spread on a sunlit wood table. Hot soy milk in a glass, two fried dough sticks, bamboo steamer of fluffy buns, boiled egg, no people.
```

## Bài 5 và 6

```text
ROW ONE, three individual Chinese dishes, no people:
1 Songshu guiyu, Suzhou squirrel-shaped mandarin fish, a whole deep-fried fish curled upward at the head and tail with cross-hatched crispy diamond-cut flesh under shiny sweet orange red glaze on an oval white platter.
2 Hongshao yangrou, large dark-brown glossy chunks of red braised lamb with green scallion sections in a black clay pot.
3 Suantang mixian, a steaming bowl of long white round rice noodles in orange sour broth with tomato wedges, greens and cilantro, chopsticks lifting some white noodles.
ROW TWO:
4 Laziji, a white plate piled with crisp dry fried diced golden chicken pieces and LOTS of vivid red dried chili sections and peanuts.
5 Alternative food still life of the same Chinese orange sweet and sour squirrel-shaped whole fish centered on an oval white platter, tail up.
6 Alternative overhead view of the fried golden chicken with lots of dried red chilis on porcelain plate.
ROW THREE:
7 At a clinic a smiling Chinese female nurse with dark hair in a low bun wearing a nurse cap and light blue uniform, holding a clipboard in arms, head and shoulders.
8 Wide view of a very large bright airy hospital lobby with a high ceiling, rows of seats, reception desk, glass walls. No words.
9 Close portrait of young Li Wen (3, thin round dark glasses, parted black hair, moss green hoodie) after jogging on a hot sunny day with distinct big beads of perspiration running down his forehead and cheek, wiping sweat away.
ROW FOUR:
10 At the clinic a Chinese female nurse in light blue uniform and nurse cap giving a routine injection with a small syringe to adult patient Bai (2, honey blond bob with bangs, short sleeved lavender blouse) in upper arm. Friendly non-graphic educational illustration.
11 Close-up of unwell Bai (2 wavy honey blonde bob with bangs, lavender sweater) eyes tightly closed, coughing into her bent elbow, short motion lines near mouth.
12 Bai (2 wavy honey-blond bob, lavender pajamas) sitting up in bed stretching arms high as she wakes up in morning sun, pillow, alarm clock.
```

## Bài 7 và 8

```text
ROW ONE, three different office scenes:
1 An interruption: Wang Yixue (5 Chinese woman with wavy low side ponytail, terracotta cardigan and pearls) trying to concentrate at desk, a colleague at the door knocks, she looks up from work mid-writing.
2 Yang (7 clean side parted hair, white shirt and teal tie, suit jacket) on a business trip walking through an airport with a rolling suitcase and a business briefcase.
3 Wang Yixue (5, brown low ponytail, rust cardigan) having a bright idea, index finger up and a radiant light bulb next to her head.
ROW TWO:
4 Yang (7, clean side part, white shirt teal tie) talking face to face across desk with Wang Yixue (5 mature woman, low ponytail terracotta cardigan) engaged in business discussion, open hand gestures.
5 Closeup of an open spiral planner notebook angled on desk, to-do list with red check marks next to blank lines, pen and calendar.
6 A lively covered fresh food market seen down the aisle, stalls of colorful fruit and vegetables, customers walking among them.
ROW THREE:
7 Office work. Yang (7 dark side part, white shirt and teal tie) concentrating hard at a desk typing on a laptop, stack of files, clock, bright city office.
8 Tourism: Annie (4 long wavy chestnut hair, coral blouse) and Bai (2 honey blonde wavy bob with bangs and lavender blouse) with backpacks, tourist map and camera on the Great Wall of China under a bright sky.
9 A simple legible diagram on a cream board: bars decreasing from tall at left to short at right, thick red downward zig-zag arrow descending from upper left to bottom right. No numbers.
ROW FOUR:
10 Relaxation: Li Wen (3, black middle parted bangs, thin round black glasses, moss-green hoodie), reclining in a hammock under trees with hands behind head, eyes closed peaceful smile.
11 Museum visit. Bai (2, wavy honey blonde bob, lavender) and Annie (4, long wavy brown hair coral shirt) admiring an ancient Chinese bronze vessel in a large glass museum display case.
12 Sunlit straw sunhat with brown band and navy baseball cap on hooks on a cream wall. Only hats.
```

## Bài 9 và 10

```text
ROW ONE:
1 Patience. Wang Yixue (5 mature Chinese woman, brown low side ponytail, rust cardigan) calmly fitting one tiny piece into a very large intricate jigsaw puzzle at home, many puzzle pieces.
2 Emotional support: caring Li Wen (3 round dark glasses, middle parted hair, forest green hoodie) warmly clutches worried Bai's hand across table with both of his hands, reassuring her. Bai (2, honey blonde wavy bob with bangs, lavender).
3 Romantic date: Li Wen (3 round glasses, dark middle parted hair, green sweater) offering red roses to joyful Bai (2, honey blonde wavy bob with bangs lavender dress) at candlelit restaurant table by the river at night.
ROW TWO:
4 Birthday wishes, smiling Chinese parents (5 low ponytail terracotta cardigan and 6 father short hair in light blue shirt) clapping as their son (9 tousled dark haired little boy) blows out candles on birthday cake wearing party hat.
5 Stages of human life in a single horizontal row of 5 progressively taller then older fully dressed male figures from crawling baby, schoolboy, young adult, mature father to elderly gray-haired grandfather with cane. Warm plain cream background.
6 Closeup of chocolate bars broken into segments and small chocolate truffles on wooden table, no people.
ROW THREE:
7 Large clear vertical outdoor red liquid thermometer on wooden post with short scale markings, snow and blue sky in the background.
8 Lush green potted plants with different leaf shapes and terra cotta pots on a sunny windowsill.
9 Winter school vacation. Chen (1 black tousled hair navy parka and scarf) and Bai (2 honey blonde wavy bob with bangs, lavender winter coat) tossing snowballs, celebrating outdoors among snowy trees during winter break.
ROW FOUR:
10 A clear gesture of refusal, Chen (1 tousled dark hair navy clothing) shaking his head, frowning, one palm held out facing the viewer in a firm 'no' gesture as someone offers him something.
11 Pile of discarded rubbish including crumpled cans, paper cups and banana peels spilling out of a green waste bin and garbage sack, no people.
12 A funny misunderstanding. Two puzzled adults Chen (1 dark tousled hair navy tee) and Bai (2 blonde bob lavender top) each point in opposite directions while looking at one another confused, a small question mark above each head outdoors.
```

## Bài 11 và 12

```text
ROW ONE:
1 Study materials, close-up of a stack of reference books, printed documents and colorful file folders with binder clips and a magnifying glass on a library table.
2 Parents: mother Wang Yixue (5 adult Chinese woman with low wavy side ponytail terracotta cardigan pearls) and father Liu Ming (6 short black hair blue shirt) each holding one hand of their little girl (8 two short pigtails with pink bows and pink sweater) carrying school backpack at the school gates.
3 A school exam paper on desk marked with a big red handwritten score "100" underlined twice, red check marks, red pen nearby. No other readable text.
ROW TWO:
4 Computer monitor with a web browser open to a website page with colored navigation tabs, address bar, a picture and gray text bars, cursor arrow. No legible writing.
5 A beautiful black upright piano with exposed keyboard and wooden stool by a sunny window. No people.
6 Studying alone: Annie (4 long chestnut wavy hair, coral blouse, pearl earrings) wearing headphones studying by herself at a desk at home, taking handwritten notes from a laptop lesson with an open textbook.
ROW THREE:
7 Extreme close-up crop of the middle of a young adult Chinese woman's face smiling lightly with the nose prominently centered, index fingertip pointing right at the tip of her nose.
8 Courage: brave young man Yang (7 black side-parted hair) with helmet and safety harness climbing a tall steep rock face high above a valley with a rope.
9 Taking off clothing: adult Yang (7 black side parted hair, white shirt teal tie) slipping his arms out of his dark coat at home, one arm still inside the coat, white shirt completely visible.
ROW FOUR:
10 A large vivid red percentage discount tag reading "-30%" hanging from a clothes rack of sweaters in a shopping mall.
11 A single pink cable-knit wool sweater with long sleeves hanging on a wooden hanger against cream wall. No price tag.
12 Sad: Wang Yifei (15 adult Chinese woman long straight dark hair, pearl drop earrings, ivory blazer and teal top), eyes downcast, visibly sad crying, wiping a tear from her cheek with a tissue.
```

## Bài 13 và 14

```text
ROW ONE:
1 Liu Xiaoming (9, happy little boy with short tousled black hair in white tee) shouting to call someone outdoors with both hands cupped around his wide open mouth, small voice rays, park setting.
2 Two young schoolboy brothers, older giving younger a piggyback ride, similar dark tousled hair, laughing in front of home. No other people.
3 A dense grove of tall leafy green trees, a narrow earth path, sun filtering through branches, no people.
ROW TWO:
4 Closeup still life of bunches of ripe purple and green grapes with green vine leaves on wood.
5 A plate of several round golden Chinese Mid-Autumn mooncakes with ornate molded flower patterns, one cut to show yolk and bean paste, teacup, round full moon in background.
6 A majestic striped orange and black tiger in a forest. One tiger only, head prominent, friendly.
ROW THREE:
7 A close-up of loose dried green tea leaves heaped in an open round tin and on a bamboo scoop by a glass of green tea.
8 A retail price reduction: sneakers for sale in a Chinese shop with a big striking red downward arrow on a price tag showing old price ¥100 crossed out and new price ¥60. Focus on drop in price.
9 Empty open kraft cardboard rectangular box with four open flaps centered on table, no people.
ROW FOUR:
10 Apology: Annie (4 long chestnut wavy hair, coral blouse, pearl earrings) looks sincerely sorry and bows towards a woman in a green apron, palms together, broken cup on counter.
11 Packing tea: The shop assistant (11, dark hair coiled low side bun, white shirt, bottle-green apron) is pouring loose green tea leaves with a scoop INTO a square open gift box on shop counter. Focus on the action of filling.
12 A single elegant camel-colored trench coat with lapels, long sleeves and buttons hanging on wooden hanger in a boutique. Entire coat visible.
```

## Bài 15 và 16

```text
ROW ONE:
1 Getting a haircut. Male college student Li Wen (3, black hair with parted bangs, round black glasses) seated in barber chair wearing a cape, barber carefully cutting his hair using scissors and comb.
2 Exterior of a large industrial factory, rows of sawtooth roofs and tall industrial chimneys against blue sky. No text.
3 Close-up of a smartphone in one hand, a screen showing clear blue and white rounded instant message chat bubbles with three dots. No text.
ROW TWO:
4 A vanity mirror. A prominent large round framed mirror on dressing table reflecting sunny window and a plant. No people.
5 Job interview: nervous Li Wen (3, young adult, middle parted black hair and round dark glasses, white shirt and muted green tie) on one side of office desk facing two professionally dressed older interviewers with a resume on desk.
6 Happy new graduates, two male friends Chen (1, tousled black hair, no glasses) and Li Wen (3 middle parted black hair with round dark glasses) in black graduation robes and square graduation caps holding rolled diplomas tied with red ribbons, campus outdoors.
ROW THREE:
7 Young woman Bai (2, honey blonde wavy bob with bangs, lavender top) on a sightseeing trip with travel backpack, wheeled suitcase and a map on a scenic lakeside Chinese path.
8 Early morning: round golden sun rising over green hills and rooftops with light morning mist, birds, small clock next to a steaming mug in foreground, view through window.
9 Detailed closeup of a paper daily schedule with a column of times 08:00, 10:00, 12:00 down left and colored horizontal blocks to right, pen on the book. No words.
ROW FOUR:
10 Watching: rear three-quarter view of Wang Yixue (5 dark low wavy ponytail, terracotta cardigan) and Yang (7 neat dark side part white shirt teal tie) watching a big screen showing a video in a meeting room.
11 Concept of increase. Several stacks of gold coins, lowest at left, progressively higher towards right. A prominent teal upward arrow going up from bottom left to upper right.
12 Disappointment. Bai (2, honey blonde shoulder-length wavy hair with bangs, lavender top, pearl earrings), sitting beside her packed suitcase looking sad and disappointed over a cancelled flight, head resting in one hand, downcast eyes, travel ticket in other hand.
```

## Bài 17 và 18

```text
ROW ONE:
1 Closeup of a glass of bright freshly squeezed orange juice with a straw, orange halves and citrus juicer on table in sunlight.
2 Athletic middle aged Chinese male sports coach in navy tracksuit and blue cap with a whistle on neck lanyard, holding a clipboard and giving directions in a sports hall.
3 Closeup of an open individual yogurt cup with lid peeled back, a spoonful of thick white yogurt, strawberries and blueberries on the table. No printing.
ROW TWO:
4 School sports field with a curving bright red running track with white lines around a green lawn, soccer goal and school buildings beyond. No people.
5 Interior of fitness center with many treadmills and dumbbells, a young man Yang (7 neatly side-parted black hair, wearing teal sports shirt) working out in the middle distance. Show the whole gym.
6 Pile of golden chocolate chip cookies and rectangular tea biscuits on plate, no people.
ROW THREE:
7 Collecting a parcel. Bai (2 young woman honey blonde wavy bob with short bangs and a lavender top) taking a cardboard box OUT of an open parcel locker with many locker doors, focus on her action.
8 A variety of delicious traditional Chinese street snacks at a food stall, skewers of glossy red candied hawthorn, steamed dumplings in a bamboo steamer, scallion pancakes. No people.
9 Chinese AI assistant Xiaoyu as chef (16: young woman with distinctive high dark ponytail tied with teal elastic and a teal microphone headset), wearing a tall white chef toque, white chef uniform and apron, holding a wok and ladle at a kitchen counter. Show her face, headset, chef hat and ponytail.
ROW FOUR:
10 Pushing. Chen (1 Chinese male student, dark tousled hair, navy T-shirt) leaning forward PUSHING a metal shopping cart in front of him through a supermarket aisle. Side view, wheels visible.
11 A black-framed tabletop 3D printer with bright blue filament spool and moving nozzle building a small bright blue vase layer by layer on its flat print bed. No people.
12 Taking photos. Annie (4, young adult woman, long chestnut wavy hair, coral blouse) from over her shoulder, raising her phone horizontally with both hands taking a photo of a Chinese pavilion beside a lake, same pavilion visible on phone screen.
```

## Bài 19 và 20

```text
ROW ONE:
1 Young teenage boys, about thirteen, in casual sporty T-shirts and shorts happily playing basketball together outdoors in a sunny school courtyard.
2 Entrance. Young friends Annie (4, long chestnut wavy hair coral shirt) and Li Wen (3, round dark glasses green hoodie) showing paper tickets to attendant to enter through a broad open red doorway at a theater, velvet ropes leading to open entrance. Simple arrow pointing inside.
3 Celebration at home. Little girl Liu Xiaoxue (8, straight bangs, two brown pigtails tied with pink bows, pink top) clapping with mom Wang Yixue (5 low wavy ponytail and terracotta cardigan) and dad Liu Ming (6 cropped black hair, blue shirt) during birthday party with confetti and cake.
ROW TWO:
4 A young Chinese male singer on theatre stage joyfully singing into a handheld microphone, mouth open, bright spotlight, red velvet curtains, musical notes.
5 A collection of colorful printed travel photographs with slim white borders spread out on a desk: mountains, Chinese lakes, pagodas, gardens, blue sea.
6 Winning an award. Smiling Bai (2, shoulder-length wavy honey blonde bob with bangs, lavender dress) with a medal around her neck proudly raises a large gold trophy cup at awards ceremony, confetti.
ROW THREE:
7 Airport security checkpoint, Chen (1 tousled black hair, navy shirt) placing his backpack in a gray tray on conveyor belt, airport scanner and uniformed attendant at side.
8 Heavy traffic jam: many cars and buses stuck bumper to bumper in three lanes on urban road, red brake lights, elevated view.
9 A friendly Chinese female tour guide smiling raising a bright yellow triangular flag on stick and leading a small group of tourists near a traditional Chinese pavilion by a lake.
ROW FOUR:
10 A single large white commercial passenger airplane with blue tail and landing gear extended on final approach above airport runway, airport buildings and control tower in distance. No lettering.
11 Closeup of an oval airplane cabin window with blue sky and fluffy clouds viewed through it, cabin interior trim visible, no people.
12 A scenic empty winding asphalt road with white markings through green wooded hills in daylight, no cars, no people.
```

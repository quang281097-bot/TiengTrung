# Tranh Khởi động HSK 2 và HSK 3

ImageGen tích hợp đã tạo 10 bảng tranh từ mẫu ánh sáng, chất liệu trong `public/lessons/hsk1-lesson1/office-greeting.webp` và mẫu nhân vật trong `public/lessons/hsk1-art/cast.webp`, theo thứ tự trên.

Mỗi cấp dùng 5 tệp `warmup-1.webp` đến `warmup-5.webp` trong `public/lessons/hsk2-art` hoặc `public/lessons/hsk3-art`. Mỗi bảng có 16 ô, đọc từ trái qua phải, từ trên xuống dưới. Số ô trong dữ liệu chạy liên tục từ 1 đến 80 cho từng cấp. Khi thay tranh, đối chiếu ô với mô tả và đáp án trong `src/data/hsk2Warmups.ts` hoặc `src/data/hsk3Warmups.ts`.

HSK 2 bài 8 dùng thêm hai mũi tên. HSK 3 bài 9, 11, 16 và 18 dùng thêm tranh trong `activities.webp`, `rivers.webp` và `customs.webp`. Các vị trí trên tranh gấu trúc dùng tọa độ phần trăm của hình sau khi cắt.

## Prompt dùng chung

Ghép đoạn dưới đây với phần mô tả từng bảng.

```text
Educational illustration sheet for a Chinese language course. Paint a square contact sheet of exactly 16 separate illustrations arranged in a mathematically regular 4-column × 4-row grid. Each square is one independent image, edge-to-edge. Exactly equal widths and heights, cuts at 25%, 50%, 75% both ways, no extra margins, no frames, no panels joined. Keep important details 10% clear of crop edges. Read left to right. Use reference 1 for warm gouache painting style, rich natural lighting and colors, brushwork on fine paper. Reference 2 is the character identity guide, numbered 1–16 in reading order. Match faces, hairstyles, specified outfits and age. Vary backgrounds from natural setting to simple warm cream for isolated objects. Expressive eyes, clear gestures, attractive detailed painting. No writing, no text, no numbers, logos or watermarks, no icons, no captions. Each tile teaches just one meaning. Each row below must have exactly four distinct tiles, separated here by pipes.
```

## HSK 2 · Bảng 1

```text
Row 1: young man 1 in navy kindly helps an old man walking with cane by carrying his heavy grocery bags | embarrassed young woman 4 in coral apologizing with palms together and bowed head, another woman listening | family on holiday taking a selfie in front of the Forbidden City, sun hats | smiling man 3 in glasses green hoodie introduces two young women 2 blonde and 4 brunette to each other by outstretched hand, three people.
Row 2: single full yellow city bus at stop | woman 4 holding her hand up hailing a yellow taxi with roof sign at street curb | empty sunny classroom, rows of desks facing a blackboard | closeup of two hands exchanging a small blue paper admission ticket with a perforated stub.
Row 3: guy 7 in office shirt, broad approving smile and big thumbs up | a car being washed with foamy brush and water | tired woman 5 rubbing her eyes at a laptop after work | closeup of a hand holding one lidded take-out paper cup.
Row 4: one pair of dark blue jeans on hanger in boutique | rear view of mother walking away holding child's hand crossing a zebra crossing | overhead paint pots in many vivid different colors | one blue school backpack on cream.
```

## HSK 2 · Bảng 2

```text
Row 1: a wrapped gift box with red bow | portrait of smiling elderly Chinese grandmother, short fluffy grey hair | spacious hotel room with white linens and bedside lights | happy old Chinese grandfather portrait.
Row 2: man 7 seen from inside an office entering through its doorway facing us | woman 4 walks towards us to join a friend in foreground outdoors | rear view of two people walking away into a house, door open | man 6 climbing DOWN stairs towards us, seen from below.
Row 3: rear view of parent and child holding hands crossing road walking away | rear view of a man descending a flight of stairs AWAY from us seen from above | three young friends laughing together, joy | row of colorful drawing pens and brushes standing up.
Row 4: single large fish underwater | simple neatly made bed, closeup | woman 4 opening a gift box with ribbon | overhead view child making a colorful painting with paintbrush.
```

## HSK 2 · Bảng 3

```text
Row 1: kids celebrating birthday at table, cake with candles | man 6 relaxing very comfortably reclined on armchair hands behind head | single orange basketball, close up on court | man 1 running in sportswear on a park path.
Row 2: swimmer doing front crawl in blue swimming pool | single black-and-white soccer ball on grass | portrait of husband 6 in light blue shirt looking to the right, ring on his hand | portrait of wife 5 in orange cardigan looking left with wedding ring.
Row 3: hot cup of coffee with latte art | entrance door of a shop with welcome mat and two potted plants | father 6 measuring height of little boy 9 by wall | side view man in business suit walking along sidewalk.
Row 4: seated students taking an exam, writing at separate desks | single bold red X inside a red circle on white | closeup sheet of simple arithmetic problems with pencil | small stack of colorful notebooks and one open notebook on pink desk.
```

## HSK 2 · Bảng 4

```text
Row 1: single closed white room door on a plain blue wall | two women laughing out loud together at mobile phone | inside pharmacy shop, counter, green cross sign and shelves of medicines | car driving along winding road through autumn trees.
Row 2: close up of medicine blister packs and capsules | woman 5 holding jaw wincing with toothache | nighttime dark street with big snowflakes falling under lamplight | smiling child politely covering ears with both hands.
Row 3: hand on doorknob opening door, light coming through | hand holding clear plastic water bottle against green | underground subway train arriving at station platform | bright sunshine and clear blue sky.
Row 4: gray overcast sky with thick dark clouds above lake | tall apartment towers at dusk, warm lights in windows | two young female students in class, one whispering a secret into the other's ear | hopeful young woman 4 with closed eyes, hands clasped making a wish, glints of light.
```

## HSK 2 · Bảng 5

```text
Row 1: lovely orange flowers | public restroom entrance, male female restroom pictograms on sign | happy family in red with lanterns holding red spring couplets for Chinese New Year | teacher 15 pointing at a book teaching child 9.
Row 2: female ballet dancer twirling in tutu on stage | extreme closeup of one brown eye with eyelashes | young schoolgirl with red tie and backpack smiling at viewer | black leather handbag on wooden table.
Row 3: friends sitting inside a car as seen from dashboard, wearing seatbelts | smiling student 1 holding up an open laptop computer in his hands | overhead view hand practicing Chinese calligraphy in a square-grid exercise notebook | a man standing outside the doorway of a house.
Row 4: two colorful birds perched on branch | a straight empty asphalt highway disappearing toward horizon with a long white center line | rear view of woman and young boy leaving home through open doorway out into the sun, seen from inside | airport terminal with airplanes visible through tall windows and chairs in foreground.
```

## HSK 3 · Bảng 1

```text
Row 1: back view of young woman with beautiful long brown hair cascading down her back | many small printed travel photographs pinned on a wall | man 3 in glasses welcoming a friend at the airport with handshake, arrival hall, luggage | two children of different heights standing straight at height measuring chart.
Row 2: two brightly colored rolling suitcases on cream | closeup of two burgundy passport booklets with small gold globe symbols, flight tickets sticking out | kitchen refrigerator with both doors open | white wall-mounted air conditioner with remote pointed at it.
Row 3: front loading washing machine | colorful flower garden with pathway | bathroom interior with toilet and a basin | lit bedside table lamp at night.
Row 4: elegant hotel bedroom with two beds | young woman 4 riding a horse on a sunny day | bright full moon in dark night sky | two fluffy white sheep on grass.
```

## HSK 3 · Bảng 2

```text
Row 1: professional camera closeup | aerial view of waves on blue sea | two backpackers hiking up a steep mountain trail | pair of white sneakers.
Row 2: a single leafy green tree in a meadow | glowing yellow sun setting in red sunset | closeup of hands taking a picture with smartphone | flowing musical notes with treble clef and staff on cream.
Row 3: simple couch against living room wall | rows of automatic train station ticket gates and a hand checking ticket | silver over-ear headphones | traffic lights against blue sky.
Row 4: overhead four-way road intersection | sleek Chinese high speed bullet train against mountains | one whole watermelon on cream | bunch of bananas on grocery scales.
```

## HSK 3 · Bảng 3

```text
Row 1: one bicycle side view | colorful striped skirt, no person | close up of a single Chinese five jiao coin on cream with a large digit 5, only exception to no numbers | one pair of denim shorts on a hanger.
Row 2: patient in striped hospital pajamas in hospital bed with IV bag on stand | mother checking a feverish child's temperature with a thermometer and a cool cloth | tailor measuring waist of a fully clothed heavyset man with tape measure | close-up of an ear, side view.
Row 3: seated athlete pointing to his extended leg | young woman 4 with cold sneezing into tissue | teacher 15 standing at green chalkboard with piece of chalk | ancient Chinese oracle bone artifact displayed in history museum.
Row 4: closeup of pencil filling in multiple-choice answer sheet | empty open-plan office, many desks with computers | smiling student in school uniform holding up a test with a large red underlined 100, special exception for score | closeup of simple math addition, subtraction and multiplication sums on a blackboard, digits and math symbols allowed.
```

## HSK 3 · Bảng 4

```text
Row 1: child 9 in hooded yellow raincoat in the rain, no umbrella | boats on a green lake from above | pretty park with pavilion, winding path, lawn and trees | city street with pedestrian crossing.
Row 2: a winter village covered in snow | single open umbrella in rain | loose black tea leaves with glass cup of amber red tea | two smiling middle-aged female neighbors chatting at adjacent apartment doors, each standing at her doorway.
Row 3: white porcelain plate with elegant blue decoration | artist with palette and brush painting on large easel in studio | loving married couple 5 and 6 standing arm in arm, show wedding rings | red gift box with golden ribbon.
Row 4: school principal wearing ceremonial academic robes awarding a diploma to graduating student | thick open dictionary with red cover, index tabs, narrow columns | beautiful library interior with towering bookshelves and study tables | handheld e-reader tablet displaying an open digital book.
```

## HSK 3 · Bảng 5

```text
Row 1: stack of folded newspapers | a school class in a classroom with students sitting in rows of desks facing their teacher | children playing tag with paper planes in a park | wide asphalt road with center lane markings stretching straight into the distance.
Row 2: a group of elderly people with grey hair socializing with tea | a winding river flowing between wooded banks | clear blue sky with puffy white clouds | closeup of lush green grass, textured lawn filling frame.
Row 3: strong smiling man casually lifting a huge weight with one finger to show how easy it is, playful cartoon | nervous speaker wiping sweat off forehead at a podium full of microphones | happy mother 5 and daughter 8 laughing and hugging | confused man standing at a crossroads with colorful arrows pointing in many directions, choosing his way.
Row 4: terrified woman with eyes wide peeking through her fingers | girl 8 pouting angrily with arms folded, furrowed brows | office manager in smart suit behind desk giving directions to employee | woman 5 cleaning her home before Lunar New Year, long feather duster dusting window with red lantern.
```

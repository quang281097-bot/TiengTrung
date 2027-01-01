# Tranh Luyện tập tổng hợp HSK 3 và HSK 4

Mỗi bài có ba tranh theo thứ tự từ trái sang phải. Trong từng bảng, đọc các hàng từ trên xuống dưới.

- HSK 3 có 54 tranh điền hội thoại trong `public/lessons/hsk3-art/dialogue*.webp`. Trường `art` trong `src/data/hsk3Comprehensive.ts` chọn bảng và ô, bắt đầu từ 1. Kích thước và đường chia của từng bảng nằm trong `src/data/hsk3Sheets.ts`. Trường `page` giữ số trang cho tiêu đề bài.
- HSK 4 có 60 tranh đặt câu trong `public/lessons/hsk4-practice/{bài}-sentence-{ô}-v2.webp`. Ô thứ i đi với `comprehensive.pictures[i - 1]` trong dữ liệu bài. Chạy `node scripts/check-hsk4.mjs` để kiểm tra tệp sau khi cập nhật.

## Cách tạo tranh

ImageGen tích hợp dùng hai ảnh tham chiếu theo thứ tự [phong cách](../public/lessons/hsk1-lesson1/office-greeting.webp) và [nhân vật](../public/lessons/hsk1-art/cast.webp). Các bảng thực tế có ô gần vuông. Khi tách tranh, đo đường chia của ảnh đã xuất và chừa khoảng 6 pixel phía trong mỗi mép.

Ghép phần hướng dẫn chung với mô tả của từng nhóm bài, trừ hai bảng sáu ô đã ghi đủ hướng dẫn.

```text
Paint ONE SQUARE full-bleed atlas of 12 separate educational illustrations. Very strict tiled grid THREE columns across by FOUR rows down, 12 equal landscape 4:3 pictures. Thin straight white lines at exactly x=33.33%,66.67% and y=25%,50%,75%, no outer margins, no captions, lettering, numbers or watermarks. No crossovers. Use reference one for the luminous warm gouache storybook style, subtle paper texture, beautiful afternoon light, expressive dark eyes, warm blush, fresh greens, teal, gold, peach. Reference two is a character casting board only. Use the corresponding faces and hair when described, never repeat the portrait grid. Modern China. Every cell is its own finished artwork with simple uncluttered background, readable in a small thumbnail. Center key subjects well away from edges. Strict storyboard in reading order from left to right, separated here by pipes.
```

## HSK 3 · Bài 1–4

```text
Row one: two young women one blonde wavy bob lavender top and one brunette coral shirt sitting side by side looking at a photograph of a male classmate | concerned male traveler with backpack asks uniformed female airport employee at lost baggage counter for help, showing baggage ticket | rear view of several travelers standing at airport, among them a visibly shorter young woman with short bob hair wearing a BLACK top, other people in lighter clothing.
Row two: young Chinese man and woman looking together at large open restaurant menu at their table in cozy restaurant | delivery rider in yellow jacket and yellow helmet seen from behind on scooter with big square yellow insulated food delivery box in city | two women thoughtfully deciding what to order at a restaurant with an open menu showing many dishes and a tea set.
Row three: sunny modern residential community with red brick two-story houses each with little flower gardens facing a paved walkway | close view of customer holding a bank card with gold chip in front of open laptop at desk | two happy young adults with moving boxes about to move into new bright empty apartment.
Row four: exhausted young office woman with glasses resting forehead on hand by monitor and paperwork in dim office | blonde young woman in tan coat and her brunette friend walking and chatting each pulling a wheeled suitcase | beautiful seaside hotel room with bed and large windows looking directly out to blue ocean and palm trees.
```

## HSK 3 · Bài 5–8

```text
Row one: two young men talking about one colorful book they hold open together | closeup of several small landscape photo prints scattered on table next to laptop and camera, hand showing one | young couple on sofa relaxing chatting with open laptop on lap.
Row two: traffic jam with many cars bumper to bumper on multilane highway | top view hands checking inside a small shoulder bag with passport and phone, open packed suitcase beside it | two friends waving goodbye to departing female friend with suitcase turning to wave back inside airport terminal.
Row three: two young women comparing sneakers of different colors, one holding white sneaker the other holding yellow sneaker, shoe store | customer choosing a big round green striped watermelon from a fruit stand full of watermelons | two young adults in electronics shop speaking towards large TV to activate it with voice, TV lighting up and a small microphone icon on screen.
Row four: gray-haired grandfather resting under a white blanket in a hospital bed | healthy elderly man in loose white clothing doing tai chi outdoors in sunny green park | close up of one leg in a white plaster cast propped up, two crutches leaning beside the sofa.
```

## HSK 3 · Bài 9–12

```text
Row one: students in basketball uniforms training with a basketball in school gym, hoop visible | young man wearing red shirt learning to play tennis with racket and bright yellow ball on outdoor court | back view of spectators watching soccer match on large TV, green football pitch on screen.
Row two: young male student concentrating on learning Chinese, holding open textbook and writing on square grid paper at desk | standing male teacher in shirt with glasses giving thumbs up to smiling seated male school pupil | two students studying together looking at the same homework notebook, one pointing at exercise.
Row three: two men in business attire at table discussing how to solve a problem with papers, thoughtful faces | two female colleagues talking seriously about a new job during a coffee break | male employee at desk in suit holding telephone to ear by computer.
Row four: palm trees bending dramatically to the side in strong wind under dark sky | view through sliding glass doors to balcony table and two chairs with rain and dark storm clouds over city | lush park with sunlight and masses of blooming red white and pink flowers along path.
```

## HSK 3 · Bài 13–16

```text
Row one: two young friends arriving as guests at friend's home, seen from behind, one knocks on apartment door and the other carries fruit basket gift | two new university classmates one Chinese and one blonde talking together on campus holding books, smiling | overhead of kitchen counter with chopping board, tomatoes, vegetables, ingredients and propped tablet showing cooking video of a wok.
Row two: young woman with black bob hair in orange shirt rehearsing a song holding microphone eyes closed | close up of hand taking one book off a full library shelf | cozy bedroom at night, moonlight through window, child asleep tucked under blanket beside warm dim bedside light.
Row three: female tourist with camera around neck sightseeing beside an ornate Chinese stone railing | small group of friends playing a board game together around table | quiet residential street in China with crosswalk, apartments, trees and local supermarket on corner.
Row four: female veterinarian in white coat examining small cat with stethoscope in clinic | exactly two giant pandas sitting beside each other eating bamboo shoots | grand arched stone entrance gate to a zoo with a central decorative animal relief of an elephant and trees beyond, sunny afternoon.
```

## HSK 3 · Bài 17–18

```text
Paint ONE landscape 2:1 full-bleed atlas of 6 separate educational illustrations. Very strict tiled grid THREE columns across by TWO rows down, 6 equal landscape 4:3 pictures. Thin straight white lines at exactly x=33.33%,66.67% and y=50%, no outer margins, no captions, lettering, numbers or watermarks. No crossovers. Use reference one for the luminous warm gouache storybook style, subtle paper texture, beautiful afternoon light, expressive dark eyes, warm blush, fresh greens, teal, gold, peach. Reference two is a character casting board only. Use the corresponding faces and hair when described, never repeat the portrait grid. Modern China. Every cell is its own finished artwork with simple uncluttered background, readable in a small thumbnail. Center key subjects well away from edges. Strict storyboard in reading order from left to right, separated here by pipes.
Row one: university meeting about studying abroad, view from behind seated students listening to a speaker in a lecture hall with map of world on projection screen | young woman holding a document in one hand and talking on mobile phone at home | back view of lone young woman wearing a bright yellow messenger bag over shoulder walking along campus path.
Row two: two young Chinese women in winter jackets chatting about Lunar New Year plans, red lanterns and festive decorations hanging behind them | packed silver rolling suitcase with handle extended and small dark carry-on bag by a bright window, chair next to it | panoramic view of a small modern city beside calm lake with apartment buildings and trees reflected in water under blue sky.
```

## HSK 4 · Bài 1–4

```text
Row one: Close view of a businesswoman's hands filling out a paper application on a clipboard with a pen | boy reading and pointing to a new paper notice pinned to a cork notice board in school | young office man stressed under pressure holding his head at laptop with tall pile of paperwork.
Row two: middle aged woman landlord wearing glasses shows an apartment kitchen to young man tenant with keys in hand | shop shelves with colorful neat fluffy folded terry towels | close up of an ornate traditional Chinese temple eave with a blue and gold plaque with EXACTLY two gold characters "理想" centered (only text exception).
Row three: young man paying at a shop by showing phone to a female cashier who scans it with handheld reader, products on counter | person holding a phone with lock icon and masked password dots, writing it down in notebook | young woman inserting small photo ID card at a self-service kiosk.
Row four: two young men struggling together to carry a very heavy large moving box with a stack of boxes nearby | contented young woman listening to music on white over-ear headphones in leafy park, eyes closed smile | fashionable young woman in cream coat carrying large paper shopping bags in both hands walking.
```

## HSK 4 · Bài 5–8

```text
Row one: overhead view of a delicious family lunch spread of Chinese dishes, rice bowls, vegetables and fish in daylight | closeup of chopsticks picking up food from a hot Sichuan dish full of bright red chili peppers | close-up of a black clay pot of pale creamy chicken and mushroom soup, steaming.
Row two: people with backpacks standing patiently one behind the other in a queue leading to service counter | blue gloved hand checking wrist temperature with a white handheld infrared thermometer | young man feeling sick in bed wincing hand on forehead.
Row three: close up of interviewer with pen and clipboard of survey checkboxes talking to a person | capable young man in light blue shirt leading a meeting pointing at a laptop, three impressed colleagues | black haired schoolboy in white carefully writing in notebook at desk with pencils.
Row four: aerial city center, modern office towers and apartment buildings beside a city park | beautiful lush landscape, green hills and flower garden with arched footbridge reflected in turquoise lake | high angle view over busy city intersection, cars, zebra crossings, and traffic lights.
```

## HSK 4 · Bài 9–12

```text
Row one: exciting indoor basketball game athletic player dribbling past two defenders | three close female college friends hugging and laughing at a birthday party, center friend wears little golden party crown | disappointed young backpacker from behind watching a plane taking off through the airport window, missed flight.
Row two: closeup of pink spring blossoms on branch against a warm sunny glowing blue sky | food waste, hands tipping a white plate of uneaten spaghetti into a lined trash can | regretful distraught female student in yellow at desk head bowed in hands, open exam paper.
Row three: happy elderly Chinese couple with white hair smiling together in a garden | large white passenger jet flying upwards in clear blue sky seen from below | young couple walking side by side on riverside promenade with benches at golden sunset.
Row four: hometown, peaceful traditional Jiangnan canal village with stone bridge and white houses | frustrated young woman long dark hair covering both ears with hands, eyes squeezed shut | smiling young woman colleague leaning over to discuss a paper with a seated male colleague in office.
```

## HSK 4 · Bài 13–16

```text
Row one: view inside ornate theater from balcony, red curtains and orchestra performing on lit stage | scenic Great Wall of China winding through blue mountain peaks at sunrise | busy holiday crowd of families and tourists walking down a festive Chinese street with red lanterns.
Row two: store shelves full of ceramic dishes, cups, plates for sale | young boy using magnifying glass to carefully study a small insect on plant | friendly young woman helping a little white haired grandmother walk outdoors, smiling at one another.
Row three: close up hand throwing an empty plastic bottle into green recycling bin next to other colorful bins | thoughtful little girl in pink at table with open exercise book looking up thinking about the answer, pencil in hand | ecstatic young Black man in blue shirt seeing good news on smartphone, one fist raised in delight.
Row four: young couple leisurely browsing clothing racks in a modern mall | mother reading an amusing picture book with laughing child on sofa | office supervisor raising his open palm to stop colleague and pointing to a mistake marked with a red X on paper at desk.
```

## HSK 4 · Bài 17–20

```text
Row one: delighted young father and son holding up a gold trophy together, winning | doctor bandaging the injured knee of seated little girl in clinic | excited soccer fans in stadium cheering, raised fists, team scarves.
Row two: small group of four young colleagues around one laptop table working on a project | lively multigenerational extended family posing at long dining table for group photo, children and grandparents | man in suit handling paperwork with a woman across a public service counter.
Row three: view facing audience in red theater seats laughing and applauding, no stage | two empty deckchairs with straw sun hats and parasols on tropical beach facing turquoise sea, vacation | young woman in yellow performing a song into a microphone on lit stage.
Row four: male traveler with glasses wearing a backpack pulling rolling suitcase in airport terminal | close up of three beautiful red Chinese New Year lucky money envelopes fanned out, gold floral decoration on pale cream background | large modern white and green long distance passenger coach bus on road under blue sky.
```

## Sáu tranh HSK 4 đã điều chỉnh theo câu ví dụ

Dùng lần lượt cho bài 1 tranh 2, bài 6 tranh 3, bài 10 tranh 3, bài 17 tranh 1 và 2, bài 18 tranh 3. Sáu ô này thay các ô tương ứng ở trên.

```text
Paint a landscape full-bleed sprite sheet of SIX separate square educational illustrations. Exact grid THREE columns by TWO rows, very thin white lines separating equal tiles at x=33.33%,66.67% and y=50%. No outer margins, no labels, letters, writing, numbers or watermarks. Reference one for luminous warm gouache storybook style, subtle paper texture, beautiful afternoon light, expressive dark eyes, warm blush, fresh greens, teal, gold, peach. Reference two is a character casting board only. Use corresponding faces. Modern China. Center all key subjects for small thumbnails.
Top row left to right:
1. Schoolboy shown in profile pinning up a paper notice onto a school cork notice board, his right hand fixing a red pin at top of sheet, left hand smoothing the sheet.
2. Female patient, young adult with brown hair wearing blue pajamas lying sick in bed with eyes closed, hand to forehead, looks uncomfortable.
3. A MALE student, tousled black hair navy T-shirt, sitting with head in hands at his desk deeply regretting poor exam grade, exam paper with several red crosses and pencil, pile of closed books on desk.
Bottom row left to right:
4. A boys' youth soccer team holding up one golden trophy together, cheering as they win the match, wear matching blue jerseys, football stadium grass behind.
5. A little girl with twin ponytails pink shirt sitting on clinic examination bench pointing to her bandaged FOOT, white gauze snug around the foot and ankle ONLY. Show entire leg and uninjured bare knee. Both legs visible. 
6. A male visitor in blue shirt standing at public service counter filling out a form with pen as seated female business clerk in white shirt behind the counter helps him, office setting.
```

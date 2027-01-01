"""Convert the HSK 1-4 booklets in tmp/pdfs/hsk14 to static papers.
Run from repo root with pdfplumber, pypdfium2 and Pillow. Pass --images
to render illustrations, --new for the separate 3.0 booklets in tmp/pdfs/hsk30.
Input pairs: https://downloads.mandarinmania.com/hsk-{level}/{code}.{pdf,mp3}
3.0: https://hsk-sample-1409982902.cos.ap-beijing.myqcloud.com/HSK3.0.zip
Name 3.0 inputs HSK30-{level}.pdf, HSK30-{level}-keys.pdf, HSK30-{level}-speak.pdf.
"""
from pathlib import Path
import json
import re
import sys

import pdfplumber
import pypdfium2 as pdf

ROOT = Path('tmp/pdfs/hsk14')
OUT = Path('public/hsk/papers')
OUT.mkdir(exist_ok=True, parents=True)
LETTERS = 'ABCDEF'


def clean(s):
    return re.sub(r'\s+', '', s)


def pages_of(path, level, doc):
    pages = [p.get_textpage().get_text_bounded().replace('\r', '') for p in doc]
    # Pinyin sits above the Chinese baseline. Keep the Hanzi selectable.
    if level < 3:
        with pdfplumber.open(path) as book:
            for i in range(5, 10 if level == 1 else len(pages) - 1):
                if '听力材料' in pages[i]:
                    break
                page = book.pages[i].filter(lambda obj: obj['object_type'] == 'char' and obj['size'] > 11)
                pages[i] = page.extract_text(x_tolerance=2, y_tolerance=5)
    return [re.sub(r'(?m)^\s*(?:H\d{5} *- *\d+|- *\d+ *-) *$', '', p).strip() for p in pages]


def pictures(page, path, count, cols, skip):
    # Some drawings are split into contiguous horizontal strips in the PDF.
    boxes = []
    for obj in page.get_objects():
        if obj.type != 3:
            continue
        x, y, r, t = obj.get_bounds()
        for b in boxes:
            if abs(b[0]-x) < 1 and abs(b[2]-r) < 1 and (abs(b[1]-t) < 1 or abs(b[3]-y) < 1):
                b[1], b[3] = min(y, b[1]), max(t, b[3])
                break
        else:
            boxes.append([x, y, r, t])
    assert len(boxes) == count+skip, (path, page.get_size(), count, boxes)
    boxes.sort(key=lambda b: -b[1]-b[3])
    ordered = boxes[:skip]
    for i in range(skip, len(boxes), cols):
        ordered.extend(sorted(boxes[i:i+cols], key=lambda b: b[0]))
    image = page.render(scale=3).to_pil()
    for i, (x, y, r, t) in enumerate(ordered[skip:]):
        crop = image.crop((round(3*x), round(image.height-3*t), round(3*r), round(image.height-3*y)))
        crop.save(f'{path}-{i}.webp', quality=88)


def extract_images(doc, level, code):
    groups = {
        1: [(1, 1, 5, 1, 2), (2, 6, 9, 3, 3), (3, 9, 6, 3, 0), (4, 11, 6, 2, 0),
            (6, 21, 5, 1, 2), (7, 26, 6, 2, 0)],
        2: [(1, 1, 5, 1, 2), (2, 6, 5, 1, 0), (3, 11, 6, 2, 0), (4, 16, 5, 2, 0),
            (8 if len(doc) == 15 else 7, 36, 6, 2, 0)],
        3: [(1, 1, 6, 2, 0), (2, 6, 5, 2, 0)],
        4: [(15, 96, 5, 2, 1)]
    }
    folder = OUT / code
    folder.mkdir(exist_ok=True)
    for page, first, count, cols, skip in groups[level]:
        pictures(doc[page], folder / str(first), count, cols, skip)


def numbered(s):
    parts = re.split(r'(?m)^[ \t]*(\d{1,3})(?:[-–～]\d+)?． *', s)
    return {int(k): v.strip() for k, v in zip(parts[1::2], parts[2::2])}


def choices(text, count):
    chunks = re.split(r'(?<![a-zA-Z])([A-F])(?![a-zA-Z])', text)
    assert ''.join(chunks[1::2]) == LETTERS[:count], text
    options = [clean(x) for x in chunks[2::2]]
    assert all(options), text
    return clean(chunks[0]), options


def transcripts(pages, total):
    s = '\n'.join(pages)
    if not s:
        return {}
    shared = {}
    def passage(m):
        for n in range(int(m[1]), int(m[2])+1):
            shared[n] = clean(m[3])
        return ''
    s = re.sub(r'第 *(\d+) *到 *(\d+) *题是根据下面一段话[：:]\s*(.*?)\s*(?=\n\d+．)', passage, s, flags=re.S)
    items = numbered(s)
    assert sorted(items) == list(range(1, total+1)), sorted(items)
    results = {}
    for n, raw in items.items():
        main = re.split(r'第[一二三四]部分|听力考试现在结束|现在开始第', clean(raw))[0]
        results[n] = shared.get(n, '') + main
        assert main and '例如' not in main and '现在开始' not in main, (n, raw)
    if total == 45:
        assert len(shared) == 10, shared
    return results


def answers(pages, total, objective):
    result = {int(k): [v] for k, v in re.findall(r'(\d+)．\s*([A-F√×]+)', pages[0])}
    assert sorted(result) == list(range(1, objective+1)), result
    if total > objective:
        for n, value in numbered(pages[-1]).items():
            value = clean(value).split('第二部分')[0]
            result[n] = re.split(r'[/／]', value)
    assert sorted(result) == list(range(1, total+1)), result
    return result


def parse(code, pages):
    modern = code.startswith('HSK30-')
    level = int(code[-1] if modern else code[1])
    if code == 'H10902':
        # Page 7 prints 28 twice. The second line matches answer 29.
        pages[7] = re.sub(r'28．(?= *对不起)', '29．', pages[7])
    listening, objective, total, end = [(20,40,40,10), (35,60,60,13), (40,70,80,14), (45,85,100,16)][level-1]
    if modern:
        pages = [re.sub(r'HSK（[一二三四]级）样卷\s*-\s*\d+', '', p) for p in pages]
        total = [40, 60, 70, 70][level-1]
        keys = keys30(code, level)
        scripts = {}
    else:
        if level == 2 and len(pages) == 15:
            pages.pop(7)
        last = -1 if level <= 2 else -2
        keys = answers(pages[last:], total, objective)
        scripts = transcripts(pages[end:last], listening)
        assert bool(scripts) == (code[2:4] != '13')
    paper = {}

    def put(n, kind, prompt='', options=None, image=None):
        assert n not in paper
        q = dict(number=n, kind=kind, answers=keys[n])
        if prompt:
            q['prompt'] = prompt
        if options:
            q['options'] = options
        if image:
            q['image'] = image
        if n in scripts:
            q['transcript'] = scripts[n]
        paper[n] = q

    def photo_choices(start, count):
        for n in range(start, start+5):
            put(n, 'pictures', options=list(LETTERS[:count]), image=f'{start}-')

    def bank(i, start, count, kind):
        head = re.split(r'例如|'+str(start)+'．', pages[i])[0]
        options = choices(head, count)[1] if kind != 'pictures' else list(LETTERS[:count])
        for n, raw in numbered(pages[i]).items():
            put(n, kind, clean(raw).removesuffix('（）'), options, f'{start}-' if kind == 'pictures' else None)

    def multiple(first, stop, count):
        for page in pages[first:stop]:
            for n, raw in numbered(page).items():
                prompt, options = choices(raw, count)
                assert not prompt, prompt
                put(n, 'choice', options=options)

    def judge(first, stop):
        for n, raw in numbered('\n'.join(pages[first:stop])).items():
            put(n, 'judge', clean(raw).removesuffix('（）').lstrip('★'))

    def match_pairs(page, start):
        rows = pages[page].split('例如：')[-1]
        pairs = re.split(r'(?m)^\s*\d+．', rows)
        options = [clean(re.split(r'\b'+label+r'\b', text)[-1]) for label, text in zip(LETTERS, pairs)]
        assert len(options)==6 and all(options), rows
        for i, text in enumerate(pairs[1:]):
            put(start+i, 'match', clean(re.split(r'\b'+LETTERS[i+1]+r'\b',text)[0]), options)

    def reading(first, stop, count):
        for n, raw in numbered('\n'.join(pages[first:stop])).items():
            passage, *questions = raw.split('★')
            assert questions, raw
            for i, question in enumerate(questions):
                prompt, options = choices(question, count)
                put(n+i, 'choice', clean(passage)+'★'+prompt, options)

    if modern:
        if level <= 2:
            for n in range(1, 6):
                start = 1 if n < 4 else 4
                put(n, 'pictures', options=list('ABC'), image=f'{start}-')
                paper[n]['offset'] = (n-start)*3
            photo_choices(11, 6 if level == 1 else 5)
            multiple(6, 7, 3)
            bank(9, 21 if level == 1 else 26, 6, 'pictures')
        if level == 1:
            multiple(4, 5, 3)
            match_pairs(10, 26)
            bank(11, 31, 6, 'fill')
            reading(12, 13, 3)
        if level == 2:
            photo_choices(6, 6)
            bank(10, 31, 6, 'fill')
            bank(11, 36, 6, 'match')
            bank(12, 41, 5, 'match')
            reading(13, 15, 3)
            for n in range(51, 56):
                put(n, 'component', options=list('寸子日文十氵'), image=f'51-{n-51}')
            for n, raw in numbered(pages[18]).items():
                hint = ['de','kě','hǎo','xué','xǐ'][n-56]
                put(n, 'character', clean(raw).replace('（）', f'（{hint}）'))
        if level == 3:
            photo_choices(1,6)
            photo_choices(6,5)
            multiple(4, 6, 3)
            bank(7, 31, 6, 'match')
            bank(8, 36, 5, 'match')
            bank(9, 41, 6, 'fill')
            bank(10, 46, 6, 'fill')
            reading(11, 13, 3)
            for n, raw in numbered(pages[15]).items():
                put(n, 'character', clean(raw))
            for n, word in enumerate(['羽毛球','饱','爬','结婚','地图'], 66):
                put(n, 'sentence', word, image=f'66-{n-66}')
        if level == 4:
            for i in range(2,5):
                pages[i] = re.sub(r'(\d+．\s*A)', r'\n\1', pages[i])
            multiple(2,5,4)
            bank(6, 33, 6, 'fill')
            bank(7, 38, 6, 'fill')
            reading(8, 11, 4)
            for start, raw in numbered(pages[11]).items():
                size = 3 if start == 58 else 4
                passage, options = choices(raw, size)
                for n in range(start, start+size):
                    put(n, 'cloze', passage.replace(f'（{n}）', '（）'), options)
            for n, word in enumerate(['结账','幅','文件','活泼','正式'],65):
                put(n, 'sentence', word, image=f'65-{n-65}')
            put(70, 'essay', clean(numbered(pages[14])[70]))
        assert sorted(paper) == list(range(1,total+1)), sorted(set(keys)-set(paper))
        return [paper[n] for n in sorted(paper)]

    if level == 1:
        for n in range(1, 6):
            put(n, 'judge', image=f'1-{n-1}')
        for n in range(6, 11):
            first = 6 if n <= 8 else 9
            put(n, 'pictures', options=list('ABC'), image=f'{first}-', prompt='')
            paper[n]['offset'] = (n-first)*3
        photo_choices(11, 6)
        multiple(5, 6, 3)
        for n, raw in numbered(pages[6]).items():
            put(n, 'judge', clean(raw), image=f'21-{n-21}')
        bank(7, 26, 6, 'pictures')
        match_pairs(8, 31)
        bank(9, 36, 6, 'fill')
    if level == 2:
        for n in range(1, 11):
            start = 1 if n <= 5 else 6
            put(n, 'judge', image=f'{start}-{n-start}')
        photo_choices(11, 6)
        photo_choices(16, 5)
        multiple(5, 7, 3)
        bank(7, 36, 6, 'pictures')
        bank(8, 41, 6, 'fill')
        judge(9, 11)
        bank(11, 51, 6, 'match')
        bank(12, 56, 5, 'match')
    if level == 3:
        photo_choices(1, 6)
        photo_choices(6, 5)
        judge(3, 4)
        multiple(4, 6, 3)
        bank(6, 41, 6, 'match')
        bank(7, 46, 5, 'match')
        bank(8, 51, 6, 'fill')
        bank(9, 56, 6, 'fill')
        for n, raw in numbered(pages[13]).items():
            put(n, 'character', clean(raw))
    if level == 4:
        judge(1, 2)
        multiple(2, 6, 4)
        bank(6, 46, 6, 'fill')
        bank(7, 51, 6, 'fill')
        for n, raw in numbered('\n'.join(pages[8:10])).items():
            put(n, 'sequence', options=choices(raw, 3)[1])
        for n, word in re.findall(r'(\d+)．\s*([\u4e00-\u9fff]+)', pages[15]):
            put(int(n), 'sentence', word, image=f'96-{int(n)-96}')
    if level >= 3:
        writing = end - 2
        reading(10, writing, level)
        for n, raw in numbered(pages[writing]).items():
            put(n, 'order', options=raw.split())
    assert sorted(paper) == list(range(1,total+1)), sorted(set(keys)-set(paper))
    return [paper[n] for n in sorted(paper)]


NEW = ROOT.parent / 'hsk30'


def keys30(code, level):
    doc = pdf.PdfDocument(NEW / (code + '-keys.pdf'))
    text = '\n'.join(p.get_textpage().get_text_bounded() for p in doc)
    result = {int(n): [v] for n, v in re.findall(r'(\d+)．\s*([A-F])', text)}
    if level == 2:
        # The key numbers the 10 writing items 54–63. Align by order with the
        # five incomplete words and the five Pinyin prompts on pages 12–13.
        writing = re.findall(r'\d+．\s*([A-F的可好学洗])', text.split('三、')[-1])
        assert ''.join(writing) == 'BDCAF的可好学洗'
        result.update({51+i: [v] for i, v in enumerate(writing)})
    if level in (3,4):
        result.update({int(n): [v] for n,v in re.findall(r'(\d+)．\s*([\u4e00-\u9fff，。？]+)', text)})
    if level == 4:
        result[70] = []  # open writing prompt
    return result


def images30(doc, code, level):
    groups = {
        1: [(2,1,9,3,3),(3,4,6,3,0),(5,11,6,2,0),(9,21,6,2,0)],
        2: [(2,1,9,3,3),(3,4,6,3,0),(4,6,6,2,0),(5,11,5,2,0),(9,26,6,2,0)],
        3: [(2,1,6,2,0),(3,6,5,2,0),(16,66,5,2,1)],
        4: [(14,65,5,2,0)],
    }
    folder = OUT / code
    folder.mkdir(exist_ok=True)
    for i, first, count, cols, skip in groups[level]:
        pictures(doc[i], folder / str(first), count, cols, skip)
    if level == 2:
        page = doc[17].render(scale=5).to_pil()
        for i, y in enumerate([525,463,400,338,275]):
            page.crop((122*5, page.height-(y+2)*5,185*5,page.height-(y-46)*5)).save(folder / f'51-{i}.webp', lossless=True)
    if level >= 3:
        spoken = pdf.PdfDocument(NEW / (code + '-speak.pdf'))
        if level == 3:
            pictures(spoken[1], folder / 'oral', 5, 2, 0)
        else:
            p = spoken[1]
            img = p.render(scale=3).to_pil()
            img.crop((78*3, 244*3, 510*3, 521*3)).save(folder / 'oral-0.webp', quality=90)


def convert(path):
    code = path.stem
    modern = code.startswith('HSK30-')
    level = int(code[-1] if modern else code[1])
    doc = pdf.PdfDocument(path)
    if '--images' in sys.argv:
        if modern:
            images30(doc, code, level)
        else:
            extract_images(doc, level, code)
        return
    cache = path.with_suffix('.pages')
    if not cache.exists():
        pages = pages_of(path, level if not modern else 4, doc)
        if modern and level < 3:
            with pdfplumber.open(path) as book:
                for i in range(2, len(pages)):
                    page = book.pages[i].filter(lambda o: o['object_type']=='char' and o['size']>11)
                    pages[i] = page.extract_text(x_tolerance=2, y_tolerance=5)
        cache.write_text(json.dumps(pages, ensure_ascii=False), encoding='utf8')
    paper = parse(code, json.loads(cache.read_text(encoding='utf8')))
    if modern:
        notes = json.loads(Path('scripts/hsk30-reading-vi.json').read_text(encoding='utf8'))[str(level)]
        start = [20, 25, 30, 32][level-1]
        assert len(notes) == start
        for i, note in enumerate(notes, start):
            paper[i]['explanationVi'] = note
    (OUT / f'{code}.json').write_text(json.dumps(dict(code=code, questions=paper), ensure_ascii=False, indent=2)+'\n', encoding='utf8')


if __name__ == '__main__':
    failures = []
    paths = NEW.glob('HSK30-[1-4].pdf') if '--new' in sys.argv else ROOT.glob('H[1-4]????.pdf')
    for path in sorted(paths):
        try:
            convert(path)
        except Exception as exc:
            import traceback
            print(path.stem, traceback.extract_tb(exc.__traceback__)[-1].lineno, str(exc)[:150])
            failures.append(path.stem)
    if failures:
        sys.exit(f'Failed: {failures}')

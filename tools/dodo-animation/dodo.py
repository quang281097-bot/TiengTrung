"""Dựng chuyển động pixel của cú Dodo từ dodo-goc.png (59 × 84, một pixel là một ô).

python tools/dodo-animation/dodo.py  ->  public/game/anim/dodo.webp và dodo-winter.webp
Mỗi hàng là một động tác, 12 khung. Thứ tự hàng phải khớp `rows` trong Dodo.tsx.
"""
import math, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageOps

here = Path(__file__).resolve().parent
PAD = 20
CELL, AT, ZOOM, N = (100, 104), (20, 18), 2, 12
INK, SKIN, SHADE = (66, 24, 18), (254, 226, 188), (226, 172, 116)
BLUSH, GOLD, AMBER, RED = (247, 178, 146), (250, 194, 74), (226, 122, 40), (176, 34, 30)


winter = False


def clean(im):
    """Bỏ pixel sáng lạc ngoài viền."""
    a = np.array(im)
    for _ in range(2):
        solid = np.pad(a[..., 3] > 0, 1)
        near = solid[:-2, 1:-1].astype(int) + solid[2:, 1:-1] + solid[1:-1, :-2] + solid[1:-1, 2:]
        light = a[..., :3].astype(int).sum(2) > 330
        a[(a[..., 3] > 0) & (near < 2)] = 0
        a[(a[..., 3] > 0) & (near < 4) & light, :3] = INK
    return Image.fromarray(a)


base = clean(Image.open(here / 'dodo-goc.png').convert('RGBA'))
W, H = base.size


def cut(*polygons):
    m = Image.new('L', base.size)
    for p in polygons:
        ImageDraw.Draw(m).polygon(p, fill=255)
    out = Image.new('RGBA', base.size)
    out.paste(base, (0, 0), m)
    out.putalpha(Image.fromarray(np.minimum(np.array(m), np.array(base)[..., 3])))
    return out


def minus(im, *layers):
    a = np.array(im)
    for l in layers:
        a[np.array(l)[..., 3] > 0] = 0
    return Image.fromarray(a)


wing_l = cut([(0, 56), (6, 54), (9, 53), (14, 57), (14, 60), (11, 66), (9, 70), (0, 70)])
wing_r = cut([(58, 56), (53, 53), (50, 55), (46, 58), (46, 60), (49, 65), (50, 70), (58, 70)])
bell = cut([(30, 51), (34, 51), (34, 59), (30, 59)])
foot_l, foot_r = cut([(12, 76), (28, 76), (28, 83), (12, 83)]), cut([(31, 76), (47, 76), (47, 83), (31, 83)])
head = cut([(0, 0), (58, 0), (58, 40), (36, 40), (34, 42), (29, 42), (26, 40), (0, 40)])
body = minus(base, wing_l, wing_r, foot_l, foot_r, head)
b = ImageDraw.Draw(body)
b.rectangle((12, 37, 46, 41), fill=INK)          # cổ, lộ ra khi đầu nhấc lên
b.rectangle((27, 38, 35, 43), fill=SHADE)
b.rectangle((30, 51, 34, 59), fill=INK)          # nền sau chuông
b.rectangle((31, 53, 33, 60), fill=SHADE)


def turn(im, angle, pivot):
    """Xoay ở cỡ 8× rồi lấy mẫu lại nên viền vẫn sắc, không có pixel mờ."""
    if not angle:
        return im
    k = 8
    big = im.resize((im.width * k, im.height * k), 0)
    big = big.rotate(angle, Image.NEAREST, center=(pivot[0] * k, pivot[1] * k))
    return Image.fromarray(np.array(big)[k // 2::k, k // 2::k])


def pad(im):
    """Chừa lề hai bên để đầu cánh không bị cắt khi xoay."""
    out = Image.new('RGBA', (W + 2 * PAD, H))
    out.paste(im, (PAD, 0))
    return out


def open_wing(aim, spread=1.0):
    """Cánh trái xòe bốn lông dài. aim là góc giơ so với phương ngang, trả về ảnh có lề PAD."""
    k = 8
    im = Image.new('RGBA', ((W + 2 * PAD) * k, H * k))
    d = ImageDraw.Draw(im)
    root = np.array([11 + PAD, 52])
    def feather(angle, size, width, color, spot=None, start=3):
        a = math.radians(angle)
        along, across = np.array([-math.cos(a), -math.sin(a)]), np.array([math.sin(a), -math.cos(a)])
        def shape(grow, near, far):
            pts = []
            for i in range(25):
                t = i / 24
                half = width * (math.sin(math.pi * min(1, t * .62 + .06) ** .9) if t < .8 else math.sqrt(max(0, 1 - ((t - .8) / .2) ** 2)) * .97)
                pts.append((near + (far - near) * t, half * .5 + grow))
            line = [root + along * l + across * w for l, w in pts] + [root + along * l - across * w for l, w in pts[::-1]]
            return [tuple(q * k) for q in line]
        d.polygon(shape(1, start - 1, size + 1), fill=INK)
        d.polygon(shape(0, start, size), fill=color)
        if spot:
            c = root + along * size * .74
            d.ellipse((*((c - 1.3) * k), *((c + 1.3) * k)), fill=spot)
    dark, mid, warm = (142, 70, 32), (178, 92, 42), (206, 114, 54)
    for i, (off, size, c) in enumerate(((-34, 22, dark), (-12, 26, mid), (11, 28, warm), (33, 27, mid))):
        feather(aim + off * spread, size, 8.6, c, SKIN)
    for off in (-26, -2, 22):
        feather(aim + off * spread, 14, 7, SHADE if off == -26 else SKIN, start=1)
    return Image.fromarray(np.array(im)[k // 2::k, k // 2::k])


def face(eyes='open', beak='open', look=0, curl=0):
    im = head.copy()
    d = ImageDraw.Draw(im)
    p = lambda pts, c: d.point(pts, fill=c)
    if look or eyes != 'open':
        balls = [(im.crop((x0, 22, x1, 34)), x0) for x0, x1 in ((16, 28), (36, 47))]
        for _, x0 in balls:
            d.rectangle((x0, 22, x0 + (11 if x0 == 16 else 10), 33), fill=SKIN)
        if eyes in ('open', 'down'):
            for ball, x0 in balls:
                im.paste(ball, (x0 + look, 22 + (eyes == 'down')))
        for x0 in (18, 37):
            if eyes == 'shut':
                p([(x0, 28), (x0 + 8, 28), (x0 + 1, 29), (x0 + 7, 29)], INK)
                d.line((x0 + 2, 30, x0 + 6, 30), fill=INK)
                d.line((x0 + 1, 29, x0 + 2, 30), fill=INK)
            if eyes == 'smile':
                for y in (0, 1):
                    d.line((x0 + 2, 26 + y, x0 + 6, 26 + y), fill=INK)
                    p([(x0 + 1, 27 + y), (x0 + 7, 27 + y), (x0, 28 + y), (x0 + 8, 28 + y)], INK)
    for x0 in (15, 41):                            # má hồng
        d.rectangle((x0 + 1, 34, x0 + 5, 36), fill=BLUSH)
        d.line((x0, 35, x0 + 6, 35), fill=BLUSH)
        p([(x0 + 2, 35), (x0 + 4, 34)], (236, 138, 112))
    if beak != 'open':
        d.rectangle((28, 33, 34, 39), fill=SKIN)
        if beak == 'mid':
            d.rectangle((29, 33, 33, 34), fill=RED)
            d.line((30, 35, 32, 35), fill=AMBER)
        else:
            d.line((29, 33, 33, 33), fill=AMBER)
            d.line((30, 34, 32, 34), fill=(150, 66, 26))
    if winter:                                     # kẹp tóc bông tuyết
        for c, grow in ((INK, 1), ((197, 246, 255), 0)):
            for dx, dy in ((0, 0), (1, 0), (2, 0), (3, 0), (0, 1), (0, 2), (0, 3), (1, 1), (2, 2)):
                for sx in (-1, 1):
                    for sy in (-1, 1):
                        x, y = 49 + sx * dx, 20 + sy * dy
                        d.rectangle((x - grow, y - grow, x + grow, y + grow), fill=c)
    if curl:                                       # chỏm lông trắng đung đưa
        a = np.array(im)
        a[0:7, 21:35] = np.roll(a[0:7, 21:35], curl, axis=1)
        im = Image.fromarray(a)
    return im


def squash(im, n):
    """n > 0 ép thân xuống n hàng, n < 0 kéo dài. Bàn chân đứng yên."""
    a = np.array(im)
    ys = np.arange(H)
    if n > 0:
        ys = np.concatenate([np.full(n, -1), np.delete(ys, [62, 68, 72][:n])])
    elif n < 0:
        ys = np.sort(np.concatenate([ys, [64, 70][:-n]]))[-n:]
    out = a[ys]
    out[ys < 0] = 0
    return Image.fromarray(out)


def open_book(flip):
    """Sách đỏ mở trước bụng; flip 0–3 là trang giấy đang lật."""
    im = Image.new('RGBA', base.size)
    d = ImageDraw.Draw(im)
    paper, edge = (255, 246, 222), (214, 180, 134)
    d.rectangle((15, 57, 43, 59), fill=INK)
    d.rectangle((16, 58, 42, 60), fill=paper)
    if flip:
        x = (0, 38, 29, 18)[flip]
        d.polygon([(28, 59), (30, 59), (x + 2, 51 + (flip != 2)), (x - 1, 52 + (flip != 2))], fill=paper, outline=edge)
    d.rectangle((14, 60, 44, 74), fill=INK)
    d.rectangle((15, 61, 43, 73), fill=RED)
    d.rectangle((17, 63, 41, 71), outline=GOLD)
    d.rectangle((28, 60, 30, 74), fill=(116, 16, 22))
    for cx in (23, 35):                            # nút thắt vàng
        d.point([(cx, 65), (cx - 1, 66), (cx + 1, 66), (cx - 2, 67), (cx + 2, 67), (cx - 1, 68), (cx + 1, 68), (cx, 69), (cx, 67)], fill=GOLD)
    return im


def pose(eyes='open', beak='open', look=0, curl=0, tilt=0, nod=0, side=0, wl=0, wr=0,
         ring=0, low=0, lift=0, lean=0, fl=0, fr=0, book=None, spread=1.0, extra=None):
    cell = Image.new('RGBA', CELL)
    def put(im, dx=0, dy=0):
        cell.alpha_composite(im, (AT[0] + dx, AT[1] + dy - lift))
    put(foot_l, 0, -fl); put(foot_r, 0, -fr)
    up_l, up_r = wl > 40, wr > 40
    left = open_wing(wl - 90, spread) if up_l else turn(pad(wing_l), -wl, (12 + PAD, 56))
    right = ImageOps.mirror(open_wing(wr - 90, spread)) if up_r else turn(pad(wing_r), wr, (47 + PAD, 56))
    # Cánh giơ cao đi ra từ sau áo choàng; cánh buông nằm trước thân.
    if up_l: put(left, lean - PAD, low)
    if up_r: put(right, lean - PAD, low)
    put(squash(body, low), lean)
    put(bell, lean + ring, low)
    if book is not None: put(open_book(book), lean, low)
    if not up_l: put(left, lean - PAD, low)
    if not up_r: put(right, lean - PAD, low)
    put(turn(face(eyes, beak, look, curl), tilt, (30, 40)), lean + side, low + nod)
    if extra: extra(ImageDraw.Draw(cell))
    return cell


def star(d, x, y, r, c=GOLD):
    d.line((x - r, y, x + r, y), fill=c); d.line((x, y - r, x, y + r), fill=c)
    if r > 1: d.rectangle((x - 1, y - 1, x + 1, y + 1), fill=c)
    d.point((x, y), fill=(255, 250, 220))


def glyph(d, x, y, art, c):
    """Chữ pixel có viền tối để đọc được trên mọi nền."""
    pts = [(x + i, y + j) for j, row in enumerate(art) for i, v in enumerate(row) if v == '#']
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1): d.point([(a + dx, e + dy) for a, e in pts], fill=INK)
    d.point(pts, fill=c)


ASK = ['.###.', '##.##', '...##', '..##.', '..##.', '.....', '..##.']
ZED = ['####', '..#.', '.#..', '####']
wave = lambda f, k=1, at=0: math.sin(2 * math.pi * (k * f / N + at))
r = round


def idle(f):
    breath = [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0][f]
    return pose(low=breath, wl=r(2 - 2 * wave(f)), wr=r(2 - 2 * wave(f)), ring=[0, 0, 0, 0, 1, 1, 0, 0, -1, -1, 0, 0][f],
                eyes='shut' if f == 9 else 'open', beak='shut', curl=[0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0][f])


def hello(f):
    up = [25, 70, 126, 146, 122, 146, 122, 146, 122, 138, 80, 25][f]
    return pose(wl=up, spread=.45 if f in (1, 10) else 1, tilt=[0, 2, 5, 5, 6, 5, 6, 5, 6, 4, 2, 0][f], low=int(f in (0, 11)), wr=6 if 1 < f < 10 else 2,
                eyes='smile' if 3 < f < 9 else 'open', beak='open' if 1 < f < 10 else 'mid', ring=[0, 1, 1, 0, -1, 0, 1, 0, -1, 0, 1, 0][f], curl=f % 4 // 2)


def happy(f):
    lift = [0, 0, 3, 6, 8, 8, 7, 5, 2, 0, 0, 0][f]   # cao hơn 8 là chạm nhãn tên trên bản đồ
    low = [1, 3, -1, -1, 0, 0, 0, 0, -1, 3, 2, 1][f]
    w = [8, 0, 84, 138, 100, 142, 100, 136, 88, 25, 12, 10][f]
    def fx(d):
        if 3 <= f <= 9:
            t = f - 3
            star(d, 9 - t // 3, 26 - t, [1, 2, 3, 3, 2, 1, 1][t])
            star(d, 90 + t // 3, 20 - t, [1, 1, 2, 3, 3, 2, 1][t])
            star(d, 86, 84 - t, [1, 2, 2, 1, 1, 1, 1][t], (255, 236, 160))
    return pose(lift=lift, low=low, wl=w, wr=w, eyes='smile', beak='open', spread=.6 if f in (2, 8) else 1,
                ring=[0, 0, 0, 1, 1, 0, -1, -1, 0, 1, 0, 0][f], curl=[0, 0, -1, -1, 0, 0, 1, 1, 1, 0, 0, 0][f], extra=fx)


def think(f):
    tilt = [0, -4, -8, -9, -9, -9, -9, -9, -8, -4, 0, 0][f]
    def fx(d):
        if 2 <= f <= 9: glyph(d, 82, [0, 0, 16, 12, 11, 12, 11, 12, 11, 12][f], ASK, GOLD)
    return pose(tilt=tilt, look=[0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0][f], eyes='shut' if f == 6 else 'open',
                beak='shut' if f < 3 or f > 8 else 'mid', wr=[2, 10, 18, 22, 22, 18, 22, 22, 18, 10, 4, 2][f], wl=2, low=int(3 <= f <= 7), extra=fx)


def talk(f):
    return pose(beak=['open', 'mid', 'open', 'shut', 'mid', 'open', 'mid', 'shut', 'open', 'mid', 'shut', 'shut'][f],
                nod=[0, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 0][f], wr=[5, 25, 38, 32, 38, 30, 20, 8, 5, 5, 5, 5][f], wl=[5, 5, 5, 5, 8, 18, 30, 34, 28, 34, 20, 8][f],
                tilt=[0, 2, 3, 3, 3, 0, -3, -3, -3, -2, 0, 0][f], eyes='shut' if f == 11 else 'open', ring=r(wave(f)))


def read(f):
    return pose(book={7: 1, 8: 2, 9: 3}.get(f, 0), eyes='shut' if f == 5 else 'down', beak='mid' if f > 8 else 'shut', look=[-1, -1, -1, 0, 0, 0, 1, 1, 0, -1, -1, -1][f],
                nod=1 + int(3 <= f <= 8), wl=-26, wr=-26 + [0, 0, 0, 0, 0, 0, 8, 16, 12, 6, 0, 0][f], tilt=[2, 2, 2, 0, 0, 0, -2, -2, 0, 2, 2, 2][f])


def walk(f):
    s = wave(f)
    return pose(lean=r(1.6 * s), side=r(.8 * s), tilt=-3 * s, fl=max(0, r(4 * s)), fr=max(0, r(-4 * s)), low=int(abs(s) < .3),
                wl=10 + 9 * s, wr=10 - 9 * s, ring=-r(1.4 * s), beak='mid' if f % 12 < 6 else 'shut', eyes='shut' if f == 9 else 'open', curl=-r(s))


def sleep(f):
    breath = r(1 - math.cos(2 * math.pi * f / N))
    def fx(d):
        for i in range(2):
            t = (f + i * 6) % N
            if t < 10: glyph(d, 78 + t // 2 + i, 24 - t * 2, ZED, (214, 238, 255))
    return pose(eyes='shut', beak='shut', low=1 + breath // 2, nod=1 + breath // 2, tilt=4, wl=-6, wr=-6, extra=fx)


moves = [idle, hello, happy, think, talk, read, walk, sleep]


def main():
    global winter
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else here.parents[1] / 'public/game/anim'
    out.mkdir(parents=True, exist_ok=True)
    for winter, name in ((False, 'dodo.webp'), (True, 'dodo-winter.webp')):
        sheet = Image.new('RGBA', (CELL[0] * N, CELL[1] * len(moves)))
        for j, move in enumerate(moves):
            for f in range(N):
                sheet.paste(move(f), (f * CELL[0], j * CELL[1]))
        sheet = sheet.resize((sheet.width * ZOOM, sheet.height * ZOOM), 0)
        sheet.save(out / name, lossless=True, method=6)
        print(name, sheet.size, (out / name).stat().st_size // 1024, 'KB')


if __name__ == '__main__':
    main()

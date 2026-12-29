"""Tách ảnh gốc thành các lớp thân, chân, tay để Blender gắn xương."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

here = Path(__file__).resolve().parent
game = here.parents[1] / 'public/game'
out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
rig = json.loads((here / 'rig.json').read_text(encoding='utf8'))
def ink(a):
    # Hidden pixels bleed into smoothed edges, so give them the outline colour.
    a = a.copy()
    a[a[..., 3] < 60, :3] = (45, 24, 22)
    return a
save = lambda a, name: Image.fromarray(a.astype('uint8')).save(out / f'{name}.png')
Y, X = np.mgrid[0:160, 0:160]

# Residents: body, far leg and near leg share the layout of the source atlas.
src = ink(np.array(Image.open(game / 'dodo-residents.webp').convert('RGBA')))
layers = {k: src.copy() for k in ('body', 'legA', 'legB')}
for a in layers.values():
    a[..., 3] = 0
for key, p in rig['people'].items():
    r, c = divmod(int(key), 8)
    tile = np.s_[r * 160:r * 160 + 160, c * 160:c * 160 + 160]
    alpha = src[tile][..., 3]
    if 'split' not in p:
        layers['body'][tile][..., 3] = alpha
        continue
    hem = p['hem']
    top, bottom = p['split']
    line = top + (bottom - top) * np.clip((Y - hem) / (150 - hem), 0, 1)
    zone = (X >= p.get('from', 0)) & (X <= p.get('to', 160))
    # Legs continue a little behind the clothes, so a stride never opens a gap.
    behind = Y >= hem - 5
    cut = min(hem + 2, 152)
    layers['body'][tile][..., 3] = np.where(zone & (Y >= cut), 0, alpha)
    # Repeat the first clean row upwards instead of copying an apron or basket.
    row = min(hem + 4, 146)
    pants = src[tile][row].copy()
    alpha = alpha.copy()
    for k in ('legA', 'legB'):
        layers[k][tile][hem - 5:row, :, :3] = pants[:, :3]
    alpha[hem - 5:row] = pants[:, 3]
    for k, half in (('legA', X <= line + 1), ('legB', X >= line - 1)):
        solid = Image.fromarray(((zone & behind & half & (alpha > 60)) * 255).astype('uint8'))
        # Opening removes slivers that belong to the other shoe.
        solid = solid.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(7))
        layers[k][tile][..., 3] = np.where(zone & behind & half & (np.array(solid) > 0), alpha, 0)
for k, a in layers.items():
    save(a, 'people-' + k)

# Heroine: back, side, front. These offsets are the frames that the game showed.
S = 362
street = np.array(Image.open(game / 'nhat-tuyet-street.webp').convert('RGBA'))
hero = np.concatenate([street[y:y + S, 384:384 + S] for y in (0, 347, 713)], 1)
# Rows of the source sheet overlap slightly. Keep each pose inside its own cell.
hero[:14, 0:S, 3] = 0
hero = ink(hero)
def poly(view, points):
    m = Image.new('1', (S * 3, S))
    ImageDraw.Draw(m).polygon([(x + S * view, y) for x, y in points], fill=1)
    return np.array(m)
empty = hero.copy()
empty[..., 3] = 0
names = ('body', 'legA', 'legB', 'armA', 'armB', 'blink')
L = {k: empty.copy() for k in names}
r_, g_, b_ = (hero[..., i].astype(int) for i in range(3))
skin = (r_ > 185) & (g_ > 115) & (b_ > 75) & (hero[..., 3] > 128)
skin[:206] = False
skin[242:] = False
# Below the cuff an arm is only the hand and its outline.
hands = np.array(Image.fromarray((skin * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5))) > 0
def take(layer, mask, source=hero):
    L[layer][mask] = source[mask]
gy, gx = np.mgrid[0:S, 0:S * 3]
for v, hem, mid in ((0, 219, 181), (2, 217, 183)):
    cell = (gx >= v * S) & (gx < (v + 1) * S)
    x = gx - v * S
    if v == 0:
        a = poly(v, [(118, 163), (155, 163), (150, 205), (150, 240), (118, 240)])
        b = poly(v, [(208, 163), (211, 205), (213, 240), (246, 240), (246, 163)])
    else:
        a = poly(v, [(118, 164), (156, 164), (151, 200), (150, 234), (118, 234)])
        b = poly(v, [(209, 164), (215, 200), (216, 234), (246, 234), (246, 164)])
    a &= hands | (gy < 211)
    b &= hands | (gy < 211)
    take('armA', a); take('armB', b)
    legs = cell & ~a & ~b
    take('body', legs & (gy < hem))
    # Knitwear under the inner sleeve closes the gap when an arm swings out.
    near = (a & (x > 143) | b & (x < 220)) & (gy > 158) & (gy < 209)
    take('body', near)
    tall = hero.copy()
    tall[hem - 14:246] = hero[246]
    low = cell & (gy >= hem - 14)
    take('legA', low & (x <= mid + 1), tall)
    take('legB', low & (x >= mid - 1), tall)

# Side view: the far limbs are darker copies of the near ones.
v = S
side = hero[:, v:v + S]
clean = side.copy()
arm = poly(1, [(163, 148), (183, 148), (188, 175), (189, 213), (188, 240), (158, 240), (156, 213), (160, 175)])[:, v:v + S]
sy, sx = np.mgrid[0:S, 0:S]
arm &= hands[:, v:v + S] | (sy < 213)
hand = arm & (sy >= 205)
for y in range(205, 242):
    from_y = y - 22 if y < 217 else y + 26
    row = hand[y]
    clean[y, row] = side[from_y, row]
clean[217:220][arm[217:220]] = (45, 24, 22, 255)
L['armA'][:, v:v + S][arm] = side[arm]
shade = side.copy()
shade[..., :3] = shade[..., :3] * .72
L['armB'][:, v:v + S][arm] = shade[arm]
body = (sy < 220) & ~((sx > 206) & (sy > 176))
L['body'][:, v:v + S][body] = clean[body]
leg = poly(1, [(140, 206), (190, 206), (190, 304), (191, 309), (197, 314), (202, 319), (203, 325), (200, 334), (140, 334)])[:, v:v + S]
legs = clean.copy()
# Above the hem only trousers may show, never a second cardigan edge.
legs[206:246] = clean[246]
# Close the front of the near leg and shoe with the drawing's own outline.
rim = Image.new('1', (S, S))
ImageDraw.Draw(rim).line([(189, 206), (189, 304), (190, 309), (196, 314), (201, 319), (202, 325), (200, 330)], fill=1, width=3)
legs[np.array(rim)] = (45, 24, 22, 255)
L['legA'][:, v:v + S][leg] = legs[leg]
legs[..., :3] = legs[..., :3] * .72
L['legB'][:, v:v + S][leg] = legs[leg]

# Closed eyelids for one frame of the idle loop.
lid = Image.new('RGBA', (S * 3 * 4, S * 4))
d = ImageDraw.Draw(lid)
def eye(x, y, w, h, skin):
    box = [int(4 * n) for n in (x - w, y - h, x + w, y + h)]
    d.ellipse(box, fill=skin + (255,))
    d.arc([box[0] + 4, box[1] - 8, box[2] - 4, box[3] - 24], 20, 160, fill=(52, 28, 24, 255), width=11)
tone = lambda x, y: tuple(int(n) for n in np.median(hero[y - 2:y + 3, x - 2:x + 3, :3].reshape(-1, 3), 0))
front = tone(2 * S + 184, 88)
eye(2 * S + 166.5, 85, 12, 13, front)
eye(2 * S + 202.5, 85, 12, 13, front)
eye(S + 207.5, 93, 8.5, 12, tone(S + 222, 92))
L['blink'] = np.array(lid.resize((S * 3, S), Image.LANCZOS))
for k, a in L.items():
    save(a, 'hero-' + k)

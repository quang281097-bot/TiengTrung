"""Ghép khung Blender thành ảnh dải cho game."""
import json, sys
from pathlib import Path
from PIL import Image

here = Path(__file__).resolve().parent
work = Path(sys.argv[1])
out = here.parents[1] / 'public/game/anim'
out.mkdir(parents=True, exist_ok=True)
rig = json.loads((here / 'rig.json').read_text(encoding='utf8'))
people = [Image.open(work / f'people-{f:02}.png').convert('RGBA') for f in range(1, 17)]
for key in rig['people']:
    r, c = divmod(int(key), 8)
    sheet = Image.new('RGBA', (1280, 320))
    for f, im in enumerate(people):
        sheet.paste(im.crop((c * 160, r * 160, c * 160 + 160, r * 160 + 160)), (f % 8 * 160, f // 8 * 160))
    sheet.save(out / f'resident-{key}.webp', quality=88, alpha_quality=95, method=6)
hero = Image.new('RGBA', (300 * 12, 300 * 6))
for f in range(24):
    im = Image.open(work / f'hero-{f + 1:02}.png').convert('RGBA')
    for v in range(3):
        hero.paste(im.crop((v * 300, 0, v * 300 + 300, 300)), (f % 12 * 300, (f // 12 * 3 + v) * 300))
hero.save(out / 'tieu-tuyet.webp', quality=90, alpha_quality=95, method=6)
print(sum(p.stat().st_size for p in out.iterdir()) // 1024, 'KB')

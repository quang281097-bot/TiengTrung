# python tools/dodo-map/export.py: nén ảnh do build.cjs dựng thành ảnh nền của game.
from pathlib import Path
from PIL import Image
root = Path(__file__).resolve().parents[2]
image = Image.open(root / 'output/dodo-map-mo-rong/ban-do-mo-rong.png').convert('RGB')
assert image.size == (1512, 1344)
target = root / 'public/game/dodo-city-v3.webp'
image.save(target, quality=93, method=6)
print(target.stat().st_size)

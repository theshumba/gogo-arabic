import json, sys
from PIL import Image, ImageDraw

jobs = json.load(open(sys.argv[1]))
for j in jobs:
    im = Image.open(j['src']).convert('RGB')
    w, h = im.size
    x0, y0, x1, y1 = j['box']
    x0, x1 = sorted((x0 * w, x1 * w)); y0, y1 = sorted((y0 * h, y1 * h))
    px, py = max(24, (x1 - x0) * 0.5), max(24, (y1 - y0) * 0.5)
    cx0, cy0, cx1, cy1 = max(0, int(x0 - px)), max(0, int(y0 - py)), min(w, int(x1 + px)), min(h, int(y1 + py))
    crop = im.crop((cx0, cy0, cx1, cy1))
    scale = max(1, min(8, int(480 / max(crop.size))))
    crop = crop.resize((crop.width * scale, crop.height * scale), Image.NEAREST)
    d = ImageDraw.Draw(crop)
    colour = (220, 60, 50) if j['kind'] == 'problem' else (60, 190, 90)
    box = [(x0 - cx0) * scale, (y0 - cy0) * scale, (x1 - cx0) * scale, (y1 - cy0) * scale]
    d.ellipse(box, outline=colour, width=3)
    crop.save(j['out'])

"""The cast sheet: every G_CAST member, front / side / back, at the native pixel size,
scaled up as a whole. Saved as out/cast.png for the viewer."""
from PIL import Image, ImageDraw, ImageFont
import sprites as S
from lib import OUT, HERE

FONT = ImageFont.truetype(str(HERE / 'assets/PixeloidSans.ttf'), 7)
PARCH = (243, 221, 178, 255)
INK = (44, 24, 21, 255)
MUTED = (111, 81, 64, 255)

CELL_W, CELL_H = 96, 84
COLS = 8


def build():
    keys = list(S.G_CAST)
    rows = (len(keys) + COLS - 1) // COLS
    sheet = Image.new('RGBA', (COLS * CELL_W, rows * CELL_H), PARCH)
    d = ImageDraw.Draw(sheet)
    for i, k in enumerate(keys):
        cx, cy = (i % COLS) * CELL_W, (i // COLS) * CELL_H
        for j, dr in enumerate(('down', 'side', 'up')):
            im = S.cast_sprite(k, dr)
            sheet.alpha_composite(im, (cx + 14 + j * 22, cy + 6))
        name = S.G_CAST[k]['name']
        note = S.G_CAST[k]['note']
        w = d.textbbox((0, 0), name, font=FONT)
        d.text((cx + (CELL_W - (w[2] - w[0])) / 2, cy + 36), name, font=FONT, fill=INK)
        w = d.textbbox((0, 0), note, font=FONT)
        d.text((cx + (CELL_W - (w[2] - w[0])) / 2, cy + 46), note, font=FONT, fill=MUTED)
    scale = 3
    sheet.resize((sheet.width * scale, sheet.height * scale), Image.NEAREST).save(OUT / 'cast.png')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    build()

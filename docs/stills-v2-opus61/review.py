"""Contact sheets of all 44 rendered screens, for the required visual review."""
import json
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path

HERE=Path(__file__).resolve().parent
screens=json.loads((HERE/'manifest.js').read_text().removeprefix('window.STILLS = ').strip().removesuffix(';'))
out=HERE/'review'
out.mkdir(exist_ok=True)
groups={}
for s in screens:groups.setdefault(s['group'],[]).append(s)
for i,(group,items) in enumerate(groups.items()):
    rows=(len(items)+1)//2
    sheet=Image.new('RGB',(1200,rows*410),(243,221,178))
    d=ImageDraw.Draw(sheet)
    for j,s in enumerate(items):
        im=Image.open(HERE/'png'/s['file']).convert('RGB')
        im.thumbnail((596,374),Image.Resampling.NEAREST)
        x,y=j%2*600,j//2*410
        sheet.paste(im,(x+(600-im.width)//2,y))
        d.text((x+8,y+380),str(s['number']).zfill(2)+' · '+s['title'],fill=(44,24,21))
    slug=group.lower().replace(' ','-').replace(chr(39),'')
    sheet.save(out/f'{i+1:02d}-{slug}.png')
print('Contact sheets:',len(groups),'covering',len(screens),'screens')

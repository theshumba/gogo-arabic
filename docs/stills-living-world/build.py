"""Original, native-pixel assets and an additive scene study in the approved look.
Run python3 docs/stills-living-world/build.py. No paid APIs or new packages.
"""
from pathlib import Path
import base64, io, json, math, sys, zipfile
from PIL import Image, ImageDraw, ImageChops

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = HERE/'out'
PNG = HERE/'png'
PACK = OUT/'original-assets'
for p in [OUT,PNG,PACK]: p.mkdir(parents=True,exist_ok=True)
N = 16
INK='#493025'; WOOD='#975c3b'; GOLD='#d5a44d'; LIGHT='#f7d69b'
CLAY='#c27b54'; DARK='#874932'; GREEN='#477947'; LEAF='#86a95d'
PAPER='#f3ddb2'; RED='#a64232'; TEAL='#2f7f86'

def blank(w,h):
    im=Image.new('RGBA',(w,h)); return im,ImageDraw.Draw(im)

def steam(im,x,y,f,shade=(255,235,205)):
    d=ImageDraw.Draw(im)
    for i in range(3):
        age=(f+i*5)%N
        xx=x+round(math.sin(age*.6+i)*2)
        yy=y-age
        if age<13:
            d.line([(xx,yy),(xx+1,yy-1),(xx+1,yy-2)],fill=shade+(180-age*9,))

def oven(f):
    im,d=blank(32,48)
    d.ellipse((2,40,30,46),fill=(91,53,34,90))
    d.rectangle((4,35,27,42),fill=DARK,outline=INK)
    d.rounded_rectangle((3,18,28,40),radius=11,fill=CLAY,outline=INK)
    d.arc((5,20,25,37),180,270,fill=LIGHT,width=2)
    for y,x0,x1 in [(24,8,26),(29,4,27),(35,4,27)]:
        d.line((x0,y,x1,y),fill=DARK)
    for x,y in [(12,22),(20,26),(8,31),(24,31)]:d.line((x,y,x,y+3),fill=DARK)
    d.rounded_rectangle((10,29,23,40),radius=5,fill=INK)
    d.rectangle((11,36,22,39),fill='#d57232')
    for i in range(3):
        x=12+i*4; h=[4,6,3,5][(f//2+i)%4]
        d.polygon([(x,38),(x-1,36),(x+1,38-h),(x+2,37)],fill=GOLD)
        d.point((x+1,37),fill=LIGHT)
    d.rectangle((2,40,30,42),fill=WOOD,outline=INK)
    d.rectangle((21,13,26,24),fill=CLAY,outline=INK)
    d.rectangle((20,12,27,14),fill=DARK,outline=INK)
    steam(im,24,11,f)
    return im

def tea(f):
    im,d=blank(32,32)
    d.ellipse((1,22,30,28),fill=(73,48,37,80))
    d.rectangle((4,21,6,29),fill=INK);d.rectangle((25,21,27,29),fill=INK)
    d.rectangle((2,17,29,23),fill=WOOD,outline=INK)
    d.ellipse((4,15,27,22),fill=GOLD,outline=INK)
    d.ellipse((6,16,25,20),fill=DARK)
    d.ellipse((17,9,26,17),outline=INK,width=2)
    d.polygon([(9,11),(7,10),(4,6),(4,11),(10,17)],fill=GOLD,outline=INK)
    d.polygon([(12,9),(11,13),(10,17),(12,19),(19,19),(21,16),(18,10)],fill=GOLD,outline=INK)
    d.line((13,11,12,16),fill=LIGHT)
    d.rectangle((12,8,18,10),fill=WOOD,outline=INK);d.point((15,7),fill=LIGHT)
    for x in [5,24]:
        d.rectangle((x,18,x+3,21),fill=PAPER,outline=INK)
    steam(im,15,7,f)
    return im

def loom(f):
    im,d=blank(32,40)
    d.ellipse((1,34,31,39),fill=(73,48,37,80))
    for x in [3,27]:
        d.rectangle((x,2,x+2,36),fill=WOOD,outline=INK)
        d.rectangle((x-2,35,x+4,37),fill=DARK,outline=INK)
    d.rectangle((3,3,29,6),fill=GOLD,outline=INK)
    for x in range(7,27,2):d.line((x,7,x,31),fill=PAPER)
    d.rectangle((6,16,26,31),fill=RED,outline=INK)
    d.rectangle((8,18,24,29),outline=GOLD)
    d.polygon([(16,19),(21,23),(16,27),(11,23)],fill=PAPER)
    d.polygon([(16,21),(19,23),(16,25),(13,23)],fill=TEAL)
    for x in range(7,27,2):d.line((x,32,x,34+(x%3)),fill=LIGHT)
    x=8+round((math.sin(f*math.tau/N)+1)*7)
    d.line((6,14,26,14),fill=PAPER)
    d.rectangle((x-3,12,x+3,14),fill=GOLD,outline=INK)
    return im

def banner(f):
    im,d=blank(32,32)
    d.rectangle((2,0,4,30),fill=WOOD,outline=INK)
    d.line((4,3,26,3),fill=INK,width=2)
    for y in range(5,25):
        dx=round(math.sin(f*math.tau/N+y*.22)*(y-4)/18)
        end=25-abs(15-y)//6
        d.line((8+dx,y,end+dx,y),fill=INK)
        d.line((9+dx,y,end-1+dx,y),fill=GREEN if y%6 else LEAF)
        d.point((11+dx,y),fill=GOLD)
        if abs(y-14)<5:
            w=4-abs(y-14);d.line((17-w+dx,y,17+w+dx,y),fill=GOLD)
    return im

def lantern(f):
    im,d=blank(16,32)
    d.line([(1,1),(8,1),(10,3),(10,6)],fill=INK)
    d.ellipse((7,5,12,10),outline=INK)
    d.polygon([(5,10),(13,10),(14,13),(13,23),(10,26),(6,23),(4,13)],fill=INK)
    d.rectangle((6,13,12,22),fill=GOLD)
    d.rectangle((8,14,10,21),fill=LIGHT if f%4 else '#efb55b')
    d.line((9,12,9,23),fill=WOOD)
    d.line((5,12,13,12),fill=WOOD);d.line((6,23,12,23),fill=WOOD)
    d.point((10,27),fill=GOLD)
    return im

def reeds(f):
    im,d=blank(16,24)
    d.ellipse((2,20,14,23),fill=(73,48,37,55))
    for i,(x,y) in enumerate([(4,7),(7,2),(10,5),(12,10)]):
        dx=round(math.sin(f*math.tau/N+i)*1.5)
        d.line([(8,21),(x+dx,y)],fill=GREEN,width=1)
        d.line([(8,21),(x+dx+2,y+4)],fill=LEAF)
        d.line((x+dx,y,x+dx,y+4),fill=WOOD,width=2)
        d.point((x+dx,y),fill=GOLD)
    return im

def fish(f):
    im,d=blank(16,16)
    y=7+round(math.sin(f*math.tau/N))
    d.polygon([(3,y),(1,y-3),(1,y+3)],fill=TEAL)
    d.polygon([(3,y),(6,y-3),(10,y-2),(13,y),(10,y+2),(6,y+3)],fill='#227a89')
    d.line((6,y-2,10,y-1),fill='#66c6bd')
    d.point((7,y+2),fill='#155f70')
    return im

def dust(f):
    im,d=blank(16,16)
    for i in range(5):
        age=(f+i*2)%N
        if age>10:continue
        x=8+round(math.cos(i*1.6)*age*.5);y=12-round(age*.6)
        col=(243,207,146,160-age*12)
        d.rectangle((x,y,x+1,y+1),fill=col)
    return im

def ripples(f):
    im,d=blank(32,16)
    for i,(x,y) in enumerate([(3,4),(17,9),(7,13)]):
        dx=round(math.sin(f*math.tau/N+i)*2)
        d.line((x+dx,y,x+dx+5,y),fill=(145,239,225,155))
        d.point((x+dx+6,y-1),fill=(200,250,229,160))
    return im

def laundry(f):
    im,d=blank(48,32)
    d.rectangle((1,7,3,29),fill=WOOD,outline=INK)
    d.rectangle((44,7,46,29),fill=WOOD,outline=INK)
    d.line([(2,8),(24,10),(45,8)],fill=INK)
    for i,(x,col) in enumerate([(7,PAPER),(20,TEAL),(33,RED)]):
        for y in range(11,24):
            dx=round(math.sin(f*math.tau/N+i+y*.15)*(y-10)/12)
            d.line((x+dx,y,x+8+dx,y),fill=INK)
            d.line((x+1+dx,y,x+7+dx,y),fill=col)
            if y==21:d.line((x+2+dx,y,x+6+dx,y),fill=GOLD)
        d.rectangle((x+1,9,x+2,11),fill=WOOD)
        d.rectangle((x+6,9,x+7,11),fill=WOOD)
    return im

ASSETS=[('bread-oven','Bread oven',oven,'A warm bakery corner: brickwork, fire and chimney smoke.'),
 ('tea-table','Tea table',tea,'A copper pot and cups, with drifting steam.'),
 ('weaving-loom','Weaving loom',loom,'A patterned rug and a moving shuttle.'),
 ('market-banner','Market banner',banner,'Fabric moves while its wooden support stays still.'),
 ('hanging-lantern','Hanging lantern',lantern,'A small flicker, ready for doorways and evening scenes.'),
 ('reeds','Waterside reeds',reeds,'Stems bend gently; their roots stay planted.'),
 ('fish','Fish beneath the surface',fish,'A simple faceless silhouette with fin movement.'),
 ('footstep-dust','Footstep dust',dust,'A short puff to play when somebody crosses sand.'),
 ('water-ripples','Water ripples',ripples,'Transparent moving highlights over the existing pond colour.'),
 ('laundry-line','Laundry line',laundry,'Small signs that somebody actually lives here.')]

def encode(im):
    b=io.BytesIO();im.save(b,format='PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()

def export(name,frames,folder):
    w,h=frames[0].size
    assert len({im.tobytes() for im in frames})>1, name+' is static'
    sheet=Image.new('RGBA',(w*N,h))
    for i,im in enumerate(frames):sheet.alpha_composite(im,(i*w,0))
    sheet.save(folder/(name+'.png'))
    frames[0].save(folder/(name+'.webp'),save_all=True,append_images=frames[1:],duration=120,loop=0,lossless=True)
    # GIF previews have a solid sand background. PNG sheets retain full alpha.
    previews=[]
    for im in frames:
        bg=Image.new('RGBA',im.size,'#e4a066');bg.alpha_composite(im)
        previews.append(bg.convert('RGB').resize((w*4,h*4),Image.Resampling.NEAREST))
    previews[0].save(folder/(name+'.gif'),save_all=True,append_images=previews[1:],duration=120,loop=0,disposal=2)
    meta={'frameWidth':w,'frameHeight':h,'frames':N,'frameRate':1000/120,'durationMs':120,'repeat':-1,'sheet':name+'.png','origin':'Original programmatically authored pixel art, 2026-10-01'}
    (folder/(name+'.json')).write_text(json.dumps(meta,indent=2)+'\n')
    return dict(id=name,frames=encode(sheet),still=encode(frames[0]),w=w,h=h,count=N)

def build():
    cards=[];original={}
    for name,title,fn,description in ASSETS:
        frames=[fn(f) for f in range(N)];original[name]=frames
        card=export(name,frames,PACK);card.update(title=title,description=description,source='Made here');cards.append(card)

    # Already-owned animations are previews only, never included in the original pack.
    for name,title,rel,fw,fh in [
     ('owned-fountain','Fountain already in your library','base/outdoor-decoration/outdoor-decor-animations/other-animations/fountain-anim.png',32,48),
     ('owned-smoke','Smoke already in your library','base/buildings/house-decor/chimney-smoke-anim.png',32,32)]:
        sheet=Image.open(ROOT/'public/assets/kenmi'/rel).convert('RGBA')
        cards.append(dict(id=name,title=title,description='Kenmi art already on disk. This is not newly drawn.',source='Already owned',frames=encode(sheet),still=encode(sheet.crop((0,0,fw,fh))),w=fw,h=fh,count=sheet.width//fw))

    base=Image.open(ROOT/'docs/stills/out/06-village-palm-g.png').convert('RGBA').resize((320,192),Image.Resampling.NEAREST)
    PLACEMENTS=[('bread-oven',43,132),('tea-table',96,136),
     ('market-banner',254,72),('hanging-lantern',28,72),('reeds',179,155),
     ('reeds',250,171),('laundry-line',37,31)]
    base_water=(0,209,224)
    mask=Image.new('L',base.size)
    mask.putdata([255 if p[:3]==base_water else 0 for p in base.getdata()])
    scene_frames=[]
    for f in range(N):
        scene=base.copy();water=Image.new('RGBA',base.size)
        for x,y in [(186,168),(222,180),(219,161)]:water.alpha_composite(original['water-ripples'][f],(x,y))
        water.alpha_composite(original['fish'][f],(204+round(math.sin(f*math.tau/N)*5),174))
        water.putalpha(ImageChops.multiply(water.getchannel('A'),mask));scene.alpha_composite(water)
        for name,x,y in sorted(PLACEMENTS,key=lambda v:v[2]+original[v[0]][0].height):
            scene.alpha_composite(original[name][f],(x,y))
        scene_frames.append(scene)
    scene_card=export('village',scene_frames,OUT)
    scene_frames[0].resize((1280,768),Image.Resampling.NEAREST).save(PNG/'01-living-village.png')
    base.resize((1280,768),Image.Resampling.NEAREST).save(PNG/'00-existing-village.png')
    things=[dict(name=name,kind='new detail',x=x/16,y=y/16,w=original[name][0].width/16,h=original[name][0].height/16) for name,x,y in PLACEMENTS]
    things+= [dict(name='Pond ripples and faceless fish',kind='water animation',x=11,y=9.5,w=6,h=2.5),
     dict(name='Existing home',kind='building',x=1.5,y=1.875,w=4.5,h=5),
     dict(name='Existing tall house',kind='building',x=12.875,y=0,w=5.5,h=7.5),
     dict(name='Existing bread stall',kind='prop',x=5.5,y=4.375,w=3,h=3),
     dict(name='Existing well',kind='prop',x=10.75,y=4.75,w=2,h=3),
     dict(name='Amal',kind='person',x=2,y=7,w=1,h=1.5),
     dict(name='Fatima',kind='person',x=8,y=7,w=1,h=1.5),
     dict(name='Hassan',kind='person',x=13,y=8,w=1,h=1.5),
     dict(name='Tariq',kind='person',x=9,y=2,w=1,h=1.5)]
    (HERE/'things.json').write_text(json.dumps({'screens':{'01-living-village.png':dict(label='Existing look with original animated details',squarePx=16,zoom=4,camera=[0,0],things=things)}},indent=2)+'\n')
    audio=[]
    for title,name in [('Open a door','doorOpen_1.ogg'),('Turn a page','bookFlip1.ogg'),('Handle coins','handleCoins.ogg')]:
        p=ROOT/'asset-library/audio/sfx/kenney/rpg-audio/Audio'/name
        if p.exists():audio.append(dict(title=title,src='data:audio/ogg;base64,'+base64.b64encode(p.read_bytes()).decode()))
    payload=dict(cards=cards,scene=scene_card,before=encode(base),audio=audio)
    (OUT/'preview-data.json').write_text(json.dumps(payload))
    with zipfile.ZipFile(OUT/'gogo-original-pixel-assets.zip','w',zipfile.ZIP_DEFLATED) as z:
        for p in sorted(PACK.iterdir()):z.write(p,p.name)
        z.writestr('README.txt','Go-Go Arabic original pixel animation samples, 1 October 2026.\nTen original programmatically authored designs. No third-party imagery in this archive.\nEach PNG is a horizontal sheet with 16 frames. Read its JSON for native dimensions and timing.\nPNG sheets retain transparency. GIF previews have a sand background. WebP previews retain alpha.\nPreview art, not yet integrated with game collision, depth ordering or interactions.\nThe village background, Kenmi previews and downloaded CC0 samples are excluded.\n')
    payload['zip']='data:application/zip;base64,'+base64.b64encode((OUT/'gogo-original-pixel-assets.zip').read_bytes()).decode()
    template=(HERE/'viewer.html').read_text()
    html=template.replace('{{DATA}}',json.dumps(payload))
    html=html.replace('{{RESEARCH}}',(HERE/'research.html').read_text())
    (HERE/'index.html').write_text(html)
    (Path.home()/'Desktop/Go-Go Arabic - A Fuller World.html').write_text(html)
    print('Built 10 original animations, 2 existing-library previews, village comparison and Desktop viewer.')


if __name__ == '__main__':
    build()

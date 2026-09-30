"""Build all 44 design screens inside this folder. Run with python3 -B build.py."""
import json
import shutil
from pathlib import Path
from PIL import Image,ImageDraw
import world,interiors
from lib import HERE,ROOT,OUT,SAND,INK,SAND_DARK,SAND_LIGHT
import sprites

SIZES=[('phone',22,12,2),('laptop',30,19,3),('monitor',40,22,4)]
AR=['قَرْيَةُ النَّخِيلِ','بَسَاتِينُ النَّخِيلِ','الْعَيْنُ','السُّوقُ','حَيُّ الْعُلَمَاءِ','طَرِيقُ الْقَافِلَةِ']
WORDS=[('سَجَّادَةٌ','saj-jaada · rug'),('تَمْرٌ','tamr · dates'),('مَاءٌ','maa · water'),
       ('خُبْزٌ','khubz · bread'),('كِتَابٌ','ki-taab · book'),('جَمَلٌ','ja-mal · camel')]
SCREENS=[]


def save(im,slug,title,desc,group,kind='scene',scale=1,**extra):
    number=len(SCREENS)+1
    filename=f'{number:02d}-{slug}.png'
    if scale!=1:im=im.resize((im.width*scale,im.height*scale),Image.Resampling.NEAREST)
    im.save(OUT/filename)
    SCREENS.append(dict(number=number,file=filename,title=title,description=desc,group=group,
                        kind=kind,width=im.width,height=im.height,zoom=scale,**extra))


def crop(sc,centre,tw,th):
    w,h=tw*16,th*16
    cx,cy=centre[0]*16+8,centre[1]*16+8
    x=max(0,min(sc.w-w,cx-w//2));y=max(0,min(sc.h-h,cy-h//2))
    assert x>=0 and y>=0 and x+w<=sc.w and y+h<=sc.h
    im=sc.img.crop((x,y,x+w,y+h))
    for bx,by,ex,ey in sc.balloon_boxes:
        if bx>=x+w or ex<=x or by>=y+h or ey<=y:continue
        if x<=bx and ex<=x+w and y<=by and ey<=y+h:continue
        # A reaction only appears when its entire balloon fits in the camera.
        box=(max(x,bx),max(y,by),min(x+w,ex),min(y+h,ey))
        im.paste(sc.no_balloons.crop(box),(box[0]-x,box[1]-y))
    return im,dict(x=x,y=y,w=w,h=h,centre=centre)


def overview():
    # A symbolic town map, as in the preferred Opus overview, not resized game art.
    im=Image.new('RGBA',(480,304),(236,196,138,255));d=ImageDraw.Draw(im)
    for y in range(0,304,8):
        for x in range((y//8%2)*6,480,16):d.line((x,y,x+4,y),fill=(222,178,118))
    border=(120,80,58);road=(250,222,176);green=(70,130,78);water=(26,166,181)
    # A coherent road network with a branch to spring and a final northern gate.
    for a,b in [((90,242),(80,152)),((80,152),(164,56)),((90,242),(247,196)),
                ((80,152),(247,196)),((164,56),(247,196)),((247,196),(277,88)),
                ((247,196),(390,155)),((277,88),(390,155)),((390,155),(410,24))]:
        d.line([a,b],fill=INK,width=9);d.line([a,b],fill=road,width=5)
    # Spring drains westwards through the orchard.
    d.line([(170,90),(130,105),(83,126)],fill=border,width=8)
    d.line([(170,90),(130,105),(83,126)],fill=water,width=5)
    d.rounded_rectangle((118,42,196,88),radius=13,fill=water,outline=border,width=2)
    d.rectangle((133,20,185,40),fill=(176,112,74),outline=INK)
    for x in (145,164):d.rectangle((x,26,x+5,54),fill=(150,220,230))
    def palm(x,y):
        d.line((x,y,x,y-6),fill=border,width=1)
        d.polygon([(x-5,y-7),(x-2,y-11),(x+2,y-11),(x+6,y-7),(x+2,y-6),(x,y-8),(x-2,y-6)],fill=green)
    def house(x,y,c):
        d.rectangle((x,y,x+12,y+10),fill=(230,196,150),outline=INK)
        d.rectangle((x-1,y-3,x+13,y),fill=c,outline=INK)
        d.rectangle((x+5,y+6,x+7,y+10),fill=border)
    for x in range(24,114,12):
        for y in range(124,180,14):palm(x,y)
    for y in (139,164):d.line((20,y,119,y),fill=water,width=2)
    for x,y in [(50,221),(76,213),(104,224),(50,250),(112,251),(77,259)]:house(x,y,(47,127,134))
    d.rectangle((84,231,95,239),fill=road,outline=INK)
    d.ellipse((86,232,93,237),fill=water,outline=INK)
    for x,y in [(212,181),(236,177),(267,179),(213,209),(271,208)]:house(x,y,(196,106,74))
    d.ellipse((244,186,258,200),fill=water,outline=INK)
    for x in (220,270):d.rectangle((x,199,x+10,204),fill=(166,66,50),outline=INK)
    d.rectangle((261,69,285,88),fill=(245,240,227),outline=INK)
    d.ellipse((264,58,282,76),fill=(245,240,227),outline=INK)
    d.rectangle((291,58,296,87),fill=(245,240,227),outline=INK)
    house(243,86,(106,61,46));house(302,81,(106,61,46))
    d.ellipse((273,93,283,101),fill=water,outline=INK)
    for x,y in [(345,145),(357,167),(402,176)]:
        d.polygon([(x,y+10),(x+8,y),(x+16,y+10)],fill=road,outline=INK)
    d.rectangle((366,175,397,191),outline=border,width=2)
    for x in (373,384):d.rectangle((x,179,x+7,183),fill=border)
    house(415,115,(176,112,74));house(430,120,(176,112,74))
    for x in (402,414):d.rectangle((x,16,x+3,31),fill=(176,112,74),outline=INK)
    for x,y in [(18,230),(129,235),(213,144),(201,74),(321,91),(323,223),(446,196)]:palm(x,y)
    labels=[dict(n=1,x=90,y=279,title='Palm Village',size='72 × 48'),
            dict(n=2,x=66,y=192,title='Palm Groves',size='80 × 52'),
            dict(n=3,x=155,y=106,title='The Spring',size='72 × 52'),
            dict(n=4,x=245,y=231,title='The Souk',size='72 × 48'),
            dict(n=5,x=278,y=115,title="Scholars' Quarter",size='72 × 48'),
            dict(n=6,x=397,y=216,title='Caravan Road',size='88 × 52')]
    save(im,'oasis-world-map','The whole Oasis',
         'Six large districts joined by roads and water. Start at Palm Village, explore the Groves and Spring, then the Souk and Scholars’ Quarter, and leave by the Caravan Road.',
         'The world',kind='overview',scale=3,labels=labels)


def cast():
    keys=list(sprites.G_CAST)
    sheet=Image.new('RGBA',(7*68,4*52),SAND)
    cards=[]
    (OUT/'cast').mkdir(exist_ok=True)
    for i,key in enumerate(keys):
        portrait=Image.new('RGBA',(52,28))
        for j,direction in enumerate(('down','side','up')):
            portrait.alpha_composite(sprites.cast_sprite(key,direction),(j*18,2))
        portrait.resize((208,112),Image.Resampling.NEAREST).save(OUT/'cast'/f'{key}.png')
        x,y=(i%7)*68+8,(i//7)*52+8
        sheet.alpha_composite(portrait,(x,y))
        cards.append(dict(key=key,name=sprites.G_CAST[key]['name'],note=sprites.G_CAST[key]['note']))
    save(sheet,'oasis-cast','The Oasis cast',
         '28 different people, shown from the front, side and back. Hand-authored 16 × 24 pixel grids, shorter children, five skin tones and no faces.',
         'The cast',kind='cast',scale=3,cards=cards)


def main():
    OUT.mkdir(exist_ok=True)
    (HERE/'png').mkdir(exist_ok=True)
    (HERE/'assets').mkdir(exist_ok=True)
    shutil.copyfile(ROOT/'public/assets/fonts/PixeloidSans.ttf',HERE/'assets/PixeloidSans.ttf')
    shutil.copyfile(ROOT/'asset-library/fonts/notonaskharabic/NotoNaskhArabic[wght].ttf',HERE/'assets/NotoNaskhArabic.ttf')
    shutil.copyfile(ROOT/'asset-library/fonts/notonaskharabic/OFL.txt',HERE/'assets/NotoNaskhArabic-OFL.txt')
    overview()
    districts=[]
    for i,builder in enumerate(world.BUILDERS):
        sc,moments=builder();sc.flush()
        sc.img.save(OUT/f'native-{sc.key}.png')
        group=sc.title
        save(sc.img,f'{sc.key}-full-map',sc.title+' · full map',sc.idea,group,
             kind='map',tiles=sc.size,ar=AR[i],district=i+1)
        for device,tw,th,zoom in SIZES:
            im,camera=crop(sc,sc.focus,tw,th)
            save(im,f'{sc.key}-{device}',sc.title+' · '+device,
                 f'The same spot, {tw} × {th} squares at {zoom}×. A bigger screen reveals more of the surrounding district.',
                 group,scale=zoom,device=device,tiles=[tw,th],camera=camera,
                 native=f'native-{sc.key}.png',ar=AR[i],district=i+1)
        for j,(x,y,title,desc) in enumerate(moments):
            im,camera=crop(sc,(x,y),30,19)
            dialogue=dict(ar=WORDS[i][0],en=WORDS[i][1],word=True) if j==0 else None
            save(im,f'{sc.key}-moment-{j+1}',title,desc,group,scale=3,tiles=[30,19],
                 camera=camera,native=f'native-{sc.key}.png',dialogue=dialogue)
        inside,title,desc,dialogue=interiors.BUILDERS[i]();inside.flush()
        save(inside.img,f'{sc.key}-interior',title,desc,group,scale=3,tiles=[30,19],dialogue=dialogue)
        districts.append(dict(key=sc.key,title=sc.title,size=sc.size,focus=sc.focus,
                              people=sc.people,idea=sc.idea))
        print(sc.title,sc.size,len(sc.people),'people')
    cast()
    assert len(SCREENS)==44
    (HERE/'manifest.js').write_text('window.STILLS = '+json.dumps(SCREENS,ensure_ascii=False,indent=2)+';\n')
    (HERE/'composition.json').write_text(json.dumps(districts,ensure_ascii=False,indent=2)+'\n')
    print('44 screens built inside',HERE)


if __name__=='__main__':main()

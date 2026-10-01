#!/usr/bin/env python3
"""Cache publisher screenshots and their provenance. No game extraction or paid requests."""
import argparse, hashlib, io, json, re, time, urllib.parse, urllib.request
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw

HERE=Path(__file__).resolve().parent
CACHE=HERE/'cache'; MEDIA=HERE/'media'
for p in (CACHE,MEDIA): p.mkdir(exist_ok=True)
# Selection intent is ours. The API supplies verified names, publishers and image URLs.
SEEDS='''Romestead|1805320|Settlements|working towns, paths, buildings
Eastward|977880|Story worlds|interiors, street detail, lighting
Fields of Mistria|2142790|Farming and village life|village, farms, interiors
Kynseed|758870|Farming and village life|shops, forests, paths
Stardew Valley|413150|Farming and village life|farms, village, seasons
Core Keeper|1621690|Exploration and building|caves, water, lighting
Necesse|1169040|Settlements|settlements, work, nature
Sea of Stars|1244090|Adventure worlds|water, cliffs, lighting
Chained Echoes|1229240|Adventure worlds|towns, forests, depth
CrossCode|368340|Adventure worlds|paths, height, readability
Littlewood|894940|Settlements|compact villages, buildings, farms
Sun Haven|1432860|Farming and village life|farms, town, interiors
Roots of Pacha|1245560|Farming and village life|community spaces, animals, nature
Travellers Rest|1139980|Shops and work|taverns, furniture, production
Potion Permit|1337760|Shops and work|village, clinic, forest
Chef RPG|1796790|Shops and work|kitchens, shops, streets
Graveyard Keeper|599140|Shops and work|workplaces, forest, buildings
Moonstone Island|1658150|Exploration and building|islands, houses, water
Garden Story|1062140|Adventure worlds|villages, paths, colour
Ocean's Heart|1393750|Adventure worlds|harbours, interiors, caves
Blossom Tales: The Sleeping King|446810|Adventure worlds|village, forest, paths
Blossom Tales II: The Minotaur Prince|1747830|Adventure worlds|settlements, caves, water
Airoheart|1493940|Adventure worlds|forests, stonework, interiors
Secrets of Grindea|269770|Adventure worlds|town, forest, interiors
Ara Fell: Enhanced Edition|440540|Adventure worlds|village, water, forest
Rise of the Third Power|698700|Adventure worlds|streets, interiors, harbours
Rakuen|559210|Story worlds|interiors, nature, focal points
To the Moon|206440|Story worlds|rooms, furniture, paths
Finding Paradise|337340|Story worlds|rooms, streets, colour
OneShot|420530|Story worlds|lighting, interiors, atmosphere
Cattails: Wildwood Story|1882500|Nature and animals|animals, woodland, seasons
Cattails|634160|Nature and animals|woodland, water, animals
Little Witch in the Woods|1594940|Shops and work|forest, workshop, village
World End Diner|1647190|Shops and work|outdoor dining, work, furniture
Verdant Village|1236900|Farming and village life|farms, buildings, nature
Pixelshire|1846720|Farming and village life|farms, terrain, village
Alchemic Cutie|913720|Nature and animals|nature, water, animals
Forager|751780|Exploration and building|islands, work, readable shapes
Miniland Adventure|1934040|Exploration and building|building, nature, farms
Tinkertown|1276660|Exploration and building|settlements, interiors, forests
APICO|1390190|Nature and animals|gardens, work, water
Sparklite|943140|Adventure worlds|nature, paths, props
Moonlighter|606150|Shops and work|shops, town, object placement
Children of Morta|330020|Adventure worlds|interiors, lighting, natural edges
Hyper Light Drifter|257850|Adventure worlds|colour, ruins, focal points
Unsighted|1062110|Adventure worlds|paths, depth, interiors
Octopath Traveler II|1971650|Adventure worlds|towns, lighting, depth
Coromon|1218210|Creature adventures|towns, routes, interiors
Cassette Beasts|1321440|Creature adventures|towns, nature, colour
Monster Crown|830370|Creature adventures|villages, routes, water
Witchbrook|1846700|Farming and village life|village, interiors, gardens
Eastward: Octopia|2305370|Farming and village life|farms, kitchens, village
Bloomtown: A Different Story|2445990|Story worlds|streets, interiors, gardens
Drova - Forsaken Kin|1585180|Adventure worlds|forest, villages, stonework
Elin|2135150|Settlements|rooms, workshops, furniture
Ikenfell|854940|Adventure worlds|interiors, paths, colour
Prodigal|1393820|Adventure worlds|village, interiors, nature
Bandle Tale|1759380|Shops and work|workplaces, village, layered scenery
CHRONO TRIGGER|613830|Adventure worlds|towns, interiors, forests
FINAL FANTASY VI|1173820|Adventure worlds|towns, interiors, depth
FINAL FANTASY V|1173810|Adventure worlds|towns, forests, coast
FINAL FANTASY IV|1173800|Adventure worlds|towns, interiors, caves
'''

def get(url):
    req=urllib.request.Request(url,headers={'User-Agent':'GogoVisualReferenceResearch/1.0'})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req,timeout=35) as r: return r.read()
        except Exception:
            if attempt==2: raise
            time.sleep(2+attempt*3)

def seeds():
    return [dict(zip(('requested_name','app_id','family','study'),line.split('|'))) for line in SEEDS.strip().splitlines() if 'EXCLUDE' not in line]

def metadata():
    games=[]
    for s in seeds():
        aid=s['app_id'];f=CACHE/(aid+'.json');url=f'https://store.steampowered.com/api/appdetails?appids={aid}&l=english'
        try:
            if not f.exists(): f.write_bytes(get(url));time.sleep(.4)
            record=json.loads(f.read_text()).get(aid,{})
            if not record.get('success'): print('UNAVAILABLE',s['requested_name'],flush=True);continue
            d=record['data']
            normal=lambda text: re.sub(r'[^a-z0-9]','',text.lower())
            if normal(s['requested_name']) not in normal(d['name']):
                print('NAME MISMATCH, SKIPPED',s['requested_name'],d['name'],flush=True);continue
            g={**s,'name':d['name'],'source_page':f'https://store.steampowered.com/app/{aid}/','metadata_url':url,'developers':d.get('developers',[]),'publishers':d.get('publishers',[]),'release_date':d.get('release_date'), 'screenshots':d.get('screenshots',[])}
            games.append(g);print(g['name'],len(g['screenshots']),flush=True)
        except Exception as e: print('ERROR',s['requested_name'],str(e),flush=True)
    (HERE/'sources.json').write_text(json.dumps(games,indent=2)+'\n')
    print('TOTAL',len(games),sum(len(g['screenshots']) for g in games),flush=True)

def collect():
    games=json.loads((HERE/'sources.json').read_text());rows=[];seen=set()
    for g in games:
        # Cap prevents a single prolific store gallery from dominating this collection.
        for j,shot in enumerate(g['screenshots'][:20]):
            ref=f"{g['app_id']}-{shot['id']:03d}";dest=MEDIA/(ref+'.jpg')
            try:
                data=dest.read_bytes() if dest.exists() else get(shot['path_full'])
                im=Image.open(io.BytesIO(data));im.load()
                if min(im.size)<300: continue
                sha=hashlib.sha256(data).hexdigest()
                if sha in seen: continue
                seen.add(sha)
                if not dest.exists(): dest.write_bytes(data)
                # Decoded pixel hash catches duplicate images with different compression metadata.
                pixel_hash=hashlib.sha256(im.convert('RGB').tobytes()).hexdigest()
                small=im.convert('L').resize((9,8));px=list(small.getdata());bits=''.join('1' if px[y*9+x]>px[y*9+x+1] else '0' for y in range(8) for x in range(8))
                thumb=MEDIA/(ref+'-thumb.jpg')
                if not thumb.exists():
                    im.thumbnail((520,340));im.convert('RGB').save(thumb,quality=85)
                rows.append({'id':ref,'game':g['name'],'app_id':g['app_id'],'family':g['family'],'study':g['study'],'file':f'media/{ref}.jpg','thumbnail':f'media/{ref}-thumb.jpg','source_page':g['source_page'],'source_image':shot['path_full'],'source_kind':'Publisher Steam gallery','downloaded':'2026-10-01','width':Image.open(dest).width,'height':Image.open(dest).height,'sha256':sha,'pixel_sha256':pixel_hash,'dhash':hex(int(bits,2))[2:],'rights':'Third-party reference only; reuse and model-training permission not established.','tags':[]})
            except Exception as e: print('IMAGE ERROR',ref,str(e),flush=True)
        (HERE/'candidates.json').write_text(json.dumps(rows,indent=2)+'\n')
        print('DOWNLOADED',g['name'],'running total',len(rows),flush=True)
    sheets(rows)

def sheets(rows):
    out=HERE/'contact-sheets';out.mkdir(exist_ok=True)
    for start in range(0,len(rows),24):
        batch=rows[start:start+24];sheet=Image.new('RGB',(1800,1248),'#15141a');draw=ImageDraw.Draw(sheet)
        for k,r in enumerate(batch):
            x=(k%4)*450;y=(k//4)*208
            im=Image.open(HERE/r['file']);im.thumbnail((440,175))
            sheet.paste(im,(x+(440-im.width)//2,y))
            draw.text((x+6,y+177),f"{start+k+1:03d} | {r['id']} | {r['game'][:32]}",fill='white')
        sheet.save(out/f'{start//24+1:02d}.jpg',quality=90)

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('action',choices=['metadata','download','sheets']);a=p.parse_args()
    if a.action=='metadata':metadata()
    elif a.action=='download':collect()
    else:sheets(json.loads((HERE/'candidates.json').read_text()))

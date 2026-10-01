"""Inventory every media file. Deduplicate bytes without losing any source path.
Only explicit metadata or reviewed layouts create clips. Unknown sheets stay whole.
"""
from pathlib import Path
from collections import Counter,defaultdict
import json,hashlib,re,sys,urllib.parse
from PIL import Image
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[1];OUT=HERE/'out'
ROOTS=['public/assets','asset-library','docs/mockups/assets','docs/stills-living-world/out']
IMAGE={'.png','.jpg','.jpeg','.gif','.webp','.bmp','.svg'};AUDIO={'.mp3','.ogg','.wav','.flac','.m4a','.aac'}
LIC=json.loads((ROOT/'scripts/asset-library/licences.json').read_text())

def url(path):return urllib.parse.quote(str(path),safe='/')
def title(path):return re.sub(r'[-_]+',' ',path.stem).strip().capitalize()
def category(s):
 s=s.lower()
 for label,words in [('Recitation',['quran','alafasy','husary']),('Word audio',['lingua','word-audio','pronunciation']),('Animals',['animal','camel','chicken','cow-','sheep','rabbit','horse','bird','duck','mouse','goose','beetle']),('Clothing & textiles',['clothes','clothing','outfit','shirt','dress','carpet','rug','pants','boots','hat-','hats/','hijab']),('People',['character','player','npc','pipoya','people','sprites/bodies']),('Food & market',['food','fruit','vegetable','meal','crop','bread','fish-icon']),('Furniture',['interior','furniture','kitchen','bathroom','bed-','bedroom','table','chair']),('Plants & crops',['plant','vegetation','tree','nature','grass','flower','bush','forest']),('Architecture',['building','house','wall','door','window','temple','palace','castle']),('Effects',['effect','vfx','smoke','fire','particle','animation']),('Water & wildlife',['water','fish','coast','sea','boat','beach']),('Terrain',['terrain','tile','ground','cliff','map']),('Tools & trades',['tool','equipment','weapon']),('UI & icons',['icon','ui/','button','cursor','input-prompt'])]:
  if any(w in s for w in words):return label
 return 'Other items'

def rights(path):
 s=str(path);rel=s.removeprefix('asset-library/');cat=rel.split('/')[1] if rel.startswith('art/') else ''
 if s.startswith('public/assets/kenmi/'):
  cat='kenmi';key='kenmi/'+path.parts[3]
 elif rel.startswith('art/') and len(path.parts)>3:key='/'.join(rel.split('/')[:3])
 else:key=rel
 m=dict(LIC['categories'].get(cat,{}));m.update(LIC['packs'].get(key,{}))
 for k,v in LIC['packs'].items():
  if rel==k or rel.startswith(k+'/'):m.update(v)
 if s.startswith('public/assets/vectoraith/'):
  m=LIC['packs']['art/desert/vectoraith--vectoraiths-medieval-arabian-buildings-tileset-pack'].copy();m['use']='commercial';cat='VectoRaith'
 if 'seliel' in s.lower() or 'mana-seed' in s.lower():m.update(use='do not ship',licence='Mana Seed excludes AI-assisted projects')
 if s.startswith('docs/stills-living-world/out/original-assets/'):m.update(use='commercial',licence='Original project art',tile=16);cat='Original samples'
 source=('Kenmi · '+path.parts[3]) if s.startswith('public/assets/kenmi/') else '/'.join(rel.split('/')[:3]) if s.startswith('asset-library/') else 'VectoRaith' if cat=='VectoRaith' else '/'.join(path.parts[:3])
 state='prohibited' if m.get('use')=='do not ship' else 'non-commercial' if 'non-commercial' in m.get('use','') else 'documented' if m.get('licence') else 'unverified'
 # A licence default is evidence of prior notes, not proof that every asset fits this game.
 fit='review'
 if state=='documented' and (cat in ('VectoRaith','Original samples') or (cat=='kenmi' and not any(x in s.lower() for x in ('animal','npc','player','halloween','monster','enemy')))):fit='usable'
 if state!='documented':fit='reference'
 return dict(source=source,licence=m.get('licence','Unverified, no matching licence record'),licenceStatus=state,licenceEvidence='scripts/asset-library/licences.json' if m else '',use=m.get('use','unverified'),fit=fit,nativeGrid=m.get('tile'),note=m.get('note',''),sourceUrl=m.get('source',''))

def explicit_metadata():
 result={}
 # Aseprite JSON data carries actual frames and tags, not the old Kenmi guessed grid.
 for p in (ROOT/'asset-library/art').rglob('*.json'):
  try:j=json.loads(p.read_text())
  except (ValueError,UnicodeError):continue
  if not isinstance(j,dict):continue
  meta=j.get('meta',{});fs=j.get('frames')
  if isinstance(meta,dict) and meta.get('image') and isinstance(fs,(dict,list)):
   sheet=p.parent/meta['image']
   if not sheet.exists():continue
   rows=list(fs.values()) if isinstance(fs,dict) else fs
   if not all(isinstance(v,dict) and isinstance(v.get('frame'),dict) for v in rows):continue
   if any(v.get('rotated') or v.get('trimmed') for v in rows):continue
   tags=meta.get('frameTags',[]) or [{'name':'Animation','from':0,'to':len(rows)-1}]
   clips=[]
   for tag in tags:
    seq=rows[tag['from']:tag['to']+1];clips.append({'name':tag['name'],'frames':[dict(v['frame'],duration=v.get('duration',120)) for v in seq],'playback':'loop','evidence':str(p.relative_to(ROOT))})
   result[str(sheet.relative_to(ROOT))]=clips
 # Original ten samples carry exact horizontal strip sizes.
 for p in (ROOT/'docs/stills-living-world/out/original-assets').glob('*.json'):
  j=json.loads(p.read_text());fw=j.get('frameWidth');fh=j.get('frameHeight')
  if fw and fh:result[str(p.with_suffix('.png').relative_to(ROOT))]=[dict(name=title(p),frames=[dict(x=n*fw,y=0,w=fw,h=fh,duration=j.get('durationMs',120)) for n in range(j['frames'])],playback='loop',evidence=str(p.relative_to(ROOT)))]
 # Two strips already reviewed in the approved viewer, horizontal frames across one row.
 for rel,fw,fh in [('base/outdoor-decoration/outdoor-decor-animations/other-animations/fountain-anim.png',32,48),('base/buildings/house-decor/chimney-smoke-anim.png',32,32)]:
  p=ROOT/'public/assets/kenmi'/rel
  if p.exists():
   w,h=Image.open(p).size
   if h==fh and w%fw==0:result[str(p.relative_to(ROOT))]=[dict(name=title(p),frames=[dict(x=x,y=0,w=fw,h=fh,duration=120) for x in range(0,w,fw)],playback='loop',evidence='docs/stills-living-world/build.py, reviewed preview')]
 # Reviewed Kenmi layouts, 1 Oct: chicken, cow, horse and mouse use 32px cells.
 # Camel uses 48x32 cells. Row boundaries were inspected at 2x before enabling.
 for animal,fw,fh in [('chicken',32,32),('cow',32,32),('horse',32,32),('mouse',32,32),('camel',48,32)]:
  base=ROOT/('public/assets/kenmi/desert/animals' if animal=='camel' else 'public/assets/kenmi/base/animals')/animal
  for p in base.glob('*.png'):
   im=Image.open(p).convert('RGBA');w,h=im.size
   if w%fw or h%fh:continue
   clips=[]
   for row,y in enumerate(range(0,h,fh)):
    fs=[]
    for x in range(0,w,fw):
     cell=im.crop((x,y,x+fw,y+fh))
     if cell.getbbox():fs.append(dict(x=x,y=y,w=fw,h=fh,duration=140))
    if fs:clips.append(dict(name=f'Row {row+1}',frames=fs,playback='loop',evidence='docs/asset-catalogue/layouts.md: visually reviewed cell and row boundaries; action labels not inferred'))
   result[str(p.relative_to(ROOT))]=clips
 # The food and tools icon atlases were inspected: distinct 16px grid cells.
 for p in (ROOT/'public/assets/kenmi/base/icons').rglob('*.png'):
  if 'icons' not in p.name:continue
  im=Image.open(p).convert('RGBA');w,h=im.size
  if w%16 or h%16:continue
  clips=[]
  for y in range(0,h,16):
   for x in range(0,w,16):
    if im.crop((x,y,x+16,y+16)).getbbox():clips.append(dict(name=f'Item {y//16+1}:{x//16+1}',frames=[dict(x=x,y=y,w=16,h=16,duration=120)],playback='static',evidence='docs/asset-catalogue/layouts.md: native Kenmi 16px icon atlas, empty cells omitted'))
  result[str(p.relative_to(ROOT))]=clips
 return result

def main():
 OUT.mkdir(exist_ok=True);(OUT/'thumbs').mkdir(exist_ok=True)
 known=explicit_metadata();entries=[];unique={};files=[];errors=[];unsupported=Counter()
 for folder in ROOTS:
  for p in sorted((ROOT/folder).rglob('*')):
   if not p.is_file():continue
   ext=p.suffix.lower()
   if ext not in IMAGE|AUDIO:unsupported[ext]+=1;continue
   rel=p.relative_to(ROOT);digest=hashlib.sha256(p.read_bytes()).hexdigest();files.append(dict(path=str(rel),sha256=digest,bytes=p.stat().st_size))
   # Duplicate file paths remain searchable with their own rights record in aliases.
   if digest in unique:
    unique[digest]['aliases'].append({'path':str(rel),**rights(rel)});continue
   r=rights(rel);kind='audio' if ext in AUDIO else 'image';e=dict(id=digest[:20],name=title(p),path=str(rel),url='../../'+url(rel),aliases=[],sha256=digest,category=category(str(rel)),kind=kind,era='existing',frames=[],animated=False,layout='file',**r)
   if any(k in str(rel).lower() for k in ('music','bgm','soundtrack','seliel','mana-seed')):e['fit']='reference';e['note']+=' Excluded from production under project content or licence rules.'
   if kind=='audio':
    e['category']='Recitation' if 'quran' in str(rel) else 'Word audio' if any(k in str(rel) for k in ('lingua','word','voice')) else 'Sound effects';e['fit']='review' if r['licenceStatus']=='documented' and not any(k in str(rel).lower() for k in ('music','bgm','soundtrack')) else 'reference'
   else:
    try:
     with Image.open(p) as src:
      w,h=src.size;e['nativeSize']=[w,h]
      if getattr(src,'n_frames',1)>1:
       e.update(animated=True,layout='animated file',frameCount=src.n_frames,playback='loop')
      im=src.convert('RGBA');clips=known.get(str(rel),[])
      if clips:
       for clip in clips:
        fs=clip['frames']
        if not fs or any(c['x']<0 or c['y']<0 or c['x']+c['w']>w or c['y']+c['h']>h for c in fs):continue
        c=dict(e,id=e['id']+'-'+str(len(entries)),name=e['name']+' · '+clip['name'],frames=fs,animated=len(fs)>1,frameCount=len(fs),nativeSize=[fs[0]['w'],fs[0]['h']],layout='documented clip',playback=clip['playback'],frameEvidence=clip['evidence'])
        first=fs[0];thumb=im.crop((first['x'],first['y'],first['x']+first['w'],first['y']+first['h']));tp=OUT/'thumbs'/(c['id']+'.png');thumb.save(tp);c['thumb']='out/thumbs/'+tp.name;entries.append(c)
       e['layout']='source sheet';e['fit']='reference';e['note']=(e['note'] or '')+' Has documented individual clip entries.'
      elif not e['animated']:
       # Explicit individual filenames or bounded small objects. No guessed grid crops.
       standalone=any(t in str(rel).lower() for t in ('/tiles/','/individual','/separate','/props/','public/assets/vectoraith/','/icons/')) and max(w,h)<=256
       if not standalone and (w>48 or h>48):e['layout']='whole sheet / boundaries unknown';e['fit']='reference' if e['fit']=='usable' else e['fit']
       else:e['layout']='individual file'
      thumb=im.copy();thumb.thumbnail((256,192),Image.Resampling.NEAREST);tp=OUT/'thumbs'/(e['id']+'.png');thumb.save(tp);e['thumb']='out/thumbs/'+tp.name
    except Exception as exc:
     if ext=='.svg':e.update(thumb=e['url'],layout='vector file',fit='reference')
     else:e.update(layout='unreadable file',fit='reference');errors.append({'path':str(rel),'error':str(exc)})
   entries.append(e);unique[digest]=e
 # Original formats and frames are represented by ONE design card each.
 for d in json.loads((OUT/'original-manifest.json').read_text()):
  name=d['id'];entries.append(dict(id=name,name=d['name'],path=f'docs/asset-catalogue/out/originals/{name}.png',url=f'out/originals/{name}.png',thumb=f'out/originals/{name}-still.png',preview=f'out/originals/{name}.webp',metadata=f'out/originals/{name}.json',aliases=[],category=d['category'],kind='image',era='new',source='New originals · '+d['family'],licence=d['licence'],licenceStatus='original',licenceEvidence='docs/asset-catalogue/art.py',fit='usable',use='original',nativeSize=d['nativeSize'],nativeGrid=16,frames=d['frames'],animated=d['animated'],frameCount=d['frameCount'],playback=d['playback'],layout='original design',note=d['placement'],designCount=1,anchor=d['anchor']))
 # Stable order starts with distinct new objects, not thousands of sound files.
 entries.sort(key=lambda e:(e['era']!='new',e['kind']=='audio',e['category'],e['source'],e['name']))
 stats=dict(mediaFiles=len(files),uniqueFiles=len(unique),duplicatePaths=len(files)-len(unique),catalogueEntries=len(entries),images=sum(p['path'].lower().endswith(tuple(IMAGE)) for p in files),audio=sum(p['path'].lower().endswith(tuple(AUDIO)) for p in files),newDesigns=sum(e['era']=='new' for e in entries),newAnimated=sum(e['era']=='new' and e['animated'] for e in entries),unknownSheets=sum(e['layout']=='whole sheet / boundaries unknown' for e in entries),documentedClips=sum(e['layout']=='documented clip' for e in entries),categories=dict(Counter(e['category'] for e in entries)),unsupported=dict(unsupported),errors=errors)
 data={'stats':stats,'entries':entries,'scenes':json.loads((OUT/'scenes.json').read_text()) if (OUT/'scenes.json').exists() else []}
 (OUT/'catalogue.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')))
 (OUT/'catalogue-data.js').write_text('window.CATALOGUE='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
 (OUT/'file-inventory.json').write_text(json.dumps(files,indent=1)+'\n');(OUT/'inventory-report.json').write_text(json.dumps(stats,indent=2)+'\n')
 print(json.dumps({k:v for k,v in stats.items() if k not in ('categories','unsupported','errors')}));print('Unreadable:',len(errors))
if __name__=='__main__':main()

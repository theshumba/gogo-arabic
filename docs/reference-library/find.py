#!/usr/bin/env python3
"""Find scene references, respecting the owner's saved choices."""
import argparse,json,os,re
from pathlib import Path
from PIL import Image,ImageDraw
HERE=Path(__file__).resolve().parent
p=argparse.ArgumentParser();p.add_argument('query',nargs='+');p.add_argument('--limit',type=int,default=8);p.add_argument('--kept-only',action='store_true');p.add_argument('--output',type=Path);a=p.parse_args()
entries=json.loads((HERE/'catalog.json').read_text())['images']
data=Path(os.environ.get('GOGO_REFERENCE_DATA',HERE/'data'));review_path=data/'review.json'
review=json.loads(review_path.read_text())['images'] if review_path.exists() else {}
words=re.findall(r'[a-z0-9]+',' '.join(a.query).lower());scored=[]
for e in entries:
 r=review.get(e['id'],{});verdict=r.get('verdict','unreviewed')
 if verdict=='no' or (a.kept_only and verdict not in ('yes','favourite')):continue
 tags=' '.join(e['tags']).lower();notes=r.get('note','').lower();qualities=' '.join(r.get('qualities',[])).lower()
 matches=sum(w in f"{e['game'].lower()} {tags} {notes} {qualities}" for w in words)
 if not matches:continue
 score=matches*20+sum(5 for w in words if w in tags)+sum(6 for w in words if w in notes)+{'favourite':10,'yes':3}.get(verdict,0)
 scored.append((score,{**e,'verdict':verdict,'owner_note':r.get('note',''),'owner_qualities':r.get('qualities',[])}))
scored.sort(key=lambda x:(-x[0],x[1]['id']))
chosen=[];per_game={}
for score,e in scored:
 if per_game.get(e['game'],0)>=2:continue
 chosen.append(e);per_game[e['game']]=per_game.get(e['game'],0)+1
 if len(chosen)>=max(1,min(a.limit,40)):break
lines=['# References for '+ ' '.join(a.query),'','Search ranks scene matches first, then favours saved favourites and yes choices. Pictures marked No are excluded. Unreviewed references remain suggestions, not approved direction.','']
for e in chosen:
 lines.extend([f"## {e['game']} · {e['id']}",f"Choice: {e['verdict']}. Scene: {', '.join(e['tags'])}.",f"Image: {HERE/e['file']}",f"Source: {e['source_page']}"])
 if e['owner_note']:lines.append('Owner note: '+e['owner_note'])
 if e['owner_qualities']:lines.append('Owner selected: '+', '.join(e['owner_qualities']))
 lines.append('')
if not chosen:lines.append('No matching references. Try another scene or remove --kept-only.')
text='\n'.join(lines)+'\n'
if a.output:
 a.output.parent.mkdir(parents=True,exist_ok=True);a.output.write_text(text)
 if chosen:
  sheet=Image.new('RGB',(1280,((len(chosen)+1)//2)*410),'#15191c');draw=ImageDraw.Draw(sheet)
  for i,e in enumerate(chosen):
   im=Image.open(HERE/e['file']);im.thumbnail((624,352));x=(i%2)*640;y=(i//2)*410;sheet.paste(im,(x+(624-im.width)//2,y))
   draw.text((x+8,y+360),f"{e['game'][:45]} | {e['id']}",fill='white');draw.text((x+8,y+380),f"{e['verdict']} | {', '.join(e['tags'])}",fill='white')
  sheet.save(a.output.with_suffix('.jpg'),quality=92)
 print(f'Saved {len(chosen)} references to {a.output}')
else:print(text)

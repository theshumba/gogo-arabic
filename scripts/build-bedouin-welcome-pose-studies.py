"""Before/after construction from actual Camp worker recipes, without runtime registration."""
from pathlib import Path
import json,subprocess,sys
from PIL import Image,ImageDraw
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'docs/stills'))
import sprites
import opening
OUT=ROOT/'docs/stills-camp-actions'
ART=Path('/tmp/gogo-camp-action-study-art')
OUT.mkdir(exist_ok=True);ART.mkdir(exist_ok=True)
for p in (ROOT/'public/assets/opening').glob('*.png'):
    if p.name=='people.png':continue
    target=ART/p.name
    if not target.exists():target.symlink_to(p)
people=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA')
people.save(ART/'people.png')
for guest in ('rania','munira'):sprites.camp_action_sprite('camp_'+guest,'seated').save(ART/('camp-welcome-seated-'+guest+'.png'))
work=Image.new('RGBA',(64,24))
for frame in range(4):work.alpha_composite(sprites.camp_action_sprite('camp_qudama','working',frame),(frame*16,0))
work.save(ART/'camp-welcome-working-qudama.png')
source="""
import {bedouinWelcomeStillRecipes} from './scripts/bedouin-welcome-still-recipes.mjs';
import {getOpeningMap} from './src/data/opening/placements.js';
const states=bedouinWelcomeStillRecipes();for(const s of Object.values(states))s.map=getOpeningMap(s.map,{},null,undefined,s.journey);process.stdout.write(JSON.stringify(states));
"""
resolved=json.loads(subprocess.run(['node','--input-type=module','-e',source],cwd=ROOT,capture_output=True,text=True,check=True).stdout)
data=json.loads((ROOT/'public/assets/opening/placements.json').read_text())
states={}
for key,value in resolved.items():
    old=json.loads(json.dumps(value))
    for npc in old['map']['people']:npc.pop('poseAsset',None);npc.pop('poseFrame',None)
    states[key+'-old']=old
    new=json.loads(json.dumps(value));saved=new['journey']['campWelcome']
    for npc in new['map']['people']:
        if npc['id']==saved['variant']+'guest' and saved['guestSeated']:
            npc['poseAsset']='camp-welcome-seated-'+saved['variant']
        if npc['id']=='qudamamaker' and saved['phase']=='shade-work':
            npc['poseAsset']='camp-welcome-working-qudama'
    states[key+'-new']=new
    if key=='camp-welcome-shade-working':
        for frame in (1,2,3):
            beat=json.loads(json.dumps(new))
            for npc in beat['map']['people']:
                if npc['id']=='qudamamaker':npc['poseFrame']=frame
            states[key+'-new-frame-'+str(frame)]=beat
opening.render(states,OUT/'png',art_dir=ART,placement_data=data)
# Pixel comparison board, magnify the whole board uniformly.
board=Image.new('RGBA',(128,72),data['palette']['sand']);d=ImageDraw.Draw(board)
for index,guest in enumerate(('rania','munira')):
    x=index*32
    board.alpha_composite(sprites.cast_sprite('camp_'+guest,'up'),(x,0))
    board.alpha_composite(sprites.camp_action_sprite('camp_'+guest,'seated'),(x+16,0))
board.alpha_composite(sprites.flip(sprites.cast_sprite('camp_qudama','side')),(0,40))
for frame in range(4):board.alpha_composite(sprites.camp_action_sprite('camp_qudama','working',frame),(32+frame*16,40))
board.resize((512,288),Image.Resampling.NEAREST).save(OUT/'png/action-comparison.png')
meta=json.loads((OUT/'things.json').read_text());meta['screens']['action-comparison.png']={'label':'Native actions: each standing guest then seated; standing maker then four working frames','squarePx':16,'zoom':4,'camera':[0,0],'things':[{'name':name,'kind':'native 16x24 posture','x':x/16,'y':y/16,'w':1,'h':1.5,'note':'construction only; same native size and costume'} for name,x,y in [('Rania standing',0,0),('Rania seated',16,0),('Munira standing',32,0),('Munira seated',48,0),('Qudama standing',0,40),*[(f'Qudama working {f}',32+16*f,40) for f in range(4)]]]}
(OUT/'things.json').write_text(json.dumps(meta,indent=2)+'\n')
print('Camp action comparison and '+str(len(states)*3)+' construction scene views.')

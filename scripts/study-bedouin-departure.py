"""Six isolated Departure scenes, using production placements and the shared renderer."""
from pathlib import Path
from PIL import Image,ImageDraw
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'docs/stills-bedouin-departure-study';ART=OUT/'assets'
def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def module(name,path):
    spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def main(result_path=None,output=None):
    out=ROOT/output if output else OUT; art=out/'assets'
    protected=[ROOT/'public/assets/opening',ROOT/'docs/review-tool/data',ROOT/'docs/reference-library/media']+[p for p in (ROOT/'docs').glob('stills*') if p.is_dir() and p!=out]
    baseline={str(p.relative_to(ROOT)):sha(p) for folder in protected for p in folder.rglob('*') if p.is_file()}
    art.mkdir(parents=True,exist_ok=True)
    result=json.loads((ROOT/result_path).read_text()) if result_path else json.loads(subprocess.check_output(['node','scripts/bedouin-departure-construction.mjs'],cwd=ROOT,text=True));data=result['data'];states=result['states']
    builder=module('departure_art','scripts/build-bedouin-departure-assets.py');builder.generate(data,art);builder.build_ground(data,art)
    for name in {s['asset'] for state in states.values() for s in state['map']['sprites']}:
        path=art/(name+'.png')
        if not path.exists():path.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
    sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
    old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');base_rows=old.height//24
    assert base_rows==result['registeredCastRows']
    people=Image.new('RGBA',(256,len(data['peopleRows'])*24));people.alpha_composite(old)
    new_rows=data['peopleRows'][base_rows:];assert len(new_rows)==6
    for index,id in enumerate(new_rows,base_rows):
        key=data['castKeys'][id];assert key.startswith('departure_')
        for di,direction in enumerate(('down','left','right','up')):
            base=sprites.cast_sprite(key,'side' if direction in ('left','right') else direction)
            if direction=='left':base=sprites.flip(base)
            for frame in range(4):
                pose=base.copy()
                if frame in (1,3):
                    pose=Image.new('RGBA',(16,24));pose.alpha_composite(base.crop((0,0,16,17)))
                    pose.alpha_composite(base.crop((0,17,16,24)),((1 if frame==1 else -1) if direction in ('left','right') else 0,17))
                    px=pose.load()
                    for x in (range(3,8) if frame==1 else range(8,13)):
                        if px[x,22][3] and px[x,22]!=sprites.INK:px[x,22]=sprites.INK
                people.alpha_composite(pose,((di*4+frame)*16,index*24))
    people.save(art/'people.png');assert people.crop((0,0,old.width,old.height)).tobytes()==old.tobytes()
    opening=module('opening_stills','docs/stills/opening.py');opening.render(states,out/'png',[('phone',390,844,2),('laptop',1280,768,4),('monitor',1920,1080,4)],art_dir=art,placement_data=data)
    screens=json.loads((out/'things.json').read_text())['screens']
    for id,map_data in data['maps'].items():
        opening.render({id:states[id]},out/'full'/id/'png',[('full',map_data['width']*32,map_data['height']*32,2)],art_dir=art,placement_data=data)
        screens.update(json.loads((out/'full'/id/'things.json').read_text())['screens'])
    (out/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(out/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    keys=[k for k in data['assets'] if k.startswith('camp-departure-')]
    board=Image.new('RGBA',(384,((len(keys)+3)//4)*96+48),data['palette']['sand']);draw=ImageDraw.Draw(board)
    for i,key in enumerate(keys):
        im=Image.open(art/(key+'.png'));x,y=(i%4)*96,(i//4)*96;board.alpha_composite(im,(x,y+2));draw.text((x+2,y+70),key.removeprefix('camp-departure-'),fill=data['palette']['woodInk'])
    for i,id in enumerate(new_rows):board.alpha_composite(people.crop((0,(base_rows+i)*24,48,(base_rows+i+1)*24)),(i*62,board.height-30))
    board.resize((board.width*3,board.height*3),Image.Resampling.NEAREST).save(out/'native-atlas.png')
    changed=[p for p,h in baseline.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h];assert not changed,changed
    proof={'constructionOnly':True,'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'castRows':len(data['peopleRows']),'preservedCastRows':base_rows,'registeredMapsUnchanged':result['registeredMaps'],'newArtEntries':len(keys),'protectedFiles':len(baseline),'protectedChanged':changed,'output':str(out.relative_to(ROOT)),'releaseReady':False,'evidence':'Static isolated construction. Bundle and plan stages are explicit poses, without runtime registration, work, browser learning, master/page or human review.'}
    if result.get('workEvidence'):
        proof.update(sourceWorkOnly=True,sourceBranches=len(result['workEvidence']['branches']),evidence='Guarded source player and companion loading, from six actual Stars predecessor/order pairs. Arrival and conversation flags are explicit fixtures. No runtime registration, normal/demo browser play, new learning or human review.')
        (out/'work-evidence.json').write_text(json.dumps(result['workEvidence'],ensure_ascii=False,indent=2)+'\n')
    if result.get('sourceEvidence'):
        proof.update(sourceStoryOnly=True,sourceBranches=len(result['sourceEvidence']['branches']),evidence='Canonical source exchanges and shared loading across six actual Stars predecessor/order pairs. New word teaching, model ends and conversation approaches are explicit fixtures. No runtime registration, played audio, browser learning, trial, fifth page or human outcome.')
        (out/'source-evidence.json').write_text(json.dumps(result['sourceEvidence'],ensure_ascii=False,indent=2)+'\n')
    (out/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(out/'protected-hashes.json').write_text(json.dumps(baseline,indent=2)+'\n');(out/'reachability.json').write_text(json.dumps(result['reachability'],indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main()

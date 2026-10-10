"""Isolated Mountain Arrival construction, preserving production art and owner records."""
from pathlib import Path
from PIL import Image
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'docs/stills-mountain-arrival-study';ART=OUT/'assets'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def module(name,path):
    spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m

def main(result_path=None,output=None):
    global OUT,ART
    if output:OUT=ROOT/output;ART=OUT/'assets'
    protected=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data']
    protected += [str(p.relative_to(ROOT)) for p in (ROOT/'docs').glob('stills*') if p.is_dir() and p!=OUT and str(p.relative_to(ROOT)) not in protected]
    baseline={str(p.relative_to(ROOT)):sha(p) for folder in protected for p in (ROOT/folder).rglob('*') if p.is_file()}
    ART.mkdir(parents=True,exist_ok=True)
    result=json.loads((ROOT/result_path).read_text()) if result_path else json.loads(subprocess.check_output(['node','scripts/mountain-arrival-construction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states']
    maker=module('ridge_assets','scripts/build-mountain-arrival-assets.py');maker.generate(data,ART);maker.build_ground(data,ART)
    (ART/'ground-mountainroad.png').write_bytes((ROOT/'public/assets/opening/ground-mountainroad.png').read_bytes())
    for name in {s['asset'] for state in states.values() for s in state['map']['sprites']}:
        path=ART/(name+'.png')
        if not path.exists():path.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
    sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
    old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');base_rows=old.height//24;assert base_rows==174
    rows=data['peopleRows'];new=rows[base_rows:];assert len(new)==6
    people=Image.new('RGBA',(256,len(rows)*24));people.alpha_composite(old)
    for index,id in enumerate(new,base_rows):
        key=data['castKeys'][id];assert key.startswith('ridge_')
        for di,direction in enumerate(('down','left','right','up')):
            base=sprites.cast_sprite(key,'side' if direction in ('left','right') else direction)
            if direction=='left':base=sprites.flip(base)
            for frame in range(4):
                pose=base.copy()
                if frame in (1,3):
                    pose=Image.new('RGBA',(16,24));pose.alpha_composite(base.crop((0,0,16,17)));pose.alpha_composite(base.crop((0,17,16,24)),((1 if frame==1 else -1) if direction in ('left','right') else 0,17))
                    px=pose.load()
                    for x in (range(3,8) if frame==1 else range(8,13)):
                        if px[x,22][3] and px[x,22]!=sprites.INK:px[x,22]=sprites.INK
                people.alpha_composite(pose,((di*4+frame)*16,index*24))
    people.save(ART/'people.png');assert people.crop((0,0,256,old.height)).tobytes()==old.tobytes()
    opening=module('opening_stills','docs/stills/opening.py')
    opening.render(states,OUT/'png',[('phone',390,844,2),('phone-landscape',844,390,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=ART,placement_data=data)
    screens=json.loads((OUT/'things.json').read_text())['screens']
    for id,m in data['maps'].items():
        opening.render({id:states[id]},OUT/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=ART,placement_data=data);screens.update(json.loads((OUT/'full/things.json').read_text())['screens'])
    (OUT/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(OUT/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    changed=[p for p,s in baseline.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=s];assert not changed,changed
    proof={'constructionOnly':True,'registeredMapsUnchanged':result['registeredMaps'],'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'castRows':len(rows),'preservedCastRows':base_rows,'newOriginalArtEntries':sum(k.startswith('ridge-arrival-') for k in data['assets']),'protectedFiles':len(baseline),'protectedChanged':changed,'runtimeWordsVoicesTrialsPagesAdded':0,'humanOwnerLanguageReview':'pending','releaseReady':False}
    if result.get('workEvidence'):
        proof.update(sourceWorkOnly=True,sourceBranches=len(result['workEvidence']['branches']),fixtures='Dialogue flags and saved player/following approaches are explicit source fixtures; real measured traveller movement, no browser learning or human outcome.')
        (OUT/'work-evidence.json').write_text(json.dumps(result['workEvidence'],ensure_ascii=False,indent=2)+'\n')
    if result.get('sourceEvidence'):
        proof.update(sourceStoryOnly=True,sourceBranches=len(result['sourceEvidence']['branches']),fixtures='New-word teaching/modality, model ends and saved player approaches are explicit source fixtures; no browser learning or played voice.')
        (OUT/'source-evidence.json').write_text(json.dumps(result['sourceEvidence'],ensure_ascii=False,indent=2)+'\n')
    (OUT/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(OUT/'protected-hashes.json').write_text(json.dumps(baseline,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main()

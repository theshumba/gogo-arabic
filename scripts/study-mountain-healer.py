"""Render new Healer places in isolation; production and owner records remain exact."""
from pathlib import Path
from PIL import Image
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def module(name,path):
    spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def main(result_path=None,output='docs/stills-mountain-healer-study'):
    out=ROOT/output;art=out/'assets'
    folders=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data']
    folders += [str(p.relative_to(ROOT)) for p in (ROOT/'docs').glob('stills*') if p.is_dir() and p!=out and str(p.relative_to(ROOT)) not in folders]
    protected={str(p.relative_to(ROOT)):sha(p) for folder in folders for p in (ROOT/folder).rglob('*') if p.is_file()}
    result=json.loads((ROOT/result_path).read_text()) if result_path else json.loads(subprocess.check_output(['node','scripts/mountain-healer-construction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states']
    art.mkdir(parents=True,exist_ok=True);maker=module('healer_art','scripts/build-mountain-healer-assets.py');maker.generate(data,art);maker.build_ground(data,art)
    for name in {s['asset'] for state in states.values() for s in state['map']['sprites']}:
        path=art/(name+'.png')
        if not path.exists():path.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
    sys.path.insert(0,str(ROOT/'docs/stills'));import sprites
    old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');base_rows=old.height//24;assert base_rows==result['registeredCastRows']==180
    rows=data['peopleRows'];new=rows[base_rows:];assert len(new)==6
    people=Image.new('RGBA',(256,len(rows)*24));people.alpha_composite(old)
    for index,id in enumerate(new,base_rows):
        key=data['castKeys'][id];assert key.startswith('healer_')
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
    people.save(art/'people.png');assert people.crop((0,0,256,old.height)).tobytes()==old.tobytes()
    opening=module('healer_opening_stills','docs/stills/opening.py');sizes=[('phone',390,844,2),('phone-landscape',844,390,2),('laptop',1280,768,3),('monitor',1920,1080,3)]
    opening.render(states,out/'png',sizes,art_dir=art,placement_data=data);screens=json.loads((out/'things.json').read_text())['screens']
    for id,m in data['maps'].items():
        opening.render({id:{'map':m,'player':m['start'],'constructionOnly':True}},out/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=art,placement_data=data);screens.update(json.loads((out/'full/things.json').read_text())['screens'])
    (out/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(out/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    changed=[p for p,s in protected.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=s];assert not changed,changed
    proof={'constructionOnly':True,'registeredMapsUnchanged':result['registeredMaps'],'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'castRows':len(rows),'preservedCastRows':base_rows,'originalArtEntries':sum(k.startswith('healer-') for k in data['assets']),'protectedFiles':len(protected),'protectedChanged':changed,'runtimeWordsVoicesTrialsPagesAdded':0,'humanOwnerLanguageReview':'pending','releaseReady':False}
    if result.get('workEvidence'):
        proof.update(sourceWorkOnly=True,sourceBranches=len(result['workEvidence']['branches']),fixtures='Request/account flags and player approaches are explicit source fixtures; worker movement uses real measured grid walkers, not browser learning.')
        (out/'work-evidence.json').write_text(json.dumps(result['workEvidence'],ensure_ascii=False,indent=2)+'\n')
    if result.get('sourceEvidence'):
        source=result['sourceEvidence'];proof.update(sourceStoryOnly=True,sourceBranches=len(source['branches']),unregisteredDefinitions=source['unregisteredDefinitions'],unregisteredCoreWords=source['unregisteredCoreWords'],unregisteredRegionalWords=source['unregisteredRegionalWords'],unregisteredModelDrafts=source['unregisteredModelDrafts'],sourceDemoChapters=source.get('sourceDemoChapters',0),sourceDemoSkips=source.get('sourceDemoSkips',0),sourceDemoContinuations=len(source.get('demoEvidence',[])),fixtures=source['branches'][0]['fixtures'])
        (out/'story-evidence.json').write_text(json.dumps(source,ensure_ascii=False,indent=2)+'\n')
    (out/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(out/'protected-hashes.json').write_text(json.dumps(protected,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main(sys.argv[1] if len(sys.argv)>1 else None,sys.argv[2] if len(sys.argv)>2 else 'docs/stills-mountain-healer-study')

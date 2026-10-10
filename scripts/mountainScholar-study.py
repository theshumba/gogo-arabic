"""Isolated scholar compositions; never writes production art or owner review records."""
from pathlib import Path
from PIL import Image
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/complete-game-evidence/mountainScholar-composition'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def module(name,path):
    spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def main():
    folders=['public/assets/opening','docs/review-tool/data','docs/reference-library/data','docs/stills-complete-opening']
    protected={str(p.relative_to(ROOT)):sha(p) for folder in folders for p in (ROOT/folder).rglob('*') if p.is_file()}
    result=json.loads(subprocess.check_output(['node','scripts/mountainScholar-construction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states'];art=OUT/'assets';art.mkdir(parents=True,exist_ok=True)
    maker=module('mountainScholar_art','scripts/mountainScholar-art.py');maker.generate(data,art);maker.build_ground(data,art)
    (art/'ground-passlanding.png').write_bytes((ROOT/'public/assets/opening/ground-passlanding.png').read_bytes())
    front=Image.open(ROOT/'public/assets/opening/pass-station-front.png').convert('RGBA');assert front.size==(128,112);assert front.getbbox()==(1,2,127,111)
    for key in {s['asset'] for state in states.values() for s in state['map']['sprites']}:
        if not (art/(key+'.png')).exists():(art/(key+'.png')).write_bytes((ROOT/'public/assets/opening'/(key+'.png')).read_bytes())
    for key in {p['carryAsset'] for state in states.values() for p in state['map']['people'] if p.get('carryAsset')}:
        (art/(key+'.png')).write_bytes((ROOT/'public/assets/opening'/(key+'.png')).read_bytes())
    sys.path.insert(0,str(ROOT/'docs/stills'));import sprites;maker.register_cast(sprites)
    old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');base_rows=old.height//24;assert base_rows==result['registeredCastRows']
    previous=json.loads((ROOT/'public/assets/opening/placements.json').read_text())['peopleRows'];assert data['peopleRows'][:base_rows]==previous
    assert data['peopleRows'][base_rows:]==['mountainadilascholar'];people=Image.new('RGBA',(256,(base_rows+1)*24));people.alpha_composite(old)
    for di,direction in enumerate(('down','left','right','up')):
        base=sprites.cast_sprite('mountain_scholar_adila','side' if direction in ('left','right') else direction)
        if direction=='left':base=sprites.flip(base)
        for frame in range(4):
            pose=base.copy()
            if frame in (1,3):
                pose=Image.new('RGBA',(16,24));pose.alpha_composite(base.crop((0,0,16,17)));pose.alpha_composite(base.crop((0,17,16,24)),((1 if frame==1 else -1) if direction in ('left','right') else 0,17))
                px=pose.load()
                for x in (range(3,8) if frame==1 else range(8,13)):
                    if px[x,22][3] and px[x,22]!=sprites.INK:px[x,22]=sprites.INK
            people.alpha_composite(pose,((di*4+frame)*16,base_rows*24))
    people.save(art/'people.png');assert people.crop((0,0,256,old.height)).tobytes()==old.tobytes()
    opening=module('mountainScholar_opening','docs/stills/opening.py');opening.render(states,OUT/'png',[('phone',390,844,2),('phone-landscape',844,390,2),('laptop',1280,768,3),('monitor',1920,1080,3)],art_dir=art,placement_data=data)
    room=data['maps']['mountainscholarroom'];opening.render({'mountainScholar-full':{'map':room,'player':room['start'],'constructionOnly':True}},OUT/'full/png',[('full',room['width']*32,room['height']*32,2)],art_dir=art,placement_data=data)
    (OUT/'construction.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    changed=[key for key,digest in protected.items() if not (ROOT/key).is_file() or sha(ROOT/key)!=digest];assert not changed,changed
    proof={'constructionOnly':True,'sourceRegisteredMaps':result['registeredMaps'],'sourceRegisteredCastRows':base_rows,'isolatedPlacesAdded':1,'isolatedCastRowsAdded':1,'preservedCastPixelsRows':base_rows,'renderedViews':len(states)*4+1,'protectedFiles':len(protected),'protectedChanged':changed,'sourceFixtures':'Unregistered placements and explicit poses, not played movement, teaching or human evidence.','normalBrowserJourneys':0,'publicBrowserJourneys':0,'playerIntegrated':False,'releaseReady':False,'humanOwnerLanguageReview':'pending','entryGeometry':{k:v for k,v in result['geometry'].items() if k not in ['routes','entryPath','returnPath']},'entryArtPixels':{'width':128,'height':112,'nontransparentBounds':[1,2,127,111]},'wordAllocation':{k:v for k,v in result['wordAllocation'].items() if k!='words'}}
    (OUT/'evidence.json').write_text(json.dumps(proof,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main()

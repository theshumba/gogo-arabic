"""Isolated shared-placement Pass studies, preserving registered art and owner records."""
from pathlib import Path
from PIL import Image
import hashlib,importlib.util,json,subprocess,sys
ROOT=Path(__file__).resolve().parents[1]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def module(name,path):
    spec=importlib.util.spec_from_file_location(name,ROOT/path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def main(result_path=None,output='docs/stills-mountain-pass-study'):
    out=ROOT/output;art=out/'assets'
    folders=['public/assets/opening','docs/stills-complete-opening','docs/review-tool/data','docs/reference-library/data']
    folders += [str(p.relative_to(ROOT)) for p in (ROOT/'docs').glob('stills*') if p.is_dir() and p!=out and str(p.relative_to(ROOT)) not in folders]
    protected={str(p.relative_to(ROOT)):sha(p) for folder in folders for p in (ROOT/folder).rglob('*') if p.is_file()}
    result=json.loads((ROOT/result_path).read_text()) if result_path else json.loads(subprocess.check_output(['node','scripts/mountain-pass-construction.mjs'],cwd=ROOT,text=True));data,states=result['data'],result['states']
    art.mkdir(parents=True,exist_ok=True);maker=module('pass_art','scripts/build-mountain-pass-assets.py');maker.generate(data,art);maker.build_ground(data,art)
    for name in {s['asset'] for state in states.values() for s in state['map']['sprites']}:
        path=art/(name+'.png')
        if not path.exists():path.write_bytes((ROOT/'public/assets/opening'/(name+'.png')).read_bytes())
    sys.path.insert(0,str(ROOT/'docs/stills'));import sprites;maker.register_cast(sprites)
    old=Image.open(ROOT/'public/assets/opening/people.png').convert('RGBA');base_rows=old.height//24;assert base_rows==result['registeredCastRows'];assert data['peopleRows'][:base_rows]==json.loads((ROOT/'public/assets/opening/placements.json').read_text())['peopleRows']
    rows=data['peopleRows'];new=rows[base_rows:];assert len(new) in (0,6)
    people=Image.new('RGBA',(256,len(rows)*24));people.alpha_composite(old)
    for index,id in enumerate(new,base_rows):
        key=data['castKeys'][id];assert key.startswith('pass_')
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
    opening=module('pass_opening_stills','docs/stills/opening.py');sizes=[('phone',390,844,2),('phone-landscape',844,390,2),('laptop',1280,768,3),('monitor',1920,1080,3)]
    opening.render(states,out/'png',sizes,art_dir=art,placement_data=data);screens=json.loads((out/'things.json').read_text())['screens']
    for id,m in data['maps'].items():
        opening.render({id:{'map':m,'player':m['start'],'constructionOnly':True}},out/'full/png',[('full',m['width']*32,m['height']*32,2)],art_dir=art,placement_data=data);screens.update(json.loads((out/'full/things.json').read_text())['screens'])
    (out/'things.json').write_text(json.dumps({'screens':screens},indent=2)+'\n');(out/'placements.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    for key,meta in data['assets'].items():
        if key.startswith('pass-'):
            im=Image.open(art/(key+'.png')).convert('RGBA');assert im.size==(meta['w'],meta['h']) and im.getbbox(),key
    changed=[p for p,s in protected.items() if not (ROOT/p).is_file() or sha(ROOT/p)!=s];assert not changed,changed
    proof={'constructionOnly':True,'registeredMapsUnchanged':result['registeredMaps'],'maps':len(data['maps']),'states':len(states),'renderedViews':len(screens),'castRows':len(rows),'preservedCastRows':base_rows,'originalArtEntries':sum(k.startswith('pass-') for k in data['assets']),'constructionChecks':result['constructionChecks'],'protectedFiles':len(protected),'protectedChanged':changed,'runtimeWordsVoicesTrialsPagesAdded':0,'humanOwnerLanguageReview':'pending','releaseReady':False}
    if 'workEvidence' in result:
        work=result['workEvidence']
        for path,digest in work['sourceHashes'].items():assert sha(ROOT/path)==digest,path
        proof['sourceWorkOnly']=True
        proof['workBranches']=[{'route':b['route'],'variant':b['variant'],'events':len(b['events']),'snapshots':len(b['snapshots']),'restores':len(b['restores']),'sourceFixtures':b['sourceFixtures']} for b in work['branches']]
        proof['sourceWorkStates']=[name for name,state in states.items() if state.get('sourceWorkOnly')]
        proof['mainSaveCodecRegistration']=work['mainSaveCodecRegistration']
        proof['normalBrowserJourneys']=work['normalBrowserJourneys']
        proof['publicBrowserJourneys']=work['publicBrowserJourneys']
        proof['workSourceHashes']=work['sourceHashes']
    if 'sourceEvidence' in result:
        source=result['sourceEvidence']
        for path,digest in source['sourceHashes'].items():assert sha(ROOT/path)==digest,path
        proof['sourceStoryOnly']=True
        proof['storyBranches']=[{k:(len(v) if k in ('events','snapshots','restores') else v) for k,v in branch.items()} for branch in source['branches']]
        proof['sourceStoryStates']=[name for name,state in states.items() if state.get('sourceStoryOnly') or state.get('sourceDemoChapterOnly')]
        proof['sourceDemoContinuations']=len(source['demoEvidence'])
        proof['consecutiveSourceSkipRoutes']=source['consecutiveRoutes']
        for key in ('registeredDistrictDefinitions','districtCoreWords','districtRegionalWords','pendingReviewModelDrafts','sourceDemoChapters','sourceDemoSkips','mainSaveCodecExercisedByThisSourceRun','normalBrowserJourneys','publicBrowserJourneys'):
            proof[key]=source[key]
        proof['storySourceHashes']=source['sourceHashes']
    if 'storyEvidence' in result:
        story=result['storyEvidence']
        for path,digest in story['sourceHashes'].items():assert sha(ROOT/path)==digest,path
        proof['sourceStoryOnly']=True
        proof['storyBranches']=story['branches']
        proof['storySourceHashes']=story['sourceHashes']
        proof['storyStates']=[name for name,state in states.items() if state.get('sourceStoryOnly')]
        proof['mainSaveCodecRegistration']=False
        proof['normalBrowserJourneys']=proof['publicBrowserJourneys']=0
    if 'storyDemoEvidence' in result:
        story=result['storyDemoEvidence']
        for path,digest in story['sourceHashes'].items():assert sha(ROOT/path)==digest,path
        proof['sourceStoryDemoOnly']=True
        proof['storyBranches']=story['branches']
        proof['storySourceHashes']=story['sourceHashes']
        proof['sourceDemoContinuations']=len(story['demoEvidence'])
        proof['sourceSequentialSkipRoutes']=len(story['consecutiveRoutes'])
        proof['sourceChapterKinds']=story['sourceChapterKinds']
        proof['sourceSkipKinds']=story['sourceSkipKinds']
        proof['mainSaveCodecRegistration']=False
        proof['normalBrowserJourneys']=proof['publicBrowserJourneys']=0
    paths=['src/data/oasis/mountainPassPlaces.js','scripts/mountain-pass-construction.mjs','scripts/build-mountain-pass-assets.py','scripts/study-mountain-pass.py','docs/stills/sprites.py','docs/stills/opening.py','src/data/opening/placements.js']
    proof['sourceHashes']={p:sha(ROOT/p) for p in paths}
    (out/'construction.json').write_text(json.dumps(proof,indent=2)+'\n');(out/'protected-hashes.json').write_text(json.dumps(protected,indent=2)+'\n');print(json.dumps(proof))
if __name__=='__main__':main(sys.argv[1] if len(sys.argv)>1 else None,sys.argv[2] if len(sys.argv)>2 else 'docs/stills-mountain-pass-study')

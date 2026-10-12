"""Prepare small exact source candidates, never apply, import a game graph or generate assets."""
import json, pathlib, hashlib, importlib.util
ROOT=pathlib.Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/palaceEndingNativeHostComposition'
PREFIX='palaceEndingNativeHostComposition'
sha=lambda b:hashlib.sha256(b).hexdigest()
ref=lambda p:{'path':str(p.relative_to(ROOT)),'sha256':sha(p.read_bytes())}
spec=importlib.util.spec_from_file_location('recipe',ROOT/('scripts/'+PREFIX+'Compose.py'));mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
def put(p,v):
    s=__import__('os').statvfs(ROOT)
    if s.f_bavail*s.f_frsize<1610612736: raise AssertionError('Keep1.5GiB reserve')
    if p.exists(): raise AssertionError('Keep existing preparation: '+str(p))
    p.parent.mkdir(parents=True,exist_ok=True)
    if isinstance(v,str): p.write_text(v)
    else:p.write_text(json.dumps(v,indent=2)+'\n')
def once(s,a,b):return mod.once(s,a,b)
def replacement(s,a,b,edits):
    s=once(s,a,b);edits.append({'before':a,'after':b});return s
def main():
    proposal=ROOT/'.local/palaceEndingRegistration/source-v4/proposal.json';p=json.loads(proposal.read_text());basefile=ROOT/'.local/nativePlayableOverlayComposition/v2/root-preparations/root-native-playable-overlay-v2-resume-20261012144154Z/nativeStreamingApplication-prepared.json';base=json.loads(basefile.read_text());nativeRoot=ROOT/base['sourceRoot']
    assert sha(proposal.read_bytes())=='429f6549e17dca808184100c7faaa38089b0dc09f69e46549bb13aa8cd3c58c0'
    assert sha(basefile.read_bytes())=='954596738c432a155f12a4d3b091a07d03d54478fa724f9a41f5c1a33b9d0b1d'
    by={r['file']:r for r in p['files']};assert len(by)==82
    sourcePins={str(proposal.relative_to(ROOT)):ref(proposal),str(basefile.relative_to(ROOT)):ref(basefile)}
    for r in p['files']:
        c=ROOT/r['candidate'];assert sha(c.read_bytes())==r['afterSHA256'];sourcePins[r['candidate']]=ref(c)
    rows=[]
    def candidate(logical,text,origin,edits=None):
        c=OUT/'preparation3/candidates'/logical;put(c,text);rows.append({'file':logical,'candidate':ref(c),'origin':origin,'edits':edits or[]});return c
    for logical,kind in [('src/game/scenes/OpeningScene.js','scene'),('src/components/Opening/OpeningWorld.jsx','world')]:
        ordinary=ROOT/logical;ending=ROOT/by[logical]['candidate'];native=nativeRoot/logical
        sourcePins[str(ordinary.relative_to(ROOT))]=ref(ordinary);sourcePins[str(native.relative_to(ROOT))]=ref(native)
        text,edits=mod.compose(ordinary.read_text(),ending.read_text(),native.read_text(),kind)
        if kind=='world': text=once(text,"nativeRuntimeEditionManifest('futureBoatyard237')","nativeRuntimeEditionManifest('palaceEnding300')")
        candidate(logical,text,{'ordinaryBefore':ref(ordinary),'canonicalEnding':ref(ending),'retainedFiniteNative':ref(native)},edits)
    # Current native fixes remain separate effective source rows; canonical82 bytes stay pinned above.
    extra=['src/store/store.js','src/store/loadSave.js','src/services/saveManager.js','src/components/Opening/CoastalBoatyardMoment.jsx','src/components/Opening/OpeningNormalMoment.jsx','src/game/systems/ReviewInputProtection.js','src/components/Opening/WorldContentPacksConnectedDownload.jsx','src/components/Opening/OpeningWorld.module.css','src/services/worldContentPacksManifest.js','src/services/nativeRuntimeEditionHost.js','src/services/nativeRuntimeEditionAccess.js','src/services/nativeRuntimeEditionCommit.js','src/services/nativeRuntimeEditionIndex.js','src/services/nativeRuntimeEditionManifest.js']
    for logical in extra:
        src=nativeRoot/logical;sourcePins[str(src.relative_to(ROOT))]=ref(src);text=src.read_text();edits=[]
        if logical=='src/store/store.js':text=replacement(text,"nativeRuntimeEditionFutureBoatyard.json","nativeRuntimeEditionPalaceEnding.json",edits)
        elif logical=='src/services/nativeRuntimeEditionIndex.js':
            text=replacement(text,"!['current231','futureBoatyard237'].includes(edition.id)","edition.id !== 'palaceEnding300'",edits)
            text=replacement(text,"const count = edition.id === 'current231' ? [231,217] : [237,223];","const count = [300,286];",edits)
        elif logical=='src/services/nativeRuntimeEditionManifest.js':
            start=text.index("  if(id==='current231')");end=text.index("  throw Error",start)
            text=replacement(text,text[start:end],"  if(id==='palaceEnding300')return (await import('./nativeRuntimeEditionPalaceEnding.json',{with:{type:'json'}})).default;\n",edits)
        elif logical=='src/services/nativeRuntimeEditionAccess.js':
            prefix="import {coastalPlayerIntegrationGate,coastalPlayerIntegrationDestinationAllowed} from '../data/oasis/coastalPlayerIntegrationScene.js';\n"
            text=prefix+text;edits.append({'before':'','after':prefix,'position':'prefix'})
            text=replacement(text,"  if (demo) return true;\n  const opening", "  if (demo) return true;\n  if (!coastalPlayerIntegrationGate(state,target,false)) return false;\n  const opening",edits)
            text=replacement(text,"  if (!edition.maps[id]) return false;","  if (!edition.maps[id] || !coastalPlayerIntegrationDestinationAllowed(state,id,demo)) return false;",edits)
        candidate(logical,text,{'retainedFiniteNative':ref(src),'canonicalEnding':ref(ROOT/by[logical]['candidate']) if logical in by else None},edits)
    # OpeningLesson needs both frozen contextual words and the actual automatic-only input protection.
    logical='src/components/Opening/OpeningLesson.jsx';src=ROOT/by[logical]['candidate'];text=src.read_text();fix=next(r for r in base['nativePlayableOverlayComposition']['sourceRows']if r['file']==logical);edits=fix['edits']
    for e in edits:
        if e['before']=='':text=e['after']+text
        elif e['before']=='forceAssisted = false, onDone, onAnswer })':
            text=once(text,'forceAssisted = false, onDone, onAnswer,scopedDefinition,scope })','forceAssisted = false, onDone, onAnswer,scopedDefinition,scope, automaticReview = false })')
        else:text=once(text,e['before'],e['after'])
    candidate(logical,text,{'canonicalEnding':ref(src),'retainedReviewDelta':ref(ROOT/fix['candidate'])},edits)
    # Exact original whole/page/backup admission, stopped before circular shared-source/player checks.
    before=ROOT/'scripts/palaceEndingRegistration-preflight.mjs';text=before.read_text();sourcePins[str(before.relative_to(ROOT))]=ref(before)
    text=once(text,'export async function palaceEndingRegistrationPreflight','export async function palaceEndingNativeHostCompositionParent')
    cut=text.index(' const proposal=await json(PROPOSAL),priorProposal=')
    text=text[:cut]+''' const proposal=await json(PROPOSAL),priorProposal=await json(proposal.previousSource),priorRows=new Map(priorProposal.files.map(row=>[row.file,row]));
 for(const row of proposal.files){assert.equal(sha(await bytes(row.candidate)),row.afterSHA256);const expected=priorRows.get(row.file)?.afterSHA256??row.beforeSHA256,actual=await bytes(path.join(game,row.file)).catch(e=>{if(e.code==='ENOENT')return null;throw e;});assert.equal(actual?sha(actual):null,expected,'Exact independent genuine Scholar299 source '+row.file);}
 for(const input of proposal.predecessorMediaReceipts){assert.equal(sha(await bytes(input.file)),input.sha256);for(const row of(await json(input.file)).rows){assert.equal(sha(await bytes(row.candidate)),row.sha256);assert.equal(sha(await bytes(await independentFile(game,row.destination))),row.sha256,'Genuinely played predecessor media '+row.destination);}}
 return{...normals[profile],normals,game:path.relative(ROOT,game),receipt,cohort:{path:path.relative(ROOT,file),sha256:sha(await bytes(file))},wholeScholarCohort:true,proposalSHA256:sha(await bytes(PROPOSAL)),actualParentValidated:true,browserOpened:false,outputCreated:false};
}
'''
    put(ROOT/('scripts/'+PREFIX+'Parent.mjs'),text)
    # Reuse the original full finite catalogue algorithm, with a strictly private, admitted source context.
    before=ROOT/'scripts/nativeRuntimeEditionCompile.mjs';sourcePins[str(before.relative_to(ROOT))]=ref(before);original=before.read_text();text=original;edits=[]
    a="const root=process.cwd(), out='.local/nativeRuntimeEdition';\nexport async function nativeRuntimeEditionCompile(id) {"
    b="import {ROOT,capacity} from './palaceEndingNativeHostCompositionCore.mjs';\nexport async function palaceEndingNativeHostCompositionIndex(context) {\n  assert.equal(process.env.PALACE_ENDING_NATIVE_HOST_ROOT_APPLY,'1');assert.equal(context.actualParentValidated,true);const id='palaceEnding300',root=ROOT,out=context.directory+'/metadata';await capacity(8388608);"
    text=replacement(text,a,b,edits)
    start=text.index("  assert(['current231','futureBoatyard237'].includes(id));");end=text.index('  // Executable private data graph:',start)
    text=replacement(text,text[start:end],'''  const sources=new Map(context.sourceRows.map(r=>[r.file,path.resolve(root,r.path)])),sourceHashes=Object.fromEntries(context.sourceRows.map(r=>[r.file,r.sha256])),graphFiles=new Map(),mediaSources=new Map(context.mediaRows.map(r=>[r.destination,path.resolve(root,r.path)]));
  const source=f=>sources.get(f)||path.resolve(root,context.baseSourceRoot,f);
  const read=async f=>{const b=await fs.readFile(source(f));sourceHashes[f]=nativeRuntimeEditionSHA(b);return b;};
''',edits)
    text=replacement(text,'sources.get(dep+ext)||dep+ext','source(dep+ext)',edits)
    text=replacement(text,'future?237:231','300',edits);text=replacement(text,'future?223:217','286',edits)
    text=replacement(text,"fs.readdir('src/data/oasis')","fs.readdir(path.resolve(root,context.baseSourceRoot,'src/data/oasis'))",edits)
    text=replacement(text,"fs.readdir('src/services')","fs.readdir(path.resolve(root,context.baseSourceRoot,'src/services'))",edits)
    text=replacement(text,"fs.readdir('src/store/middleware')","fs.readdir(path.resolve(root,context.baseSourceRoot,'src/store/middleware'))",edits)
    text=replacement(text,"const logical='public/'+file,actual=mediaSources.get(logical)||logical;","const logical='public/'+file,actual=mediaSources.get(logical)||path.resolve(root,context.baseSourceRoot,logical);",edits)
    text=replacement(text,"path.resolve(future&&mediaSources.has(logical)?'.local':'public')+path.sep","path.resolve(root,'.local')+path.sep",edits)
    text=replacement(text,"fs.stat('src/data/oasis/'+file)","fs.stat(source('src/data/oasis/'+file))",edits)
    add='''  const integrationFile='src/data/opening/coastalPlayerIntegrationAudioModels.json',integrationBank=JSON.parse(await read(integrationFile));
  for(const[key,row]of Object.entries(integrationBank)){const id=row.canonicalAudioId||key;if(rows[id]){assert.equal(rows[id].file,row.file);assert.equal(rows[id].ar,row.ar);if(rows[id].sha256&&row.sha256)assert.equal(rows[id].sha256,row.sha256);}else{assert.equal(id,key,'Canonical alias must already exist');rows[id]=row;rowSources[id]=integrationFile;}}
  const registry=await load('src/data/oasis/coastalPlayerIntegrationRegistry.js'),integrationBindings=JSON.parse(await read('src/data/opening/coastalPlayerIntegrationAudioBindings.json'));
  const integrationDefinitions=[...registry.COASTAL_PLAYER_INTEGRATION_DISTRICTS,{id:'palaceEnding',ids:{palaceEndingRoom:true},art:Object.fromEntries(Object.entries(registry.COASTAL_PLAYER_INTEGRATION_ART).filter(([key])=>key.startsWith('palaceEnding')))}];
'''
    text=replacement(text,"  assert(!rows.caUnderstood,'Alias row must not be materialized');",add+"  assert(!rows.caUnderstood,'Alias row must not be materialized');",edits)
    add='''    for(const d of integrationDefinitions.filter(d=>districtMaps.some(m=>Object.hasOwn(d.ids,m.id)))){pictureKeys.add('opening:table');for(const key of Object.keys(d.art))pictureKeys.add('opening:'+key);const binding=integrationBindings[d.id];assert(binding,'Exact authored integration bindings');for(const[key,row]of Object.entries(binding.clips)){const canonical=binding.canonicalReuses?.[key]?.canonicalAudioId||row.canonicalAudioId||key;assert(models[canonical],'Retained current model '+canonical);modelIds.add(canonical);}}
'''
    text=replacement(text,"    const selectedModels=[...modelIds].filter(key=>models[key]?.en).sort();",add+"    const selectedModels=[...modelIds].filter(key=>models[key]?.en).sort();",edits)
    text=replacement(text,"applicationSHA256:nativeRuntimeEditionSHA(await fs.readFile(applicationFile))","applicationSHA256:context.applicationSHA256",edits)
    end=text.index("\nif(process.argv[1]===new URL(import.meta.url).pathname)");text=text[:end]+'\n'
    put(ROOT/('scripts/'+PREFIX+'Index.mjs'),text)
    # Record the real inputs without producing a new index, player, atlas or successful parent.
    mediaFile=ROOT/'.local/palaceEndingRegistration/media-v1/media-candidates.json';sourcePins[str(mediaFile.relative_to(ROOT))]=ref(mediaFile)
    predecessorMedia=[]
    for r in p['predecessorMediaReceipts']:
        f=ROOT/r['file'];assert sha(f.read_bytes())==r['sha256'];sourcePins[r['file']]=ref(f);predecessorMedia.append(ref(f))
    for f in ['scripts/nativeStreamingApplicationPrepare.mjs','scripts/nativeCompileMemoryContinuationConfig.mjs','scripts/continuingLifeNativeCompileDataTransform.mjs','src/services/nativeOfflineIntegrationWorker.js','public/sw.js','node_modules/vite/package.json','node_modules/esbuild/package.json','node_modules/phaser/dist/phaser.min.js']:
        sourcePins[f]=ref(ROOT/f)
    manifest={'schemaVersion':1,'sourceOnly':True,'endingReady':{'path':'.local/palaceEndingRegistration/palaceEndingRegistration-ready-source-hashes-v2.json','sha256':'bf9de8f3038a1fac03bdf236a9288996ce91382112f0a88cf290eb163e344e72'},'endingProposal':ref(proposal),'nativeBase':ref(basefile),'nativeRows':rows,'sourcePins':list(sourcePins.values()),'indexGenerator':{'before':ref(before),'loaded':ref(ROOT/('scripts/'+PREFIX+'Index.mjs')),'edits':edits,'originalAlgorithmRetained':True},'predecessorMedia':predecessorMedia,'endingMedia':ref(mediaFile),'canonicalEndingRows':82,'ordinaryBefore':{'maps':299,'rows':285,'definitions':818,'trials':56},'nativeAfter':{'maps':300,'rows':286,'definitions':818,'trials':56},'heapPolicy':{'oldSpaceMiB':2048,'additionalHeadroomBytes':1073741824,'reserveBytes':1610612736,'fullInstalledPhaserMinOnly':True,'noRexSubsetOrAlias':True},'actualGenuineScholarParents':0,'actualPrivateApplied':False,'actualCompiled':False,'actualNativeEndingHost':False,'actualNormalEndingPlayed':False,'published':False}
    put(OUT/'manifest.json',manifest)
    print(json.dumps({'sourcePreparationOnly':True,'nativeRows':len(rows),'sourcePins':len(sourcePins),'manifest':ref(OUT/'manifest.json'),'actualCompiled':False,'actualParents':0}))
if __name__=='__main__':main()

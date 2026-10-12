from pathlib import Path
from hashlib import sha256
import json

ns='.local/nativePlayableOverlayComposition'
rows=[]
def derivative(before,after,changes,cut=None,tail=''):
    original=Path(before).read_text()
    text=original if cut is None else original.split(cut)[0]
    edits=[]
    if cut is not None:
        removed=original[len(text):]
        edits.append({'before':removed,'after':'','count':1})
    for a,b in changes:
        n=text.count(a)
        assert n>0,a
        text=text.replace(a,b)
        edits.append({'before':a,'after':b,'count':n})
    if tail:
        assert text.endswith('\n')
        needle=text[-120:]
        assert text.count(needle)==1
        replacement=needle+tail
        text=text.replace(needle,replacement)
        edits.append({'before':needle,'after':replacement,'count':1})
    target=Path(after);target.parent.mkdir(parents=True,exist_ok=True)
    with target.open('x') as f:f.write(text)
    rows.append({'before':{'path':before,'sha256':sha256(Path(before).read_bytes()).hexdigest()},'after':{'path':after,'sha256':sha256(target.read_bytes()).hexdigest()},'edits':edits})

common=[('reviewInputHostIntegration','nativePlayableOverlayComposition')]
derivative('scripts/reviewInputHostIntegrationRootPrepare.mjs','scripts/nativePlayableOverlayCompositionRootPrepare.mjs',common+[
 ('REVIEW_INPUT_HOST_ROOT_PREPARE','NATIVE_PLAYABLE_OVERLAY_ROOT_PREPARE'),
 ('nativeReviewInputs','nativePlayableOverlayInputs'),
 ('controlsWorldCSSExact:true','controlsWorldAndCSSExactExceptDeclaredMenuDelta:true'),
 ('combinedDemoMenuHostAdmitted:false','combinedDemoMenuHostAdmitted:true'),
 ('productRows:4','productRows:5')])
derivative('scripts/reviewInputHostIntegrationRootCompile.mjs','scripts/nativePlayableOverlayCompositionRootCompile.mjs',common+[
 ('REVIEW_INPUT_HOST_ROOT_COMPILE','NATIVE_PLAYABLE_OVERLAY_ROOT_COMPILE')])
derivative('scripts/reviewInputHostIntegrationPreflight.mjs','scripts/nativePlayableOverlayCompositionPreflight.mjs',common+[
 ('nativeReviewInputs','nativePlayableOverlayInputs'),
 ("'.local/nativeRestoreIntegration/root-preparations/'","'.local/nativePlayableOverlayComposition/root-preparations/'"),
 ('controlsWorldCSSExact','controlsWorldAndCSSExactExceptDeclaredMenuDelta'),
 ('combinedDemoMenuHostAdmitted:false','combinedDemoMenuHostAdmitted:true'),
 ('Only the four separately declared review rows and private config may change','Only the five separately declared combined rows and private config may change'),
 ('assert.equal(c.files.length,base.files.length);','assert(c.files.length>=4035&&c.files.length<=4035+256+10);'),
 ('g.recipe.compileRequirements.retainedControlsProductRows','g.recipe.compileRequirements.effectiveWorldAndCSS')],
 cut='export function reviewInputHostIntegrationNativeConfigShape',
 tail="if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.argv.length,3);console.log(JSON.stringify(await nativePlayableOverlayCompositionPreflight(JSON.parse(await read(process.argv[2])))));}\n")
compiler='.local/nativeRestoreIntegration/candidates/scripts/nativeStreamingApplicationCompile.mjs'
derivative(compiler,ns+'/driver-candidates/scripts/nativeStreamingApplicationCompile.mjs',[
 ("'.local/nativeRestoreIntegration/root-preparations'","'.local/nativePlayableOverlayComposition/root-preparations'")])
pack=json.loads(Path('.local/nativePackStorageContinuation/manifest-v3.json').read_text())
derivative(pack['rows'][0]['candidate'],ns+'/driver-candidates/scripts/nativeRestoreIntegrationFirefox.mjs',[
 ("'./nativePackStorageContinuationPrepare.mjs'","'./nativePlayableOverlayCompositionAdmission.mjs'"),
 ("||plan?.startsWith('.local/nativePackStorageContinuation/root-plans/')","||plan?.startsWith('.local/nativePackStorageContinuation/root-plans/')||plan?.startsWith('.local/nativePlayableOverlayComposition/root-plans/')")])
derivative(pack['rows'][2]['candidate'],ns+'/driver-candidates/scripts/nativeStreamingApplicationPreflight.mjs',[
 ("'./nativePackStorageContinuationPrepare.mjs'","'./nativePlayableOverlayCompositionAdmission.mjs'")])
derivative('scripts/nativePackStorageContinuationFirefox.mjs','scripts/nativePlayableOverlayCompositionFirefox.mjs',[
 ("'./nativePackStorageContinuationPrepare.mjs'","'./nativePlayableOverlayCompositionAdmission.mjs'"),
 ('native-pack-storage-actual-loaded-provenance.json','native-playable-overlay-actual-loaded-provenance.json'),
 ('separatePackStorageDeclaration:config.nativePackStorage','separatePlayableOverlayDeclaration:config.nativePlayableOverlayComposition,separatePackStorageDeclaration:config.nativePackStorage')])
with Path(ns+'/derivatives.json').open('x') as f:
    json.dump({'sourceOnly':True,'rows':rows,'productSourceCopies':0,'mediaCopies':0,'largeSnapshotCopies':0,'actualRootPreparation':False,'actualCompile':False,'published':False},f,indent=2);f.write('\n')
print(json.dumps({'sourceOnly':True,'derivatives':len(rows),'productSourceCopies':0,'actualRootPreparation':False,'actualCompile':False,'published':False}))

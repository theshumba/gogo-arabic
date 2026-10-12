from pathlib import Path
from hashlib import sha256
import json

ns='.local/nativePlayableOverlayComposition/v2'
rows=[]
def derivative(before,after,changes):
    original=Path(before).read_text();text=original;edits=[]
    for a,b in changes:
        n=text.count(a)
        assert n>0,a
        text=text.replace(a,b);edits.append({'before':a,'after':b,'count':n})
    target=Path(after);target.parent.mkdir(parents=True,exist_ok=True)
    with target.open('x') as f:f.write(text)
    rows.append({'before':{'path':before,'sha256':sha256(Path(before).read_bytes()).hexdigest()},'after':{'path':after,'sha256':sha256(target.read_bytes()).hexdigest()},'edits':edits})

def imports(*names):
    return [("'./nativePlayableOverlayComposition"+name+".mjs'","'./nativePlayableOverlayComposition"+name+"V2.mjs'") for name in names]
version=[(".local/nativePlayableOverlayComposition/root-preparations/",".local/nativePlayableOverlayComposition/v2/root-preparations/")]
derivative('scripts/nativePlayableOverlayCompositionRootPrepare.mjs','scripts/nativePlayableOverlayCompositionRootPrepareV2.mjs',imports('Core','Recipe','Runtime')+[
    ('NATIVE_PLAYABLE_OVERLAY_ROOT_PREPARE','NATIVE_PLAYABLE_OVERLAY_V2_ROOT_PREPARE'),
    ('const extra={id,manifest:','const extra={id,version:2,initialReadProposal:recipe.initialReadProposal,retainedThreeDependencyManifest:recipe.retainedThreeDependencyManifest,manifest:'),
    ('productRows:5,adapterInputs:native?15:null','productRows:6,adapterInputs:native?16:null')])
derivative('scripts/nativePlayableOverlayCompositionRootCompile.mjs','scripts/nativePlayableOverlayCompositionRootCompileV2.mjs',imports('Core','Recipe','Runtime','Preflight')+[
    ('NATIVE_PLAYABLE_OVERLAY_ROOT_COMPILE','NATIVE_PLAYABLE_OVERLAY_V2_ROOT_COMPILE')])
derivative('scripts/nativePlayableOverlayCompositionPreflight.mjs','scripts/nativePlayableOverlayCompositionPreflightV2.mjs',imports('Core','Recipe','Runtime')+version+[
    ("['id','manifest'","['id','version','initialReadProposal','retainedThreeDependencyManifest','manifest'"),
    ('{id:recipe.id,manifest:','{id:recipe.id,version:2,initialReadProposal:recipe.initialReadProposal,retainedThreeDependencyManifest:recipe.retainedThreeDependencyManifest,manifest:'),
    ('Only the five separately declared combined rows','Only the six separately declared combined rows'),
    ('g.recipe.compileRequirements.effectiveWorldAndCSS','g.recipe.compileRequirements.effectiveProductRows')])
derivative('scripts/nativePlayableOverlayCompositionAdmission.mjs','scripts/nativePlayableOverlayCompositionAdmissionV2.mjs',imports('Core','Prepare','Preflight')+[
    ("{id:'nativeControls237',manifest:","{id:'nativeControls237',version:2,initialReadProposal:m.definition.initialReadProposal,retainedThreeDependencyManifest:m.definition.retainedThreeDependencyManifest,manifest:"),
    (r'\.local\/nativePlayableOverlayComposition\/root-plans\/',r'\.local\/nativePlayableOverlayComposition\/v2\/root-plans\/'),
    ('reader-playable-overlay-authorized-plan','reader-playable-overlay-v2-authorized-plan'),
    ('scripts/nativePlayableOverlayCompositionFirefox.mjs','scripts/nativePlayableOverlayCompositionFirefoxV2.mjs')])
derivative('scripts/nativePlayableOverlayCompositionPlan.mjs','scripts/nativePlayableOverlayCompositionPlanV2.mjs',imports('Core','Prepare','Admission')+[
    ('NATIVE_PLAYABLE_OVERLAY_ROOT_PLAN','NATIVE_PLAYABLE_OVERLAY_V2_ROOT_PLAN'),
    ('reader-playable-overlay-','reader-playable-overlay-v2-')])
derivative('scripts/nativePlayableOverlayCompositionFirefox.mjs','scripts/nativePlayableOverlayCompositionFirefoxV2.mjs',imports('Admission')+[
    ('native-playable-overlay-actual-loaded-provenance','native-playable-overlay-v2-actual-loaded-provenance')])
derivative('scripts/nativePlayableOverlayCompositionWhole.mjs','scripts/nativePlayableOverlayCompositionWholeV2.mjs',imports('Core','Prepare','Admission','Preflight')+[
    ('.local/nativePlayableOverlayComposition/manifest.json',ns+'/manifest.json'),
    ('scripts/nativePlayableOverlayCompositionFirefox.mjs','scripts/nativePlayableOverlayCompositionFirefoxV2.mjs'),
    ('native-playable-overlay-actual-loaded-provenance','native-playable-overlay-v2-actual-loaded-provenance')])
derivative('.local/nativePlayableOverlayComposition/driver-candidates/scripts/nativeStreamingApplicationCompile.mjs',ns+'/driver-candidates/scripts/nativeStreamingApplicationCompile.mjs',[
    ("'.local/nativePlayableOverlayComposition/root-preparations'","'.local/nativePlayableOverlayComposition/v2/root-preparations'")])
three=json.loads(Path('.local/nativePlayableOverlayComposition/manifest.json').read_text())
derivative(three['rows'][0]['candidate'],ns+'/driver-candidates/scripts/nativeRestoreIntegrationFirefox.mjs',imports('Admission')+[
    ("||plan?.startsWith('.local/nativePlayableOverlayComposition/root-plans/')","||plan?.startsWith('.local/nativePlayableOverlayComposition/root-plans/')||plan?.startsWith('.local/nativePlayableOverlayComposition/v2/root-plans/')")])
derivative(three['rows'][2]['candidate'],ns+'/driver-candidates/scripts/nativeStreamingApplicationPreflight.mjs',imports('Admission'))
with Path(ns+'/derivatives.json').open('x') as f:json.dump({'sourceOnly':True,'version':2,'rows':rows,'sourceAndMediaCandidateCopies':0,'largeSnapshotsCopied':0,'actualRootPreparation':False,'actualCompile':False,'published':False},f,indent=2);f.write('\n')
print(json.dumps({'sourceOnly':True,'version':2,'derivatives':len(rows),'sourceAndMediaCandidateCopies':0,'actualRootPreparation':False,'actualCompile':False,'published':False}))

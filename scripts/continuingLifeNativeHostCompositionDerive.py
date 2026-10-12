"""Only new sparse candidates. Exact frozen life edits compose after real V2 bytes."""
from pathlib import Path
import json,hashlib,difflib,os
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'.local/continuingLifeNativeHostComposition/preparation2'
H=lambda b:hashlib.sha256(b).hexdigest()
J=lambda f:json.loads((ROOT/f).read_text())
base=J('.local/nativePlayableOverlayComposition/v2/root-preparations/root-native-playable-overlay-v2-resume-20261012144154Z/nativeStreamingApplication-prepared.json')
life=J('.local/continuingLifeIntegration/ready-source-hashes.json')
guards=J('.local/continuingLifeIntegration/candidate-guards.json')
oldrows=next(e['rows'] for e in guards['editions'] if e['edition']=='futureBoatyard237')
rows=[]
def sparse(old,new,current,contextual=None):
    a,b=old.splitlines(keepends=True),new.splitlines(keepends=True)
    edits=[]
    for tag,i,j,k,l in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
        if tag=='equal': continue
        before,after=''.join(a[i:j]),''.join(b[k:l])
        if contextual and before in contextual:
            before,after=contextual[before]
        if before:
            assert current.count(before)==1,(tag,before[:100])
            current=current.replace(before,after,1)
            edits.append(dict(before=before,after=after,kind=tag))
        elif i==0:
            current=after+current
            edits.append(dict(before='',after=after,kind='prefix'))
        else:
            anchor=''.join(a[max(0,i-3):i])
            assert anchor and current.count(anchor)==1,('insert anchor',anchor)
            current=current.replace(anchor,anchor+after,1)
            edits.append(dict(before=anchor,after=anchor+after,kind='insert'))
    return current,edits
def extra(text,before,after,label,edits):
    assert text.count(before)==1,(label,before)
    edits.append(dict(before=before,after=after,kind='connection',label=label))
    return text.replace(before,after,1)
def record(target,origin,after,edits,derivationSource=None):
    before=base['sourceRoot']+'/'+target
    file=ROOT/before
    old=file.read_bytes() if file.exists() else None
    out='.local/continuingLifeNativeHostComposition/preparation2/candidates/'+target
    if after is not None:
        dst=ROOT/out;dst.parent.mkdir(parents=True,exist_ok=True)
        assert not dst.exists();dst.write_text(after)
        candidate=dict(path=out,sha256=H(after.encode()))
    else: candidate=origin
    row=dict(target=target,beforePath=before if old is not None else None,beforeSHA256=H(old) if old is not None else None,integrationOrigin=origin,preparedCandidate=candidate,edits=edits,actualApplied=False)
    if derivationSource:
        row['derivationSource']=dict(path=derivationSource,sha256=H((ROOT/derivationSource).read_bytes()))
    rows.append(row)
for r in oldrows:
    old=(ROOT/r['beforeSource']).read_text();new=(ROOT/r['candidate']).read_text();current=(ROOT/base['sourceRoot']/r['target']).read_text()
    assert H(old.encode())==r['beforeSHA256'] and H(new.encode())==r['candidateSHA256']
    assert sparse(old,new,old)[0]==new
    contextual=None
    if r['target']=='src/components/Opening/OpeningWorld.jsx':
        contextual={"import {createNativeRuntimeEditionHost} from '../../services/nativeRuntimeEditionHost.js';\n":("import {createWorldStreamingIntegrationHost as createNativeRuntimeEditionHost} from '../../services/worldStreamingIntegrationHost.js';\n","import {createWorldStreamingIntegrationHost as createNativeRuntimeEditionHost} from '../../services/continuingLifeIntegrationNativeHost.js';\n")}
    after,edits=sparse(old,new,current,contextual)
    if r['target']=='src/components/Opening/OpeningWorld.jsx':
        after=extra(after,'nativeOfflineIntegrationNetwork(rawEdition.sourceCohort)','nativeOfflineIntegrationNetwork(nativeRuntimeEditionAtomicInstalled)','Use the actual installed store cohort for verified transport',edits)
    record(r['target'],dict(path=r['candidate'],sha256=r['candidateSHA256']),after,edits)
for target,digest in life['files'].items():
    if not target.startswith('src/'): continue
    origin=dict(path=target,sha256=digest)
    kind=target.rsplit('/',1)[1]
    transforms={'continuingLifeIntegrationAccess.js':'nativeRuntimeEditionAccess.js','continuingLifeIntegrationIndex.js':'nativeRuntimeEditionIndex.js','continuingLifeIntegrationCommit.js':'nativeRuntimeEditionCommit.js','continuingLifeIntegrationNativeHost.js':'nativeRuntimeEditionHost.js'}
    if kind not in transforms:
        record(target,origin,None,[]);continue
    currentPath=base['sourceRoot']+'/src/services/'+transforms[kind]
    current=(ROOT/currentPath).read_text();after=current;edits=[]
    if kind=='continuingLifeIntegrationAccess.js':
        prefix="import {continuingLifeIntegrationCanEnter,continuingLifeIntegrationRevision} from '../data/oasis/continuingLifeIntegrationNative.js';\n"
        after=prefix+after;edits.append(dict(before='',after=prefix,kind='prefix'))
        after=extra(after,'export function nativeRuntimeEditionCanEnter(','function continuingLifeIntegrationBaseCanEnter(','Preserve current saved-route/BFS implementation under the life adapter',edits)
        after=extra(after,'export function nativeRuntimeEditionRevision(','function continuingLifeIntegrationBaseRevision(','Preserve current revision under the life adapter',edits)
        suffix="\nexport const nativeRuntimeEditionCanEnter=(e,id,r,d)=>continuingLifeIntegrationCanEnter(e,id,r,d,continuingLifeIntegrationBaseCanEnter);\nexport const nativeRuntimeEditionRevision=(r,d)=>continuingLifeIntegrationRevision(r,d,continuingLifeIntegrationBaseRevision);\n"
        after+=suffix;edits.append(dict(before='',after=suffix,kind='suffix'))
    elif kind=='continuingLifeIntegrationIndex.js':
        prefix="import {continuingLifeIntegrationIndex} from '../data/oasis/continuingLifeIntegrationSchema.js';\n"
        after=prefix+after;edits.append(dict(before='',after=prefix,kind='prefix'))
        after=extra(after,'export async function nativeRuntimeEditionIndex(','async function continuingLifeIntegrationBaseIndex(','Retain exact237/223 base validator and add the explicit241/229 schema',edits)
        suffix="\nexport const nativeRuntimeEditionIndex=raw=>continuingLifeIntegrationIndex(raw,continuingLifeIntegrationBaseIndex);\n";after+=suffix;edits.append(dict(before='',after=suffix,kind='suffix'))
    else:
        for before,name in [("'./nativeRuntimeEditionAccess.js'","'./continuingLifeIntegrationAccess.js'")]+([] if kind.endswith('Commit.js') else [("'./nativeRuntimeEditionIndex.js'","'./continuingLifeIntegrationIndex.js'"),("'./nativeRuntimeEditionCommit.js'","'./continuingLifeIntegrationCommit.js'")]):
            after=extra(after,before,name,'Only redirect the owned current native adapter import',edits)
        if kind.endswith('NativeHost.js'):
            wrapper=(ROOT/base['sourceRoot']/'src/services/worldStreamingIntegrationHost.js').read_text()
            wrapper=wrapper.replace("import {createNativeRuntimeEditionHost} from './nativeRuntimeEditionHost.js';\n",'',1)
            assert "from './nativeRuntimeEditionHost.js'" not in wrapper
            suffix='\n'+wrapper;after+=suffix;edits.append(dict(before='',after=suffix,kind='suffix',label='Retain the exact finite adapter body and its lifecycle/modelURL ownership'))
    record(target,origin,after,edits,derivationSource=currentPath)
assert len(rows)==19 and len({r['target'] for r in rows})==19
OUT.mkdir(parents=True,exist_ok=True)
file=OUT/'derived-rows.json';assert not file.exists()
file.write_text(json.dumps(dict(sourceOnly=True,rows=rows,actualApplied=False,actualCompiled=False,actualGame=False),ensure_ascii=False,indent=2)+'\n')
print(json.dumps(dict(sourceOnly=True,rows=19,changedCandidates=sum(bool(r['edits']) for r in rows),copiedHosts=0,source4PrefixRetained=True,actualApplied=False)))

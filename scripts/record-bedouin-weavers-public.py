"""Record the complete public demo checkpoint, keeping normal and human proof pending."""
from pathlib import Path
import hashlib,json,re
ROOT=Path(__file__).resolve().parents[1]
def sha(p):return hashlib.sha256((ROOT/p).read_bytes()).hexdigest()
def write(path,v):
    p=ROOT/path;old=p.read_text();text=json.dumps(v,ensure_ascii=False,indent=2)+'\n'
    for literal in re.findall(r'"(?:\\.|[^"\\])*"',old):
        if '\\u' in literal:text=text.replace(json.dumps(json.loads(literal),ensure_ascii=False),literal)
    p.write_text(text)
public=json.loads((ROOT/'docs/complete-game/bedouin-weavers-public-followup-evidence.json').read_text())
assert len(public['journeys'])==2 and not public['errors'] and not public['failed']
for p,h in public['sourceHashes'].items():assert sha(p)==h,p
tests=json.loads(Path('/tmp/gogo-weavers-public-regression.json').read_text())
assert tests['success'] and tests['numPassedTests']==6662 and tests['numFailedTests']==0 and tests['numPendingTests']==11 and len(tests['testResults'])==399
views=json.loads((ROOT/'docs/complete-game/bedouin-weavers-current-views-evidence.json').read_text())
assert views['newMainViewsInspected']==144
for i in views['images']:assert sha(i['file'])==i['sha256'],i['file']
proof='docs/complete-game/bedouin-weavers-public-followup-evidence.json'
coverage=json.loads((ROOT/'docs/complete-game/coverage.json').read_text())
current=coverage['opening']['bedouinWeavers'];current.update(publicEvidence=proof,publicFullJourneys=2,publicComparisonsPerJourney=5,publicReturnsPerJourney=6,currentMainViewsInspected=144,normalLearnerJourneys=0,normalProfiles={p:'pending' for p in ('reader','letters','beginner')})
next(w for w in coverage['worlds'] if w['id']=='bedouin_camp')['nativeWeavers']=current.copy()
coverage['opening']['runtime']='170 registered native places. Both complete Weavers public demo stories pass actual models, finite work, partial reloads, comparisons, all six returns, trials, scoped reset and Herds road walking. All three same-profile normal Weavers continuations remain pending. Earlier public chapter/audio and Camp/Farmland proofs remain historical snapshots; the full game and human review remain unfinished.'
coverage['learning']['campaignIntegration']=coverage['opening']['runtime'];write('docs/complete-game/coverage.json',coverage)
route=json.loads((ROOT/'docs/complete-game/route-plan.json').read_text());counts=route['counts'].copy()
world=next(w for w in route['worlds'] if w['id']=='bedouin_camp');world.update(weaversFullPublicEvidence=proof,weaversCurrentViewsEvidence='docs/complete-game/bedouin-weavers-current-views-evidence.json')
for m in route['maps']:
    if m.get('districtId')=='bedouin_camp:weavers':m.update(publicFullJourney=proof,sceneReview='all-144-current-native-views-inspected; owner-review-pending')
for s in route['storyDependencies']:
    if s['id'] in ('bedouin_camp:weavers:story','bedouin_camp:weavers:trial'):s['publicBrowserEvidence']=proof
assert route['counts']==counts;write('docs/complete-game/route-plan.json',route)
text="""Weavers now has two complete public Firefox demo stories on Pages build `f2d3ad760ad5`, with 4,342 precached files. Each makes twenty-five correct replies, five actual model replays, finite supply/loom/drying/inspection/report work, a partial loom reload, five comparisons and all six remembered visits. Personal replies, rest, discovery, demo trial, both physical Herds road crossings, late skip and scoped reset pass. The six-place travel menu is explicit; normal learning, speech, human duration and IndexedDB are not inferred. There are no page or opening-media errors across 4,152 responses.

The locked road now names Akram's fourth page and the two actual Camp trials. A passed Weavers trial offers remembered visits and the Herds return instead of asking for the trial again. The first full public proof remains a historical snapshot before these guidance corrections. Full regression after the final changes passes 6,662 checks across 399 files with eleven existing skips, terminal handle 52130. The final build handle 80617 and full public handle 81429 exit zero.

All 144 new main scene views are inspected through fifteen composition boards and detailed views, without owner approval. Both corrected public completion screens are inspected. Report cameras centre Munim and Haniya while the distant court display remains outside the frame. All 967 earlier main pictures, voices, owner records and three earlier Weavers studies retain bytes in the 3,665-file baseline; only compiled placements, credits and the cast sheet differ. No new renderer run is needed for text-only guidance.

Counts stay at 170 registered places, 373 development definitions, 972 models, 156 cast rows, twenty-seven district trials and four masters/pages. No fifth page or Stories place is added. Generated preview output stays local and outside the commit; work is unpublished.

Next: the actual same-profile reader, letter-aware and listening beginner Herds saves through Weavers lessons, changed requests, story, actual display visits, delayed recalls, perfect trial, partial backups/reloads, gates, failed art and exact normal/demo storage isolation. The drivers are authored but unrun. All eight campaign worlds, sixteen post-story destinations, ending, continuing life and qualified/native/owner/learner/device/controller/duration/transfer review remain required. The whole-game goal stays active.
"""
p=ROOT/'docs/complete-game/progress.md';old=p.read_text();start=old.index('## Current checkpoint');end=old.index('## Previous Weavers story checkpoint');p.write_text(old[:start]+'## Current checkpoint\n\n'+text+'\n'+old[end:])
p=ROOT/'docs/JOURNAL.md';old=p.read_text();title='## Chapter 146: Weavers public stories and remembered returns';
if title not in old:p.write_text(old+'\n\n'+title+'\n\n'+text)
p=ROOT/'docs/complete-game/resource-use.md';old=p.read_text();row='| Weavers public work and remembered return guidance |'
if row not in old:p.write_text(old+'\n'+row+' Existing Herds public pointer/camera helpers, bounded Weavers story and actual worker, native placement renderer and atomic backups | Two actual demo stories use original native art and development clips without new downloads or framework APIs. Persisted public observations distinguish menu travel, physical Herds crossings and worker motion. Native composition/contact inspection covers all 144 current views; road and passed-trial guidance now match real prerequisites and remembered state. Normal/human evidence stays pending. |\n')
print(json.dumps({'publicJourneys':2,'mainViewsInspected':144,'normalJourneys':0,'regressionPassed':6662,'releaseReady':False}))

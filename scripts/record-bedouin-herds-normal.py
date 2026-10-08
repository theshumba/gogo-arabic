"""Add actual Herds learner proofs without refreshing historical snapshots."""
from pathlib import Path
import argparse, hashlib, json, re

ROOT = Path(__file__).resolve().parents[1]
def sha(path): return hashlib.sha256(Path(path).read_bytes()).hexdigest()
def write(path, data, preserve=False):
    path = ROOT / path
    text = json.dumps(data, ensure_ascii=False, indent=2) + '\n'
    if preserve:
        for literal in re.findall(r'"(?:\\.|[^"\\])*"', path.read_text()):
            if '\\u' in literal: text = text.replace(json.dumps(json.loads(literal), ensure_ascii=False), literal)
    path.write_text(text)

parser = argparse.ArgumentParser()
parser.add_argument('--profile', choices=['reader', 'letters', 'beginner'], required=True)
parser.add_argument('--handle', required=True)
args = parser.parse_args()
out = Path('/tmp/gogo-bedouin-herds-' + args.profile)
proof = json.loads((out / 'result.json').read_text())
assert proof['profile'] == args.profile and not proof['errors']
required = ['twelveNewLessonVisitsAndEightEarlierTaughtReuses', 'twentyCurrentDelayedRecallsAndPerfectTrialAnswers',
    'taughtOnlyChoicesInPractisedModality', 'twentyOneCorrectRepliesAndFourRepetitions', 'actualConservedEscortAndFiniteStock',
    'openPanelHoldsWork', 'splitWorldBackupAndReload', 'fourSupportedComparisons', 'sixRememberedReturns',
    'reportedPublicBackupRestored', 'trialReloadAfterEightAndPublicBackupAfterTwelve', 'onePassNoFifthPage',
    'actualCampHerdsRoadGatesAndFarmlandWorkshopReturn', 'allEarlierJourneysAndFourPagesRetained',
    'demoSkipsResetAndFailedArtPreserveNormalLocalAndIndexedDbBytes', 'controlledModelEndsAndRecallClock']
assert all(proof[k] for k in required)
assert len(proof['turns']) == 21 and len(proof['partialConversationsAndEscortRestored']) == 8
assert sum(t['mode'] == 'written' for t in proof['turns']) == (0 if args.profile == 'beginner' else 4)
assert len(proof['shots']) == 2 and proof['releaseReady'] is False
prior = Path(proof['actualSameProfileWelcomeAndFourPageCheckpoint'])
assert prior == Path('/tmp/gogo-bedouin-welcome-' + args.profile + '/trial-state.json')
old = json.loads(prior.read_text())
assert old['opening']['profile'] == args.profile and old['opening']['facts']['campWelcomePassed']
assert old['oasisJourney']['campaign']['pages'] == ['oasis_village', 'ancient_library', 'desert_marketplace', 'farmland']
assert 'campHerds' not in old['oasisJourney']
public = json.loads((ROOT / 'docs/complete-game/bedouin-herds-build-evidence.json').read_text())
for path, value in proof['sourceHashes'].items(): assert sha(ROOT / path) == value, path
for path, value in public['sourceHashes'].items(): assert proof['sourceHashes'][path] == value, path
proof['recording'] = {'ownedHandle': args.handle, 'terminalExitCode': 0, 'priorCheckpointSha256': sha(prior),
    'inspectedScreenshots': {s['id']: sha(Path(s['path'])) for s in proof['shots']},
    'imageScope': 'Water-stop picture shows the entrance approach, with animals outside the phone crop. Saved animal coordinates and actual inspection/report establish arrival. The keeper-note picture shows the supported note and guide returned home. No owner approval inferred.',
    'mediaAndRecallFixtures': 'Normal media ends and recall clock are controlled; the separate public build proof uses actual muted accelerated audio ends. Earlier campaign/letter fixtures remain inherited. No learner duration, retention or speaking assessment.',
    'recorderSha256': sha(Path(__file__))}
path = 'docs/complete-game/bedouin-herds-' + args.profile + '-evidence.json'
write(path, proof)
records = {}
for profile in ['reader', 'letters', 'beginner']:
    file = ROOT / ('docs/complete-game/bedouin-herds-' + profile + '-evidence.json')
    if file.is_file():
        record = json.loads(file.read_text())
        assert record['sourceHashes'] == proof['sourceHashes'], profile + ' current runtime/driver set'
        assert not record['errors'] and record['allEarlierJourneysAndFourPagesRetained']
        records[profile] = str(file.relative_to(ROOT))
profiles = {p: 'recorded' if p in records else 'pending' for p in ['reader', 'letters', 'beginner']}
coverage_path = 'docs/complete-game/coverage.json'
coverage = json.loads((ROOT / coverage_path).read_text())
current = coverage['opening']['bedouinHerds']
current.update(normalLearnerJourneys=len(records), normalProfiles=profiles, normalEvidence=list(records.values()),
    allRecordedRuntimeDriverHashSetsIdentical=True, sixReturnButtonsNormalEvidence=True,
    normalMediaAndRecallClock='controlled; no human outcome assessment')
next(w for w in coverage['worlds'] if w['id'] == 'bedouin_camp')['nativeHerds'] = current.copy()
coverage['opening']['runtime'] = f"164 registered native places. Both Herds groups have current public demo proof; {len(records)} of three actual same-profile normal Herds continuations are recorded. Earlier Welcome/Farmland proofs remain separate historical source snapshots. Full regional life, later content and human review remain unfinished."
coverage['learning']['campaignIntegration'] = coverage['opening']['runtime']
write(coverage_path, coverage, True)
route_path = 'docs/complete-game/route-plan.json'
route = json.loads((ROOT / route_path).read_text())
before = route['counts'].copy()
world = next(w for w in route['worlds'] if w['id'] == 'bedouin_camp')
world['herdsNormalEvidence'] = list(records.values())
world['herdsNormalProfiles'] = profiles
world['normalProfiles'] = {p: 'Welcome and Herds recorded' if p in records else 'Welcome recorded; Herds pending' for p in profiles}
for s in route['storyDependencies']:
    if s['id'] in ['bedouin_camp:herds:story', 'bedouin_camp:herds:trial']:
        s['normalBrowserEvidence'] = list(records.values())
        s['normalProfiles'] = profiles
assert route['counts'] == before
write(route_path, route, True)
print(json.dumps({'normalProfiles': profiles, 'sameRuntimeAndDriverHashes': True, 'priorJourneysAndFourPagesRetained': True, 'releaseReady': False}))

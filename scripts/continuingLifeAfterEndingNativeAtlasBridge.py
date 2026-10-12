"""Reuse the frozen pixel recipe only after its existing genuine ending-parent validator passes."""
import hashlib, importlib.util, json, os, re, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sha = lambda b: hashlib.sha256(b).hexdigest()

def verify_pixel_rows(before, after, stride, rows):
    assert isinstance(stride, int) and stride > 0
    assert len(before) == 286 * stride and len(after) == 292 * stride
    assert after[:len(before)] == before
    assert len(rows) == 6
    for i, row in enumerate(rows):
        assert 0 <= row['sourceRow'] < 286
        assert after[(286+i)*stride:(287+i)*stride] == before[row['sourceRow']*stride:(row['sourceRow']+1)*stride]
    return {'originalPrefixRows':286, 'originalPrefixPixelsExact':True,
            'originalPrefixPixelSHA256':sha(before),
            'canonicalPixelRows':[{'id':r['id'],'sourceID':r['sourceID'],'sourceRow':r['sourceRow'],
                                  'pixelSHA256':sha(before[r['sourceRow']*stride:(r['sourceRow']+1)*stride])} for r in rows]}

def main():
    assert os.environ.get('CONTINUING_LIFE_AFTER_ENDING_NATIVE_ATLAS_ROOT_RUN') == '1'
    assert os.environ.get('CONTINUING_LIFE_AFTER_ENDING_ROOT_ATLAS') == '1'
    assert len(sys.argv) == 3
    request, digest = sys.argv[1:]
    assert re.fullmatch(r'[a-f0-9]{64}', digest)
    child = subprocess.run(['/usr/local/bin/node',str(ROOT/'scripts/continuingLifeAfterEndingNativeAtlasRoot.mjs'),
                            '--admit-only',request,digest],cwd=ROOT,capture_output=True,text=True,check=True)
    assert len(child.stdout) <= 65536
    descriptor = json.loads(child.stdout)
    recipe = descriptor['materializer']; path = ROOT/recipe['path']
    assert sha(path.read_bytes()) == recipe['sha256']
    spec = importlib.util.spec_from_file_location('exact_frozen_after_ending_atlas',path)
    module = importlib.util.module_from_spec(spec); spec.loader.exec_module(module)
    receipt = module.materialize_actual_292(ROOT,descriptor,descriptor['name'])
    # A separate actual image proof is required for the future native index/driver.
    from PIL import Image
    old = ROOT/descriptor['actual286Atlas']['path']; new = ROOT/receipt['path']
    assert sha(old.read_bytes()) == descriptor['actual286Atlas']['sha256']
    assert sha(new.read_bytes()) == receipt['sha256']
    before = Image.open(old).convert('RGBA'); after = Image.open(new).convert('RGBA')
    assert before.size == (256,6864) and after.size == (256,7008)
    pixels = verify_pixel_rows(before.tobytes(),after.tobytes(),256*24*4,receipt['canonicalAddedRows'])
    proofdir = ROOT/descriptor['proofDirectory']; assert not proofdir.exists(); proofdir.mkdir(parents=True)
    asset = {'file':receipt['path'],'path':'assets/opening/people-cohort-292-after-ending-life.png',
             'sha256':receipt['sha256'],'bytes':new.stat().st_size,'width':256,'height':7008,
             'frameWidth':16,'frameHeight':24,'columns':16,'rowCount':292,'rows':receipt['rows']}
    result = {'schemaVersion':1,'artifactOnly':True,'sourceOnly':True,'actual292AtlasMaterialized':True,
              'actualArtifactChildPID':os.getpid(),'baseEdition':'palaceEnding300','edition':'continuingLifeAfterEnding304',
              'sourcePackage':descriptor['nativeAtlasSourceReady'],'afterEndingReady':descriptor['afterEndingReady'],
              'afterEndingProposal':descriptor['afterEndingProposal'],'afterEndingGraph':descriptor['afterEndingGraph'],
              'genuineParentDescriptor':descriptor['parentDescriptor'],'parentIndex':descriptor['parentIndex'],
              'parentCohort':descriptor['parentCohort'],'parentAtlas':descriptor['actual286Atlas'],
              'materializer':recipe,'materializerReceipt':{'path':str((ROOT/descriptor['outputDirectory']/'atlas-materialisation.json').relative_to(ROOT)),
                'sha256':sha((ROOT/descriptor['outputDirectory']/'atlas-materialisation.json').read_bytes())},
              'asset':asset,'priorRawFileUnchanged':True,**pixels,'actualNewEditionCompiled':False,
              'actualNewEditionWhole':False,'actualPlayerAcceptance':False,'qualifiedNativeHumanOwnerAcceptance':'pending','published':False}
    proof = proofdir/'atlas-pixel-proof.json'
    with proof.open('x') as file: json.dump(result,file,indent=2); file.write('\n')
    print(json.dumps({'proof':{'path':str(proof.relative_to(ROOT)),'sha256':sha(proof.read_bytes())},
                      'asset':asset,'actual292AtlasMaterialized':True,'originalPrefixRows':286,
                      'originalPrefixPixelsExact':True,'actualNewEditionCompiled':False,'actualPlayerAcceptance':False,'published':False}))

if __name__ == '__main__': main()

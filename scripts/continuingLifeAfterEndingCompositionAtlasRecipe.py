"""Future Root recipe only. No image is read or created unless the exact actual286 parent is supplied."""
import os,json,hashlib
from pathlib import Path

def materialize_actual_292(root, descriptor, name):
    assert os.environ.get('CONTINUING_LIFE_AFTER_ENDING_ROOT_ATLAS')=='1', 'Root must explicitly execute future atlas materialisation'
    assert name and all(c.isalnum() or c in '-_' for c in name)
    root=Path(root).resolve()
    assert descriptor.get('actualGenuineEndingParent') is True and descriptor.get('actualEndingFiniteHost') is True
    assert descriptor.get('baseEdition')=='palaceEnding300'
    for flag in ['fixture','sourceOnly','sourceFixture','sourceFixtureOnly','predecessorFixture']:
        assert descriptor.get(flag) is not True
    proof_path=root/'.local/continuingLifeAfterEndingComposition/source-graph-proof-v4.json'
    proof=json.loads(proof_path.read_text());rows=proof['baseCastRows'];assert len(rows)==286 and len(set(rows))==286
    parent=descriptor['actual286Atlas'];assert parent['rowCount']==286 and parent['rows']==rows
    source=(root/parent['path']).resolve();assert source.is_relative_to(root/'.local') and source.is_file() and not source.is_symlink()
    before=source.read_bytes();assert hashlib.sha256(before).hexdigest()==parent['sha256']
    # Preserve actual parent raw bytes on disk and every prior RGBA pixel in the new separate file.
    from PIL import Image
    base=Image.open(source).convert('RGBA');assert base.size==(256,6864)
    proposal=json.loads((root/'.local/continuingLifeAfterEndingComposition/proposal.json').read_text());added=proposal['futureAtlas']['appendedRows']
    outdir=root/'.local/continuingLifeAfterEndingComposition/root-atlas'/name;assert not outdir.exists();outdir.mkdir(parents=True)
    image=Image.new('RGBA',(256,7008));image.paste(base,(0,0))
    for i,r in enumerate(added):
        assert rows[r['sourceRow']]==r['sourceID']
        image.paste(base.crop((0,r['sourceRow']*24,256,(r['sourceRow']+1)*24)),(0,(286+i)*24))
    assert image.crop((0,0,256,6864)).tobytes()==base.tobytes()
    out=outdir/'people-cohort-292-after-ending-life.png';image.save(out)
    decoded=Image.open(out).convert('RGBA');assert decoded.crop((0,0,256,6864)).tobytes()==base.tobytes()
    for i,r in enumerate(added):assert decoded.crop((0,(286+i)*24,256,(287+i)*24)).tobytes()==base.crop((0,r['sourceRow']*24,256,(r['sourceRow']+1)*24)).tobytes()
    assert source.read_bytes()==before
    receipt={'schemaVersion':1,'sourceOnly':True,'baseEdition':'palaceEnding300','edition':'continuingLifeAfterEnding304','actualBaseAtlas':parent,'rowCount':292,'rows':rows+[r['id'] for r in added],'width':256,'height':7008,'frameWidth':16,'frameHeight':24,'columns':16,'path':str(out.relative_to(root)),'sha256':hashlib.sha256(out.read_bytes()).hexdigest(),'priorRawFileUnchanged':True,'prior286PixelSHA256':hashlib.sha256(base.tobytes()).hexdigest(),'earlier286PixelsExact':True,'canonicalAddedRows':added,'actualPlayerAcceptance':False,'qualifiedNativeHumanOwnerAcceptance':'pending','published':False}
    with (outdir/'atlas-materialisation.json').open('x') as f:json.dump(receipt,f,indent=2);f.write('\n')
    return receipt

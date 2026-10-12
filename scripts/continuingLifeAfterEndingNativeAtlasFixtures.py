"""Tiny synthetic row bytes only. Never creates an image or calls a materializer."""
import importlib.util,json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('atlas_bridge',root/'scripts/continuingLifeAfterEndingNativeAtlasBridge.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
proposal=json.loads((root/'.local/continuingLifeAfterEndingComposition/proposal-v2.json').read_text());rows=proposal['futureAtlas']['appendedRows']
stride=8; before=bytes((i*29+j*7)%256 for i in range(286) for j in range(stride))
after=before+b''.join(before[r['sourceRow']*stride:(r['sourceRow']+1)*stride] for r in rows)
proof=m.verify_pixel_rows(before,after,stride,rows);assert proof['originalPrefixRows']==286 and proof['originalPrefixPixelsExact'];assert len(proof['canonicalPixelRows'])==6;cases=1
for candidate in [bytes([after[0]^1])+after[1:],after[:-1],after[:286*stride]+after[287*stride:288*stride]+after[286*stride:287*stride]+after[288*stride:]]:
    try:m.verify_pixel_rows(before,candidate,stride,rows)
    except AssertionError:cases+=1
    else:raise AssertionError('Changed prefix, geometry or canonical order accepted')
print(json.dumps({'sourceOnly':True,'syntheticByteFixtureOnly':True,'cases':cases,'fixtureRowStride':stride,
                  'fixtureBytes':len(before)+len(after),'actualImageWrites':0,'actualAtlasMaterialized':False,
                  'actualPlayerAcceptance':False,'published':False}))

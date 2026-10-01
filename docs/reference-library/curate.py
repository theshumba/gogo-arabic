#!/usr/bin/env python3
"""Build the selected catalogue from the explicit, visually reviewed selection."""
import hashlib, json
from pathlib import Path
from PIL import Image
HERE=Path(__file__).resolve().parent
rows=json.loads((HERE/'candidates.json').read_text())
selection=json.loads((HERE/'selection.json').read_text())
chosen=[];seen=set()
for r in rows:
    s=selection.get(r['id'])
    if not s or not s['include']:continue
    im=Image.open(HERE/r['file']);im.load()
    assert im.size==(r['width'],r['height']),r['id']
    assert hashlib.sha256((HERE/r['file']).read_bytes()).hexdigest()==r['sha256'],r['id']
    assert r['pixel_sha256'] not in seen, f"Repeated picture: {r['id']}"
    seen.add(r['pixel_sha256'])
    chosen.append({**r,'tags':s['tags'],'caption':' · '.join(s['tags']),'tag_basis':'Visual inspection of source screenshot'})
assert len(chosen)==500,f'Expected 500, found {len(chosen)}'
assert len(set(r['source_image'] for r in chosen))==500
out={'version':1,'collected':'2026-10-01','count':500,'games':len(set(r['app_id'] for r in chosen)),'purpose':'Local visual references. Not model training, not licensed game assets. Inclusion is not owner approval.','images':chosen}
(HERE/'catalog.json').write_text(json.dumps(out,indent=2)+'\n')
print(f"Catalogue: {len(chosen)} unique, decoded full-size pictures; {out['games']} games and expansions.")
print('Scene tags:',len(set(t for r in chosen for t in r['tags'])))
print('Selected media MB:',round(sum((HERE/r['file']).stat().st_size+(HERE/r['thumbnail']).stat().st_size for r in chosen)/1e6,1))

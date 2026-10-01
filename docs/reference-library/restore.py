#!/usr/bin/env python3
"""Restore only the selected reference media using recorded URLs and hashes."""
import hashlib,io,json,urllib.request
from pathlib import Path
from PIL import Image
HERE=Path(__file__).resolve().parent
for e in json.loads((HERE/'catalog.json').read_text())['images']:
 dest=HERE/e['file'];dest.parent.mkdir(exist_ok=True)
 if not dest.exists():
  with urllib.request.urlopen(e['source_image'],timeout=40) as r:data=r.read()
  if hashlib.sha256(data).hexdigest()!=e['sha256']:raise RuntimeError(f"Source changed: {e['id']}; review it before replacing")
  Image.open(io.BytesIO(data)).verify();dest.write_bytes(data)
 if hashlib.sha256(dest.read_bytes()).hexdigest()!=e['sha256']:raise RuntimeError(f"File changed: {e['id']}")
 thumb=HERE/e['thumbnail']
 if not thumb.exists():
  im=Image.open(dest);im.thumbnail((520,340));im.convert('RGB').save(thumb,quality=85)
print('All 500 selected reference pictures and thumbnails are present.')

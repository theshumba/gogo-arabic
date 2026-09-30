"""Download only the three researched CC0 files, with provenance and checksums."""
import hashlib, io, json, urllib.request, zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
ITEMS = [
    ('https://opengameart.org/sites/default/files/Water16x16.png',
     'art/research-2026-10-01/Water16x16.png',
     'https://opengameart.org/content/water16x16', 'GrumpyDiamond'),
    ('https://opengameart.org/sites/default/files/water_00_strip4.png',
     'art/research-2026-10-01/water_00_strip4.png',
     'https://opengameart.org/content/animated-water-platformer-16x16', 'InThePixel'),
    ('https://kenney.nl/media/pages/assets/rpg-audio/8e99002d76-1677590336/kenney_rpg-audio.zip',
     'audio/sfx/kenney/rpg-audio/kenney_rpg-audio.zip',
     'https://kenney.nl/assets/rpg-audio', 'Kenney'),
]
records = []
for url, rel, page, author in ITEMS:
    dest = ROOT / 'asset-library' / rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    data = dest.read_bytes() if dest.exists() else urllib.request.urlopen(url, timeout=45).read()
    dest.write_bytes(data)
    record = dict(url=url, path='asset-library/'+rel, source=page, author=author,
                  licence='CC0', checked='2026-10-01', bytes=len(data),
                  sha256=hashlib.sha256(data).hexdigest())
    if rel.endswith('.zip'):
        with zipfile.ZipFile(io.BytesIO(data)) as archive:
            for item in archive.infolist():
                path = Path(item.filename)
                if path.is_absolute() or '..' in path.parts:
                    raise ValueError('Unsafe archive path')
            archive.extractall(dest.parent)
            record['audio_files'] = sum(x.filename.endswith(('.ogg','.wav','.mp3')) for x in archive.infolist())
    (dest.parent / (dest.stem+'-SOURCE.json')).write_text(json.dumps(record,indent=2)+'\n')
    records.append(record)
    print(rel, len(data), 'bytes')
(HERE/'downloads.json').write_text(json.dumps(records,indent=2)+'\n')

"""Rebuild the local library and its Desktop launcher, no network or paid services."""
from pathlib import Path
import subprocess,sys,html
HERE=Path(__file__).resolve().parent
for script in ('build_originals.py','scenes.py','inventory.py'):subprocess.run([sys.executable,str(HERE/script)],check=True)
(HERE/'index.html').write_text((HERE/'viewer.html').read_text())
uri=(HERE/'index.html').as_uri()
launcher=Path.home()/'Desktop/Go-Go Arabic - The Whole Library.html'
launcher.write_text(f'<!doctype html><html lang="en"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url={html.escape(uri)}"><title>Go-Go Arabic library</title><p><a href="{html.escape(uri)}">Open the full Go-Go Arabic library</a></p></html>')
print('Saved Desktop launcher:',launcher)

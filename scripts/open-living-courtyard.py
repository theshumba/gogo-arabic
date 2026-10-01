"""Rebuild local art, start or reuse a project preview, and open the playable chapter."""
from pathlib import Path
import subprocess, sys, time, urllib.request, socket, shutil
ROOT=Path(__file__).resolve().parents[1]
subprocess.run([sys.executable,str(ROOT/'scripts/build-living-courtyard.py')],cwd=ROOT,check=True)
def ours(port):
    try:
        with urllib.request.urlopen(f'http://127.0.0.1:{port}/courtyard.html',timeout=1) as response:
            return 'Go-Go Arabic · The bakery courtyard' in response.read().decode()
    except Exception:return False
port=None
for candidate in range(3141,3150):
    if ours(candidate):port=candidate;break
    with socket.socket() as probe:
        try:probe.bind(('127.0.0.1',candidate));port=candidate;break
        except OSError:continue
if port is None:raise SystemExit('The local preview ports are busy. Close an older preview and reopen this launcher.')
if not ours(port):
    node=shutil.which('node')
    if not node:raise SystemExit('Node could not be found. This project needs its existing Node installation.')
    log=open('/tmp/gogo-living-courtyard.log','a')
    subprocess.Popen([node,str(ROOT/'node_modules/vite/bin/vite.js'),'--host','127.0.0.1','--port',str(port),'--strictPort'],cwd=ROOT,stdout=log,stderr=log,start_new_session=True)
    for _ in range(60):
        if ours(port):break
        time.sleep(.25)
    else:raise SystemExit('The courtyard preview did not start. Details are in /tmp/gogo-living-courtyard.log.')
url=f'http://127.0.0.1:{port}/courtyard.html'
subprocess.run(['open','-a','Google Chrome',url],check=True)
print('Opened the bakery courtyard. Progress saves on this device.')

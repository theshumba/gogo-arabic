"""Owned local persistence helper: OS lock, immutable records, fsync and atomic manifest publication.
No listener, credentials, external service, file deletion or replacement of earlier records.
"""
import sys,os,json,time,hashlib,uuid,fcntl,select,re
from pathlib import Path
DIRECTORY=Path(sys.argv[1]);BINDING=json.loads(sys.argv[2]);MODE=sys.argv[3]
ARCHIVE_ROOT=DIRECTORY
while ARCHIVE_ROOT.name!='cloudDurableRepository' and ARCHIVE_ROOT.parent!=ARCHIVE_ROOT:ARCHIVE_ROOT=ARCHIVE_ROOT.parent
if ARCHIVE_ROOT.name!='cloudDurableRepository':raise ValueError('Owned private archive root is required')
LOGICAL=16*1024*1024;PHYSICAL=BINDING['archiveBytes'];ROOT_PHYSICAL=128*1024*1024;FILES=BINDING['files'];DEADLINE=15
os.umask(0o077)
if not 1024<=PHYSICAL<=64*1024*1024 or not 4<=FILES<=512:raise ValueError('Invalid explicit retained archive limits')
sha=lambda b:hashlib.sha256(b).hexdigest()
encode=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'),allow_nan=False).encode('utf-8')
def output(x):sys.stdout.buffer.write(encode(x)+b'\n');sys.stdout.buffer.flush()
def sync_directory():
 fd=os.open(DIRECTORY,os.O_RDONLY)
 try:os.fsync(fd)
 finally:os.close(fd)
def total_bytes(root):
 total=0;count=0
 for p in root.rglob('*'):
  if p.is_symlink():raise ValueError('Private repository cannot contain symbolic links')
  if p.is_file():total+=p.stat().st_size;count+=1
 return total,count
def bounds(add_bytes=0,add_files=0):
 size,count=total_bytes(DIRECTORY)
 if size+add_bytes>PHYSICAL or count+add_files>FILES:raise ValueError('Immutable local repository is full; previous rows are retained')
 if total_bytes(ARCHIVE_ROOT)[0]+add_bytes>ROOT_PHYSICAL:raise ValueError('Private source evidence exceeds its finite disk budget')
def immutable(prefix,data,sequence):
 name=f'{prefix}-{sequence:08d}-{uuid.uuid4().hex}-{sha(data)}.json';pending=DIRECTORY/(name+'.pending');final=DIRECTORY/name
 bounds(len(data),1)
 with pending.open('xb') as f:f.write(data);f.flush();os.fsync(f.fileno())
 os.rename(pending,final);sync_directory();return name

def load():
 heads=[];rejected=[];previous=None;accounts={}
 for p in sorted(DIRECTORY.glob('manifest-*.json')):
  data=p.read_bytes()
  try:
   x=json.loads(data)
   if p.name!=f'manifest-{x.get("sequence",0):08d}-{x.get("transactionID","")}-{sha(data)}.json':raise ValueError('Manifest filename checksum mismatch')
   if x.get('format')!='cloudDurableRepository-manifest' or x.get('version')!=1 or x.get('sequence')!=len(heads)+1 or x.get('previousHash')!=previous:raise ValueError('Manifest chain mismatch')
   if set(x)!=set(['format','version','sequence','previousHash','accounts','changedAccount','transactionID']) or not re.fullmatch('[a-f0-9]{32}',x['transactionID']):raise ValueError('Manifest fields')
   if not isinstance(x.get('accounts'),dict) or len(x['accounts'])>2 or not set(accounts).issubset(x['accounts']) or x['changedAccount'] not in x['accounts']:raise ValueError('Account bound or retained account lost')
   if any(x['accounts'][a]!=e for a,e in accounts.items() if a!=x['changedAccount']):raise ValueError('An unrelated account record changed')
   for account,entry in x['accounts'].items():
    if not re.fullmatch('[a-f0-9]{24}',account) or set(entry)!=set(['record','sha256']):raise ValueError('Account or record binding')
    if not re.fullmatch(r'record-\d{8}-[a-f0-9]{32}-[a-f0-9]{64}\.json',entry['record']):raise ValueError('Immutable record name')
    b=(DIRECTORY/entry['record']).read_bytes()
    if sha(b)!=entry['sha256'] or json.loads(b).get('account')!=account:raise ValueError('Durable record checksum/account mismatch')
   heads.append({'file':p.name,'sha256':sha(data),'sequence':x['sequence'],'account':x['changedAccount'],'transactionID':x['transactionID']});previous=sha(data);accounts=x['accounts']
  except Exception as e:rejected.append({'file':p.name,'reason':str(e)})
 if rejected:raise ValueError('An immutable committed manifest is corrupt; preserve and repair explicitly')
 rows={a:json.loads((DIRECTORY/e['record']).read_bytes()) for a,e in accounts.items()}
 if len(encode(list(rows.values())))>LOGICAL:raise ValueError('Current shared account vault exceeds 16 MiB')
 return heads,accounts,rows

def read_command():
 end=time.monotonic()+DEADLINE;data=bytearray()
 while time.monotonic()<end:
  if not select.select([sys.stdin],[],[],max(0,end-time.monotonic()))[0]:break
  part=os.read(sys.stdin.fileno(),65536)
  if not part:raise EOFError('Caller stopped before durable commit')
  data.extend(part)
  if len(data)>LOGICAL+65536:raise ValueError('Bounded transaction frame exceeded')
  if b'\n' in data:return json.loads(bytes(data).split(b'\n',1)[0])
 raise TimeoutError('The bounded local transaction lease expired')

try:
 DIRECTORY.mkdir(parents=True,exist_ok=True)
 if DIRECTORY.is_symlink():raise ValueError('Private repository directory cannot be a symbolic link')
 lock_path=DIRECTORY/'repository.lock'
 fd=os.open(lock_path,os.O_RDWR|os.O_CREAT|getattr(os,'O_NOFOLLOW',0),0o600)
 budget_fd=os.open(ARCHIVE_ROOT/'archive-budget.lock',os.O_RDWR|os.O_CREAT|getattr(os,'O_NOFOLLOW',0),0o600)
 with os.fdopen(budget_fd,'a+b') as budget,os.fdopen(fd,'a+b') as lock:
  end=time.monotonic()+DEADLINE
  for held in [budget,lock]:
   while True:
    try:fcntl.flock(held.fileno(),fcntl.LOCK_EX|fcntl.LOCK_NB);break
    except BlockingIOError:
     if time.monotonic()>=end:raise TimeoutError('Durable local CAS lock deadline exceeded')
     time.sleep(.01)
  binding_file=DIRECTORY/'binding.json'
  if binding_file.exists():
   if json.loads(binding_file.read_bytes())!=BINDING:raise ValueError('The repository source/account binding differs; explicit migration required')
  else:
   data=encode(BINDING);bounds(len(data),1)
   pending=DIRECTORY/('binding-'+uuid.uuid4().hex+'.pending')
   with pending.open('xb') as f:f.write(data);f.flush();os.fsync(f.fileno())
   os.rename(pending,binding_file);sync_directory()
  bounds();heads,accounts,rows=load()
  output({'type':'locked','heads':heads,'rows':rows,'pendingFiles':[p.name for p in DIRECTORY.glob('*.pending')],'leaseSeconds':DEADLINE,'diskBytes':total_bytes(DIRECTORY)[0]})
  if MODE=='inspect':sys.exit(0)
  command=read_command()
  if command.get('type')=='abort':output({'type':'released','committed':False});sys.exit(0)
  if command.get('type')!='commit' or set(command)!=set(['type','account','row','fault']):raise ValueError('Invalid bounded transaction command')
  account=command['account'];row=command['row'];fault=command['fault']
  if not re.fullmatch('[a-f0-9]{24}',account) or row.get('account')!=account:raise ValueError('Wrong immutable account binding')
  if fault not in [None,'after-record-sync','after-manifest-sync','after-publish-before-reply']:raise ValueError('Unknown owned interruption fixture')
  new_rows=dict(rows);new_rows[account]=row
  if len(new_rows)>2 or len(encode(list(new_rows.values())))>LOGICAL:raise ValueError('Shared account/whole-snapshot bound exceeded')
  sequence=len(heads)+1;row_bytes=encode(row);record=immutable('record',row_bytes,sequence)
  if fault=='after-record-sync':os._exit(90)
  manifest={'format':'cloudDurableRepository-manifest','version':1,'sequence':sequence,'previousHash':heads[-1]['sha256'] if heads else None,'accounts':dict(accounts),'changedAccount':account,'transactionID':uuid.uuid4().hex}
  manifest['accounts'][account]={'record':record,'sha256':sha(row_bytes)};data=encode(manifest)
  name=f'manifest-{sequence:08d}-{manifest["transactionID"]}-{sha(data)}.json';pending=DIRECTORY/(name+'.pending');final=DIRECTORY/name;bounds(len(data),1)
  with pending.open('xb') as f:f.write(data);f.flush();os.fsync(f.fileno())
  if fault=='after-manifest-sync':os._exit(91)
  os.rename(pending,final);sync_directory()
  if fault=='after-publish-before-reply':os._exit(92)
  output({'type':'committed','sequence':sequence,'manifest':name,'manifestSHA256':sha(data),'record':record,'recordSHA256':sha(row_bytes),'diskBytes':total_bytes(DIRECTORY)[0]})
except Exception as e:
 output({'type':'error','message':str(e)});sys.exit(1)

# Included verbatim by the owned generated disk helper. Existing lock/archive/row algorithms stay intact.
BINDING_KEYS={'format','version','allowedSourceCohorts','logicalBytes','archiveBytes','accounts','slots','files','leaseMs'}
def validate_base(v):
 if not isinstance(v,dict) or set(v)!=BINDING_KEYS or v['format']!='cloudDurableRepository-binding' or v['version']!=1 or v['logicalBytes']!=LOGICAL or v['accounts']!=2 or v['slots']!=3 or v['leaseMs']!=15000 or not 1024<=v['archiveBytes']<=64*1024*1024 or not 4<=v['files']<=512:raise ValueError('Unknown or changed immutable base binding')
 a=v['allowedSourceCohorts']
 if not isinstance(a,list) or not 1<=len(a)<=2 or a!=sorted(set(a)) or any(not isinstance(x,str) or not re.fullmatch('[a-f0-9]{64}',x) for x in a):raise ValueError('Invalid bounded source binding')
 return v
def validate_descriptor(v,heads,accounts):
 if not isinstance(v,dict) or set(v)!=set(['format','version','previousSHA256','originFile','baseBinding','targetBinding','progressSchema','anchor']) or v['format']!='gogo-durable-progress-binding' or v['version']!=2:raise ValueError('Unknown durable progress descriptor')
 old=validate_base(v['baseBinding']);new=validate_base(v['targetBinding'])
 if v['progressSchema']!=PROGRESS_SCHEMA or any(new[k]!=old[k] for k in BINDING_KEYS-{'allowedSourceCohorts'}) or new['allowedSourceCohorts']!=sorted(set(old['allowedSourceCohorts']+[PROGRESS_SCHEMA['registrySHA256']])) or PROGRESS_SCHEMA['registrySHA256'] in old['allowedSourceCohorts']:raise ValueError('Changed schema, source binding or immutable quota')
 if not re.fullmatch('[a-f0-9]{64}',v['previousSHA256']) or v['originFile']!='binding-origin-'+v['previousSHA256']+'.json':raise ValueError('Invalid retained origin binding')
 origin=(DIRECTORY/v['originFile']).read_bytes()
 if sha(origin)!=v['previousSHA256'] or json.loads(origin)!=old:raise ValueError('Retained original binding differs')
 anchor=v['anchor']
 if not isinstance(anchor,dict) or set(anchor)!=set(['sequence','sha256','accounts']) or not isinstance(anchor['sequence'],int) or anchor['sequence']<1 or anchor['sequence']>len(heads):raise ValueError('Invalid migration anchor')
 head=heads[anchor['sequence']-1]
 if head['sha256']!=anchor['sha256'] or json.loads((DIRECTORY/head['file']).read_bytes())['accounts']!=anchor['accounts']:raise ValueError('Retained complete-save migration anchor differs')
 descriptor=DIRECTORY/('binding-schema-'+sha(encode(v))+'.json')
 if not descriptor.exists() or descriptor.read_bytes()!=encode(v):raise ValueError('Immutable published binding descriptor differs')
 return v
def migrate_binding(binding_file,heads,accounts,rows,current):
 output({'type':'locked','heads':heads,'rows':rows,'accounts':accounts,'existingBinding':current,'existingBindingSHA256':sha(binding_file.read_bytes()),'pendingFiles':[p.name for p in DIRECTORY.glob('*.pending')]})
 command=read_command()
 if command.get('type')=='abort':output({'type':'released','committed':False});return
 if set(command)!=set(['type','binding','expectedSHA256','expectedHeadSHA256','fault']) or command['type']!='migrate' or command['expectedSHA256']!=sha(binding_file.read_bytes()) or command['expectedHeadSHA256']!=(heads[-1]['sha256'] if heads else None):raise ValueError('Migration CAS base changed')
 if current.get('version')==2:raise ValueError('Already migrated descriptor cannot be replaced')
 raw=binding_file.read_bytes();old=validate_base(current);next=command['binding'];origin=DIRECTORY/('binding-origin-'+sha(raw)+'.json');fault=command['fault']
 if fault not in [None,'after-origin-sync','after-binding-sync','after-publish-before-reply']:raise ValueError('Unknown binding interruption fixture')
 if origin.exists():
  if origin.read_bytes()!=raw:raise ValueError('Immutable original binding changed')
 else:bounds(len(raw),1);os.link(binding_file,origin);sync_directory()
 if fault=='after-origin-sync':os._exit(93)
 # Validate every exact descriptor field/anchor before publishing, using one retained immutable candidate.
 if next.get('previousSHA256')!=sha(raw) or next.get('baseBinding')!=old:raise ValueError('Exact original binding required')
 data=encode(next);descriptor=DIRECTORY/('binding-schema-'+sha(data)+'.json')
 if descriptor.exists():
  if descriptor.read_bytes()!=data:raise ValueError('Immutable new descriptor changed')
 else:
  bounds(len(data),1)
  with descriptor.open('xb') as f:f.write(data);f.flush();os.fsync(f.fileno())
  sync_directory()
 validate_descriptor(next,heads,accounts)
 if fault=='after-binding-sync':os._exit(94)
 pending=DIRECTORY/('binding-publication-'+uuid.uuid4().hex+'.pending');bounds(len(data),1);os.link(descriptor,pending)
 # Only the fixed control filename changes. Both original and new binding bytes remain immutable links.
 os.rename(pending,binding_file);sync_directory()
 if fault=='after-publish-before-reply':os._exit(95)
 output({'type':'migrated','binding':next,'bindingSHA256':sha(data),'originSHA256':sha(raw),'recordsUnchanged':True})

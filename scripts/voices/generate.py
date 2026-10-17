#!/usr/bin/env python3
"""Generate resumable v4 clips from the catalogue, using only existing account credits.
Pass ELEVENLABS_API_KEYS as a JSON array through the process environment. Never writes keys.
"""
import base64, hashlib, json, os, pathlib, re, subprocess, time, urllib.request, urllib.error
ROOT = pathlib.Path(__file__).resolve().parents[2]
os.chdir(ROOT)
QUEUE = json.loads(pathlib.Path(os.environ.get('VOICE_QUEUE', '.local/elevenlabs-v4/queue.json')).read_text())
OUT = pathlib.Path('public/assets/voices/v4')
REGISTRY = pathlib.Path(os.environ.get('VOICE_REGISTRY', 'src/data/opening/elevenV4Audio.json'))
REPORT = pathlib.Path(os.environ.get('VOICE_REPORT', '.local/elevenlabs-v4/run.json'))
keys = json.loads(os.environ['ELEVENLABS_API_KEYS'])
registry = json.loads(REGISTRY.read_text()) if REGISTRY.exists() else {'model':'eleven_v4','nativeReviewed':False,'clips':{},'lookups':{},'replacements':{}}
run = {'model':'eleven_v4','started':time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),'accounts':[], 'errors':[]}

def request(key, endpoint, payload=None):
    headers={'xi-api-key':key}
    if payload is not None: headers['Content-Type']='application/json'
    req=urllib.request.Request('https://api.elevenlabs.io/v1/'+endpoint, headers=headers, data=json.dumps(payload).encode() if payload is not None else None)
    return urllib.request.urlopen(req, timeout=180)

def balance(i):
    with request(keys[i], 'user/subscription') as res: data=json.load(res)
    return {'slot':i+1,'tier':data.get('tier'),'used':data['character_count'],'limit':data['character_limit'],'remaining':max(0,data['character_limit']-data['character_count'])}

def save():
    REGISTRY.write_text(json.dumps(registry,ensure_ascii=False,indent=2)+'\n')
    run['generatedTotal']=len(registry['clips'])
    REPORT.write_text(json.dumps(run,ensure_ascii=False,indent=2)+'\n')

for i,key in enumerate(keys):
    with request(key,'models') as res: models=json.load(res)
    if not any(m['model_id']=='eleven_v4' and m.get('can_do_text_to_speech') for m in models): raise RuntimeError(f'Key slot {i+1} has no Eleven v4 access')
    run['accounts'].append(balance(i))
print(json.dumps({'startBalances':run['accounts']}),flush=True)
OUT.mkdir(parents=True,exist_ok=True)
pending=[j for j in QUEUE['jobs'] if j['id'] not in registry['clips']]
while pending:
    eligible=[(j,i) for j in pending for i,b in enumerate(run['accounts']) if b['remaining']>=len(j['text'])]
    if not eligible: break
    job=eligible[0][0]
    i=max((i for j,i in eligible if j is job),key=lambda n:run['accounts'][n]['remaining'])
    batch=[]; length=0; budget=min(1000,run['accounts'][i]['remaining'])
    for candidate in pending:
        if (candidate['voiceId'],candidate['language'],candidate['priority']) != (job['voiceId'],job['language'],job['priority']): continue
        extra=len(candidate['text'])+(2 if batch else 0)
        if length+extra>budget: continue
        batch.append(candidate); length+=extra
    text='\n\n'.join(j['text'] for j in batch)
    payload={'text':text,'model_id':'eleven_v4','language_code':job['language']}
    batch_id=hashlib.sha256(text.encode()+job['voiceId'].encode()).hexdigest()[:24]
    cache=pathlib.Path('.local/elevenlabs-v4')/(batch_id+'.json')
    try:
        if cache.exists():
            response=json.loads(cache.read_text())
        else:
            with request(keys[i],f"text-to-speech/{job['voiceId']}/with-timestamps?output_format=mp3_44100_128",payload) as res:
                response=json.load(res)
                charged=int(res.headers.get('character-cost',length))
            cache.write_text(json.dumps(response))
            run['accounts'][i]['remaining']-=charged
            run['accounts'][i]['used']+=charged
        audio=base64.b64decode(response['audio_base64'])
        alignment=response.get('alignment')
        if not alignment or ''.join(alignment['characters'])!=text: raise RuntimeError('Original-text alignment does not match the batch')
        starts=alignment['character_start_times_seconds']; ends=alignment['character_end_times_seconds']
        if len(starts)!=len(text) or len(ends)!=len(text): raise RuntimeError('Invalid timing count')
        full=pathlib.Path('.local/elevenlabs-v4')/(batch_id+'.mp3');full.write_bytes(audio)
        cursor=0
        for j in batch:
            first=cursor; last=cursor+len(j['text'])-1
            begin=max(0,starts[first]-0.04)
            end=ends[last]+0.08
            if last+3<len(starts): end=min(end,(ends[last]+starts[last+3])/2)
            if end-begin<0.08: raise RuntimeError('Empty segment timing')
            file=OUT/(j['id']+'.mp3')
            subprocess.run(['ffmpeg','-v','error','-y','-i',str(full),'-ss',str(begin),'-t',str(end-begin),'-codec:a','libmp3lame','-b:a','128k',str(file)],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
            data=file.read_bytes()
            subprocess.run(['ffmpeg','-v','error','-i',str(file),'-f','null','-'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
            if len(data)<1000: raise RuntimeError('Invalid generated clip')
            registry['clips'][j['id']]={'file':str(file.relative_to('public')),'text':j['text'],'language':j['language'],'speaker':j['speaker'],'voiceId':j['voiceId'],'modelId':'eleven_v4','sha256':hashlib.sha256(data).hexdigest(),'bytes':len(data),'sources':j['sources'],'batch':batch_id,'segment':[begin,end],'nativeHumanRecording':False,'review':'pending-native-review'}
            registry['lookups'][j['key']]=j['id']
            for target in j['targets']: registry['replacements'][target]=j['id']
            cursor=last+3
        pending=[j for j in pending if j['id'] not in registry['clips']]
        save()
        print(json.dumps({'generated':len(registry['clips']),'batchClips':len(batch),'speaker':job['speaker'],'language':job['language'],'remaining':[b['remaining'] for b in run['accounts']]}),flush=True)
    except urllib.error.HTTPError as e:
        try: detail=json.loads(e.read()).get('detail',{})
        except Exception: detail={'status':'http_error'}
        status=detail.get('status','') if isinstance(detail,dict) else str(detail)
        run['errors'].append({'job':job['id'],'slot':i+1,'http':e.code,'status':status})
        print(json.dumps({'http':e.code,'status':status,'slot':i+1}),flush=True)
        if status=='quota_exceeded':
            message=detail.get('message','') if isinstance(detail,dict) else str(detail)
            found=re.search(r'([\d,]+)\s+(?:credits?|characters?)\s+remaining',message,re.I)
            remaining=int(found.group(1).replace(',','')) if found else run['accounts'][i]['remaining']//2
            run['accounts'][i]['remaining']=max(0,min(remaining,length-1))
            run['errors'][-1]['message']=message
            save()
        else:
            save()
            raise RuntimeError('Generation stopped on API error; see local run report') from None
    except Exception as e:
        run['errors'].append({'job':job['id'],'slot':i+1,'error':type(e).__name__})
        save()
        raise
for i in range(len(keys)):
    reported=balance(i)
    run['accounts'][i]['reportedRemaining']=reported['remaining']
    run['accounts'][i]['remaining']=min(run['accounts'][i]['remaining'],reported['remaining'])
run['finished']=time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime())
run['pendingJobs']=sum(j['id'] not in registry['clips'] for j in QUEUE['jobs'])
run['reason']='existing credits exhausted or too small for remaining clips' if run['pendingJobs'] else 'catalogue complete'
save()
print(json.dumps({'finished':run}),flush=True)

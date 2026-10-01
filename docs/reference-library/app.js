/* Local reference review. Choices only change after a successful disk save. */
const $ = id => document.getElementById(id);
const LABEL = { unreviewed: 'Not reviewed', yes: 'Yes', no: 'No', favourite: 'Favourite' };
const QUALITIES = ['Placement','Scale','Depth','Colour','Light','Detail','Nature','People','Work','Atmosphere'];
let images = [], review = {images:{}}, filtered = [], page = 0, current = null, queue = [], busy = false, undo = null, noteDirty = false;
const PAGE_SIZE = 36;
const record = id => review.images[id] || {verdict:'unreviewed',note:'',qualities:[]};
const escapeText = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function message(text, error = false) { $('message').textContent = text; $('message').classList.toggle('error',error); $('message').hidden = false; clearTimeout(message.timer); message.timer = setTimeout(() => $('message').hidden=true,error?12000:3500); }
async function request(url, options) { const r = await fetch(url, options); const d = await r.json(); if(!r.ok) throw Error(d.error || 'Could not save'); return d; }
function stats() {
  const values = images.map(e => record(e.id).verdict);
  $('total').textContent = `${images.length} pictures · ${new Set(images.map(e=>e.game)).size} games and expansions`;
  $('progress').textContent = `${values.filter(v=>v!=='unreviewed').length} reviewed · ${values.filter(v=>v==='yes'||v==='favourite').length} kept`;
  $('favCount').textContent = values.filter(v=>v==='favourite').length;
  $('undo').disabled = !undo || busy;
}
function filter(reset=true) {
  const q = $('search').value.trim().toLowerCase(), v=$('verdict').value;
  filtered=images.filter(e=>{
    const r=record(e.id);
    return (!$('game').value||e.game===$('game').value) && (!$('family').value||e.family===$('family').value) && (!$('scene').value||e.tags.includes($('scene').value)) && (!v || (v==='kept'?['yes','favourite'].includes(r.verdict):r.verdict===v)) && (!q || `${e.game} ${e.family} ${e.tags.join(' ')} ${e.caption||''} ${r.note} ${r.qualities.join(' ')}`.toLowerCase().includes(q));
  });
  if(reset)page=0;
  page=Math.max(0,Math.min(page,Math.ceil(filtered.length/PAGE_SIZE)-1));
  render();
}
function render() {
  stats();
  $('results').textContent=`${filtered.length} matching pictures`;
  $('bulk').textContent=`Keep these ${filtered.length} pictures`;
  $('bulk').disabled=!filtered.length||busy;
  $('empty').hidden=!!filtered.length;
  $('start').disabled=!filtered.length;
  $('grid').innerHTML=filtered.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE).map(e=>{
    const v=record(e.id).verdict;
    return `<button class="card" data-id="${e.id}" aria-label="Review ${escapeText(e.game)}, ${escapeText(e.caption || e.tags.join(', '))}"><span class="frame"><img loading="lazy" src="/references/${e.thumbnail}" alt="${escapeText(e.game)}: ${escapeText(e.caption || e.tags.join(', '))}">${v!=='unreviewed'?`<span class="verdict-badge ${v}">${LABEL[v]}</span>`:''}</span><span class="caption"><strong>${escapeText(e.game)}</strong><span class="detail"><span>${escapeText(e.tags.slice(0,3).join(' · '))}</span><span>${e.id}</span></span></span></button>`;
  }).join('');
  $('pageNo').textContent=filtered.length?`Page ${page+1} of ${Math.ceil(filtered.length/PAGE_SIZE)}`:'0 pictures';
  $('back').disabled=page===0; $('more').disabled=(page+1)*PAGE_SIZE>=filtered.length;
}
function setBusy(state) {
  busy=state;
  for(const b of document.querySelectorAll('#review button,#bulk,#undo'))b.disabled=state;
  $('undo').disabled=state||!undo;
  $('note').disabled=state;
}
async function save(updates, keepUndo=true) {
  if(busy)return false;
  setBusy(true); $('saved').textContent='Saving…';
  try {
    const d=await request('/api/references/review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({updates})});
    review=d.review;
    if(keepUndo)undo=d.previous;
    $('saved').textContent='Saved on this Mac';
    return true;
  } catch(e) { $('saved').textContent='Not saved';message(`Your choice was not saved: ${e.message}. Try again.`,true);return false; }
  finally { setBusy(false);stats(); }
}
function currentUpdate(verdict) {
  return {id:current,verdict:verdict||record(current).verdict,note:$('note').value,qualities:[...$('qualities').querySelectorAll('.on')].map(b=>b.textContent)};
}
async function saveDetails() {
  if(!current||!noteDirty)return true;
  const ok=await save([currentUpdate()]);
  if(ok){noteDirty=false;$('detailsStatus').textContent='Note and details saved.';}
  return ok;
}
function show(id) {
  current=id;noteDirty=false;
  const e=images.find(x=>x.id===id),r=record(id);
  $('picture').src=`/references/${e.file}`;$('picture').alt=`${e.game}: ${e.caption || e.tags.join(', ')}`;
  $('imageError').hidden=true;
  $('original').href=`/references/${e.file}`;
  $('gameName').textContent=e.game;$('gameType').textContent=e.family;
  $('sceneName').textContent=e.caption || `${e.width} × ${e.height} · ${e.id}`;
  $('tags').innerHTML=e.tags.map(t=>`<span>${escapeText(t)}</span>`).join('');
  $('source').href=e.source_page;
  $('note').value=r.note;
  $('qualities').innerHTML=QUALITIES.map(q=>`<button class="${r.qualities.includes(q)?'on':''}" aria-pressed="${r.qualities.includes(q)}">${q}</button>`).join('');
  $('detailsStatus').textContent='';$('decision').textContent=LABEL[r.verdict];
  $('position').textContent=`${queue.indexOf(id)+1} of ${queue.length}`;
  $('previous').disabled=queue.indexOf(id)===0;$('next').disabled=queue.indexOf(id)===queue.length-1;
  $('skip').disabled=queue.indexOf(id)===queue.length-1;
  $('review').scrollTop=0;
}
function open(id) {queue=filtered.map(e=>e.id);show(id);$('review').showModal();}
async function navigate(delta) {
  if(busy)return;
  if(!await saveDetails())return;
  const next=queue[queue.indexOf(current)+delta];
  if(next)show(next);
}
async function choose(verdict) {
  if(busy||!current)return;
  const id=current,ok=await save([currentUpdate(verdict)]);
  if(!ok)return;
  noteDirty=false;
  $('decision').textContent=LABEL[verdict];
  const next=queue[queue.indexOf(id)+1];
  if($('auto').checked&&next)show(next);
  else if($('auto').checked&&!next){message('You reached the end of this selection. Your choices are saved.');show(id);}
  else show(id);
}
async function close() {
  if(busy||!await saveDetails())return;
  $('review').close();current=null;filter(false);
}
function fillSelect(id, values) {
  for(const v of [...new Set(values)].sort()){const o=document.createElement('option');o.value=v;o.textContent=v;$(id).append(o);}
}
for(const id of ['game','family','scene','verdict'])$(id).addEventListener('change',()=>filter());
$('search').addEventListener('input',()=>filter());
$('clear').onclick=()=>{for(const id of ['search','game','family','scene','verdict'])$(id).value='';filter();};
$('grid').onclick=e=>{const b=e.target.closest('[data-id]');if(b)open(b.dataset.id);};
$('start').onclick=()=>{const e=filtered.find(e=>record(e.id).verdict==='unreviewed')||filtered[0];if(e)open(e.id);};
$('favourites').onclick=()=>{$('verdict').value='favourite';filter();};
$('back').onclick=()=>{page--;render();$('results').scrollIntoView({block:'start'});};
$('more').onclick=()=>{page++;render();$('results').scrollIntoView({block:'start'});};
$('previous').onclick=()=>navigate(-1);$('next').onclick=()=>navigate(1);$('skip').onclick=()=>navigate(1);
$('close').onclick=close;$('review').addEventListener('cancel',e=>{e.preventDefault();close();});
$('picture').onerror=()=>{$('imageError').hidden=false;};
$('qualities').onclick=e=>{if(e.target.tagName==='BUTTON'&&!busy){e.target.classList.toggle('on');e.target.setAttribute('aria-pressed',e.target.classList.contains('on'));noteDirty=true;$('detailsStatus').textContent='Saved with your next choice, or save now.';}};
$('note').oninput=()=>{noteDirty=true;$('detailsStatus').textContent='Saved with your next choice, or save now.';};
$('saveNote').onclick=async()=>{if(await saveDetails())message('Note and details saved.');};
for(const b of document.querySelectorAll('[data-choice]'))b.onclick=()=>choose(b.dataset.choice);
$('bulk').onclick=async()=>{
  const entries=filtered.filter(e=>!['yes','favourite'].includes(record(e.id).verdict));
  if(!entries.length){message('These pictures are already kept.');return;}
  if(await save(entries.map(e=>({id:e.id,...record(e.id),verdict:'yes'})))){filter(false);message(`${entries.length} pictures kept. You can undo this choice.`);}
};
$('undo').onclick=async()=>{if(!undo)return;const previous=undo;if(await save(previous,false)){undo=null;filter(false);message('Last choice undone.');}};
document.addEventListener('keydown',e=>{
  if(!$('review').open||busy||e.repeat||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)||e.metaKey||e.ctrlKey||e.altKey)return;
  const key=e.key.toLowerCase();
  if(['y','n','f','arrowleft','arrowright'].includes(key))e.preventDefault();
  if(key==='y')choose('yes');if(key==='n')choose('no');if(key==='f')choose('favourite');
  if(key==='arrowleft')navigate(-1);if(key==='arrowright')navigate(1);
});
window.addEventListener('beforeunload',e=>{if(noteDirty||busy){e.preventDefault();e.returnValue='';}});
async function init(){
  try{
    const c=await request('/api/references/catalog');review=await request('/api/references/review');images=c.images;
    fillSelect('game',images.map(e=>e.game));fillSelect('family',images.map(e=>e.family));fillSelect('scene',images.flatMap(e=>e.tags));
    $('saved').textContent=review.updated?'Saved on this Mac':'Ready to review';filter();
  }catch(e){$('total').textContent='The reference library could not load.';$('saved').textContent='Unavailable';$('start').disabled=true;message(e.message,true);}
}
init();

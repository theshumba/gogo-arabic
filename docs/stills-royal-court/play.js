const [ground,sheet,cast]=assets.images.map(src=>Object.assign(new Image(),{src}));
const $=q=>document.querySelector(q), courts=[],held=new Set();
const info=[
  ['Current game','Royal Court','Tap a fountain or the palace door.'],
  ['Refined','The Sun Court','Follow the turquoise tiles to the door.'],
  ['Reimagined','The Moon Crossing','Tap both towers to raise the bridge.']
];
let focus=-1,active=-1,now=0,sound=true,voice,ambience,ambientId;
const lowMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
function playSound(id,volume=1,loop=false){
  if(!sound)return;
  const a=new Audio(assets.sounds[id]);a.volume=volume;a.loop=loop;
  a.play().catch(()=>{});return a;
}
function listen(id){
  voice?.pause();
  if(!sound)toggleSound();
  voice=playSound(id);
}
function soundscape(){
  const id=active===2?'night':active===1?'water':'birds-day';
  if(ambientId===id&&ambience&&!ambience.paused)return;
  ambience?.pause();ambientId=id;
  if(active>=0)ambience=playSound(id,.11,true);
}
function toggleSound(){
  sound=!sound;
  $('#audio span').textContent=sound?'Sound on':'Sound off';
  $('#waves').setAttribute('d',sound?'M16 8q4 4 0 8m3-11q6 7 0 14':'M16 9l6 6m0-6-6 6');
  if(!sound){voice?.pause();ambience?.pause()}else soundscape();
}
function select(i){
  if(active!==i){held.clear();voice?.pause()}
  active=i;courts.forEach(c=>c.el.classList.toggle('active',c.i===active&&focus<0));
  soundscape();
}
function expand(i){
  focus=i;
  $('main').classList.toggle('single',i>=0);
  $('#switcher').hidden=$('#compare').hidden=i<0;
  for(const c of courts){
    c.el.hidden=i>=0&&c.i!==i;
    c.tab.setAttribute('aria-pressed',i===c.i);
  }
  select(i);
  if(i>=0)courts[i].canvas.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function drawSprite(row,x,y,dir,frame=0){
  const col={down:0,left:1,right:2,up:3}[dir];
  ctx.drawImage(cast,(col*4+frame)*16,row*24,16,24,R(x*16),R(y*16)-8,16,24);
}
const lines={
  Rafid:['The door is straight ahead. Stand in front of it and listen.','Look for the two red banners. The audience hall is between them.','They built this bridge out of two words. Take one from each tower.'],
  Hilal:['You can hear the fountains all the way from the hall.','I sit by the water when the paving gets too hot.','My name means crescent. Guess which tower I keep.'],
  Hamid:['I came for the audience. I stayed for the shade.','I used to count these steps on my way to see the ruler. Four. Every time.','I watched the last stone sink at dawn.']
};
class Court{
  constructor(i){
    this.i=i;this.el=document.createElement('article');
    const [label,name]=info[i];
    this.el.innerHTML=`<div class="row"><div><small class="kicker">0${i+1}  /  ${label}</small><h2>${name}</h2></div>
    <button class="expand" title="Enlarge ${name}" aria-label="Enlarge ${name}"><svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6"/></svg></button></div>
    <div class="stage"><canvas width="400" height="368" tabindex="0" aria-label="${name}. Arrow keys to walk and Space to inspect."></canvas></div>
    <div aria-live="polite"><div class="tip"></div><div class="talk" hidden></div></div>`;
    $('section').append(this.el);
    this.tab=document.createElement('button');this.tab.textContent=name;
    this.tab.onclick=this.el.querySelector('.expand').onclick=()=>expand(i);
    $('#switcher').append(this.tab);
    this.tip=this.el.querySelector('.tip');this.talk=this.el.querySelector('.talk');
    this.canvas=this.el.querySelector('canvas');
    this.canvas.onpointermove=e=>{
      const b=this.canvas.getBoundingClientRect();
      const x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height;
      this.canvas.style.cursor=this.hit(x,y)?'pointer':'crosshair';
    };
    this.canvas.onclick=e=>{
      this.canvas.focus({preventScroll:true});select(i);const b=this.canvas.getBoundingClientRect();
      this.tap((e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height);
    };
    this.stage=this.el.querySelector('.stage');
    this.bg=layer();ctx=this.bg.getContext('2d');seed=4;
    this.things=[];this.people=[];
    if(i===0)this.original();
    if(i===1)dayCourt(this);
    if(i===2)nightCourt(this);
    const placements=[null,[[14,16],[10,16],[5,20]],[[17,18],[7,18]]][i];
    assets.place.people.forEach((p,k)=>{
      if(placements&&!placements[k])return;
      let [x,y]=placements?placements[k]:[p.x-7,p.y];
      if(y>=23)return;
      this.people.push({...p,x,y});
      const beside=p.name==='Hamid';
      this.mark(p.name,'person',x*16,y*16-8,16,24,beside?x+(i?1:-1):x,beside?y:y+1,'talk');
    });
    if(i===2){
      for(const o of this.things.filter(o=>o.kind==='tower')){
        const label=document.createElement('span');
        label.className='inscription';label.lang='ar';label.dir='rtl';
        label.style.left=(o.tx*16+8)*100/W+'%';
        label.textContent=assets.words[o.action].ar;
        this.stage.append(label);o.label=label;
      }
    }
    this.reset();
  }
  mark(name,kind,x,y,w,h,tx,ty,action){
    this.things.push({name,kind,x,y,w,h,tx,ty,action});
  }
  original(){
    ctx.drawImage(ground,-112,0);
    this.moving=[];
    for(const o of [...assets.place.objects].sort((a,b)=>a.depth-b.depth)){
      let x=o.x-112,y=o.y,[,,w,h]=o.frame;
      if(x+w<=0||x>=W||y>=H)continue;
      if(o.frames)this.moving.push(o);
      else ctx.drawImage(sheet,...o.frame,x,y,w,h);
      let action=({tower:'oldTower',light:'lamp',seat:'seat',building:'room',fountain:'maa'})[o.kind];
      if(o.name==='the palace')action='bab';
      if(o.name==='hedge')action='hedge';
      let tx=action==='bab'?12:action==='room'?21:Math.floor((x+w/2)/16);
      let ty=action==='room'?Math.min(21,Math.floor((y+h*.6)/16)):Math.floor((y+h)/16);
      if(ty===23){ty=21;tx--}
      if(action==='bab')ty=10;
      this.mark(o.name,o.kind,x,y,w,h,tx,ty,action);
    }
  }
  reset(){
    this.heard=new Set();this.opened=Infinity;this.finished=false;this.burst=-Infinity;
    for(const o of this.things)if(o.label)o.label.hidden=true;
    this.tip.textContent=info[this.i][2];this.talk.hidden=true;
    this.target=this.queue=this.pending=null;
    this.walker=new NativeGridWalker({x:12,y:19,dir:'up'},(x,y)=>this.blocked(x,y),pos=>{
      if(active===this.i)playSound('step-'+this.walker.strides%2,.23);
      if(this.i===2&&pos.y===15&&A(pos.x-12)===8&&!this.pending){
        this.inspect(this.things.find(o=>o.kind==='tower'&&o.tx===pos.x));
      }
      if(pos.x===12 && pos.y===(this.i===0?10:11)){
        this.walker.path=[];this.target=this.pending=this.queue=null;
        this.arrive();
      }
    });
  }
  blocked(x,y){
    if(x<0||x>=25||y<0||y>=23||this.people.some(p=>p.x===x&&p.y===y))return true;
    if(this.i===0)return y<10||assets.place.solid.some(([a,b])=>a===x+7&&b===y);
    const dx=A(x-12);
    if(this.i===1){
      if(y<11||dx>8||y>=21&&dx>=4)return true;
      if(dx===3&&(y===12||y===18))return true;
      return (dx>=4&&(y===12||y===19||y===15||y===16))||(dx>=5&&y>=13&&y<=18);
    }
    if(y<11||dx>9||y>=21&&dx>=3)return true;
    if(y<16)return !(y>=14&&dx===8)&&!(now-this.opened>=7/6&&dx<=1);
    return dx===3&&(y===16||y===20);
  }
  hint(text){this.tip.textContent=text}
  hit(u,v){
    return this.things.findLast(o=>o.action&&u>=o.x&&u<o.x+o.w&&v>=o.y&&v<o.y+o.h);
  }
  tap(u,v){
    if(this.walker.motion){this.queue=[u,v];this.walker.path=[];return}
    let x=Math.floor(u/16),y=Math.floor(v/16);
    let obj=this.hit(u,v);
    if(this.i===2&&y<16&&!obj&&A(x-12)<2)obj=this.things.find(o=>o.action==='gate');
    if(obj?.action==='gate'&&now-this.opened<7/6){
      this.hint(this.heard.size===2?'The stones are rising…':'Visit both towers first.');return;
    }
    if(obj){x=obj.tx;y=obj.ty}
    if(!this.walker.walkTo({x,y},25,23)){
      this.hint(this.i===2?'Tap a tower or the stone path.':'Tap the paving, a person or the palace.');
      return;
    }
    this.pending=obj;this.target={x,y};this.talk.hidden=true;
    if(this.walker.path.length)this.hint(obj?'Walking to '+(obj.kind==='person'?obj.name:('the '+obj.name.toLowerCase().replace(/^the /,'')))+'…':'Walking…');
    this.stop();
  }
  stop(){
    if(this.walker.motion||this.walker.path.length||!this.target)return;
    const o=this.pending;
    this.pending=this.target=null;
    if(o)this.inspect(o);
    else this.hint(this.next());
  }
  next(){
    if(this.finished)return this.i===2?'You crossed by moonlight. Listen again or restart.':'You reached the audience hall. Explore or restart.';
    if(this.i!==2||!this.heard.size)return info[this.i][2];
    if(this.heard.size===2)return 'Cross the bridge to the glowing gate.';
    return 'Now visit the '+(this.heard.has('qamar')?'star':'moon')+' tower.';
  }
  action(){
    if(this.walker.path.length)return;
    const {x,y}=this.walker.position;
    if(this.i===2&&x===12&&y===16&&this.heard.size<2){this.hint(this.next());return}
    const o=this.things.find(a=>a.action&&a.tx===x&&a.ty===y);
    if(o)this.inspect(o);
    else{
      const adjacent=this.things.find(a=>a.action && A(a.tx-x)+A(a.ty-y)===1);
      if(adjacent)this.tap(adjacent.x+adjacent.w/2,adjacent.y+adjacent.h/2);
      else this.hint(this.next());
    }
  }
  word(id){
    const w=assets.words[id];this.heard.add(id);
    this.talk.innerHTML=`<div class="word"><strong lang="ar" dir="rtl">${w.ar}</strong><span>${w.pron}</span>${w.en}<button>Hear again</button></div>`;
    this.talk.querySelector('button').onclick=()=>{select(this.i);listen(id)};
    if(sound&&active===this.i)listen(id);
  }
  inspect(o){
    this.walker.position.dir=o.name==='Hamid'?(this.i?'left':'right'):o.action==='maa'&&this.i===1?(o.tx<12?'left':'right'):'up';
    this.talk.hidden=false;this.talk.classList.remove('pair');
    if(assets.words[o.action]){
      this.word(o.action);
      if(o.label)o.label.hidden=false;
      if(o.action==='maa')this.burst=now;
      if(this.i===2&&this.heard.size===2&&!Number.isFinite(this.opened))this.opened=now;
    }else if(o.action==='talk'){
      this.talk.innerHTML='<b>'+o.name+'</b><p>'+lines[o.name][this.i]+'</p>';
    }else if(o.action==='gate'){if(this.heard.size===2)this.arrive();return}
    else this.talk.textContent=({
      oldTower:'The minaret stands beside the palace wall.',dayTower:'The blue tiles run all the way from this tower to its twin.',
      seat:'A wooden bench beside the fountain.',lamp:'A lantern to mark the way after dark.',
      hedge:'A low hedge in a stone planter.',room:'The side rooms are outside this walk.'
    })[o.action];
    this.hint(this.next());
  }
  arrive(){
    this.finished=true;this.talk.hidden=false;this.burst=now;this.hint(this.next());
    if(active===this.i)playSound('door-open',.36);
    if(this.i!==2)this.word('bab');
    else{
      this.talk.innerHTML='';this.talk.classList.add('pair');
      for(const id of this.heard){
        const w=assets.words[id],el=document.createElement('div');el.className='word';
        el.innerHTML=`<strong lang="ar" dir="rtl">${w.ar}</strong><span>${w.pron}</span>${w.en}<button>Listen</button>`;
        el.querySelector('button').onclick=()=>{select(this.i);listen(id)};
        this.talk.append(el);
      }
    }
  }
  tick(ms){
    const w=this.walker,dir=this.i===active?[...held].pop():null;
    if(dir&&w.heldDirection!==dir){this.pending=this.queue=this.target=null;this.talk.hidden=true;this.hint(this.next())}
    const bumps=w.bumped;
    w.tick(ms,dir,running||!!this.target);
    if(w.bumped!==bumps&&this.i===active)playSound('bump',.22);
    if(!w.motion&&this.queue){const q=this.queue;this.queue=null;this.tap(...q)}
    this.stop();
  }
  draw(t){
    ctx=this.canvas.getContext('2d');ctx.drawImage(this.bg,0,0);
    if(this.i===0)for(const o of this.moving){
      let f=o.frames[Math.floor(t*o.fps)%o.frames.length];ctx.drawImage(sheet,...f,o.x-112,o.y,f[2],f[3]);
    }
    if(this.i===1)animateDay(this,t);
    if(this.i===2)animateNight(this,t);
    if(this.i>0){
      for(const p of this.people)oval(p.x*16+10,p.y*16+14,9,3,'#28183752');
      const d=this.walker.display;
      oval(R(d.x*16)+10,R(d.y*16)+14,9,3,'#28183752');
    }
    if(this.finished){
      if(this.i===1){
        const r=lowMotion?13:Math.min(13,1+Math.floor((now-this.burst)*48));
        arch(C,175,r+2,49,gold);arch(C,175,r,47,lit);
      }
      glow(C,156,42,sun,.46);
    }
    if(this.target){
      const {x,y}=this.target;
      diamond(x*16+8,y*16+9,5,ink);diamond(x*16+8,y*16+9,4,sun);diamond(x*16+8,y*16+9,2,ink);
    }
    const {x,y,frame}=this.walker.display;
    for(const p of this.people){
      const d=A(p.x-x)+A(p.y-y);
      const dir=d<=1.1?(x===p.x?y>p.y?'down':'up':x>p.x?'right':'left'):p.dir;
      drawSprite(p.row,p.x,p.y,dir);
    }
    drawSprite(0,x,y,this.walker.position.dir,frame);
    if(this.i===2){
      glow(R(x*16+8),R(y*16+10),18,gold,.22);
      if(this.finished)for(let i=0;i<18;i++)star(C+sin(i*37+t)*21,173-(i*15+t*16)%54,2,lit);
    }
  }
}
const keys={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',a:'left',d:'right',w:'up',s:'down'};
let running=false;
addEventListener('keydown',e=>{
  if(!window.ready||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='Escape')return expand(-1);
  if('123'.includes(e.key))return expand(Number(e.key)-1);
  if(e.key==='Shift')running=true;
  const dir=keys[e.key];
  if(!dir&&e.key!==' '&&e.key!=='Enter')return;
  if(!dir&&e.target.closest('button'))return;
  e.preventDefault();
  const focused=courts.find(c=>c.canvas===document.activeElement);
  if(focused&&focused.i!==active)select(focused.i);
  if(active<0)select(0);
  if(dir)held.add(dir);
  else if(!e.repeat&&!courts[active].walker.motion)courts[active].action();
});
addEventListener('keyup',e=>{held.delete(keys[e.key]);if(e.key==='Shift')running=false});
addEventListener('blur',()=>{held.clear();running=false;ambience?.pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){ambience?.pause();voice?.pause()}});
$('#audio').onclick=toggleSound;
$('#compare').onclick=()=>expand(-1);
$('#reset').onclick=()=>{
  held.clear();voice?.pause();
  for(const c of courts)if(focus<0||focus===c.i)c.reset();
  select(focus);
};
let last=0,painted=0;
function frame(ms){
  const dt=Math.min(50,ms-last);last=ms;now+=dt/1000;
  for(let c of courts)if(!c.el.hidden){
    c.tick(dt);
    if(ms-painted>40||c.walker.motion||c.walker.bumpMs)c.draw(lowMotion?0:now);
  }
  if(ms-painted>40)painted=ms;
  requestAnimationFrame(frame);
}
Promise.all([ground,sheet,cast].map(im=>im.decode())).then(()=>{
  for(let i=0;i<3;i++){let c=new Court(i);courts.push(c);c.draw(0)}
  window.ready=true;requestAnimationFrame(frame);
});

const districtId='ancient_library:script';
export const SCRIPT_IDS=Object.fromEntries([['scriptcourt','school-court'],['practicegarden','practice-garden'],['scriptclass','script-class'],['vowelroom','vowel-room'],['letterworkshop','letter-workshop'],['scripthome','teacher-home']].map(([id,slug])=>[id,districtId+':'+slug]));
export const SCRIPT_NAMES={scriptcourt:'The Script School court',practicegarden:'The practice garden',scriptclass:'The script class',vowelroom:'The vowel room',letterworkshop:'The letter workshop',scripthome:'Tasnim’s home'};
export const SCRIPT_ART=Object.fromEntries([['lesson-board',64,48],['lesson-board-ready',64,48],...['long','short','beautiful','clean','dirty','clear','easy','difficult','notebook','board','eraser','chalk','line','dot','shape','lesson','pen-note','notebook-note','card-note','board-note','practice-easy','practice-clear','practice-beautiful'].map(id=>[id,32,24])].map(([id,w,h])=>['script-'+id,{w,h,original:'scripts/build-script-assets.py'}]));
const art=(id,asset,x,y,w=1,h=1,extra={})=>({id,kind:'native-art',asset,x,y,w,h,...extra});
const table=(id,x,y,extra={})=>({id,kind:'table',x,y,w:2,...extra});
const item=(id,asset,x,y,on,activity,extra={})=>({id,kind:'on-surface',asset,x,y,on,offset:0,activity,...extra});
const study=(id,x,y)=>[table('script-notes-table:'+id,x,y),item('script-notes:'+id,'journal',x,y,'script-notes-table:'+id,'script-study',{study:id,offset:8})];
const door=(id,x,y,to,ax,ay)=>({id,kind:'doormat',x,y,solid:false,warp:{to,x:ax,y:ay,dir:'down'}});
const front=(id,x,y,to,ax,ay,big=false)=>art(id,big?'scholars-house-2story-a':'scholars-house-small',x,y,big?5:4,big?7:5,{doors:[{x:x+(big?2:1),y:y+(big?6:4),to,ax,ay,dir:'up'}]});
const inside=(id,w,h,objects,people=[])=>({name:SCRIPT_NAMES[id],districtId,w,h,interior:true,floor:'wood',start:{x:Math.floor(w/2),y:h-4,dir:'up'},ground:Array(h).fill('.'.repeat(w)),objects,people});
function ground(w,h,paths){const a=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x<2||y<2||x>=w-2||y>=h-2?'B':'.'));for(const[x,y,ww,hh]of paths)for(let dy=0;dy<hh;dy++)for(let dx=0;dx<ww;dx++)a[y+dy][x+dx]='p';return a.map(r=>r.join(''));}
export const SCRIPT_SPACES={
 scriptcourt:{name:SCRIPT_NAMES.scriptcourt,districtId,w:60,h:44,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:30,y:29,dir:'up'},boundaryOpenings:[{x:27,y:35,w:7,h:9},{x:0,y:25,w:7,h:7},{x:53,y:25,w:7,h:7}],ground:ground(60,44,[[27,17,7,27],[0,26,49,5],[8,20,42,4],[9,12,4,18],[44,18,4,12],[48,26,12,5]]),objects:[
  front('script-class-front',27,8,'scriptclass',13,16,true),front('vowel-room-front',8,17,'vowelroom',11,14),front('letter-workshop-front',44,17,'letterworkshop',12,14),front('script-home-front',8,7,'scripthome',10,12),
  art('school-lesson-board','script-lesson-board',28,24,4,3,{activity:'script-intro'}),
  ...study('scriptcourt',35,29),art('school-bench','scholars-bench',22,27,2),
  ...[[4,9],[20,8],[51,12],[49,34],[12,35]].map(([x,y],i)=>({id:'script-palm:'+i,kind:'palm',x,y,w:2})),
  {id:'script-catalogue-return',kind:'exit',x:30,y:36,solid:false,warp:{to:'cataloguehall',x:39,y:24,dir:'left'}},
  {id:'script-observatory-path',kind:'exit',x:55,y:28,solid:false,requires:['scriptPassed'],gateLabel:'The Observatory',gateMessage:'Finish Tasnim’s Script School trial before following this path.',warp:{to:'observatorycourt',x:8,y:32,dir:'right'}},
  {id:'script-garden-path',kind:'exit',x:3,y:28,solid:false,warp:{to:'practicegarden',x:33,y:24,dir:'left'}},
 ],people:[{id:'tasnimteacher',x:33,y:25,dir:'left',activity:'script-master'}]},
 practicegarden:{name:SCRIPT_NAMES.practicegarden,districtId,w:48,h:36,interior:false,floor:'sand',boundaryStyle:'rocks',start:{x:33,y:24,dir:'left'},boundaryOpenings:[{x:41,y:22,w:7,h:7}],ground:ground(48,36,[[7,23,41,5],[13,13,5,14],[28,13,5,14]]),objects:[
  table('garden-card-table',15,17,{activity:'script-place',site:'garden'}),item('script-card-object','catalogue-card',15,17,'garden-card-table','script-place',{site:'garden'}),
  art('garden-board-frame','script-lesson-board',28,17,4,3,{activity:'script-place',site:'garden'}),
  table('garden-board-note-table',27,19),item('script-board-object','script-dirty',27,19,'garden-board-note-table','script-place',{site:'garden'}),
  ...study('practicegarden',35,27),art('garden-bench','scholars-bench',20,25,2),
  ...[[6,7],[21,6],[36,8],[7,29]].map(([x,y],i)=>({id:'practice-palm:'+i,kind:'palm',x,y,w:2})),
  ...[[9,12],[10,13],[35,15],[36,16]].map(([x,y],i)=>({id:'practice-flower:'+i,kind:'flowers',x,y,solid:false})),
  {id:'practice-school-return',kind:'exit',x:43,y:25,solid:false,warp:{to:'scriptcourt',x:5,y:28,dir:'right'}},
 ],people:[{id:'wafalearner',x:23,y:19,dir:'down',activity:'script-talk',learner:'wafa'}]},
 scriptclass:inside('scriptclass',26,20,[
  art('class-lesson-board','script-lesson-board',11,1,4,3,{activity:'script-place',site:'class'}),
  ...[3,19].map((x,i)=>({id:'class-shelf:'+i,kind:'bookshelf',x,y:1,w:2})),
  table('class-pen-table',5,11,{activity:'script-place',site:'class'}),item('script-pen-object','script-short',5,11,'class-pen-table','script-place',{site:'class'}),
  table('class-notebook-table',18,11,{activity:'script-place',site:'class'}),item('script-notebook-object','script-notebook',18,11,'class-notebook-table','script-place',{site:'class'}),
  ...study('scriptclass',4,14),door('script-class-return',13,17,'scriptcourt',29,16),
 ],[{id:'salimlearner',x:14,y:12,dir:'down',activity:'script-talk',learner:'salim'}]),
 vowelroom:inside('vowelroom',22,18,[
  {id:'vowel-window',kind:'window',x:4,y:1},{id:'vowel-shelf',kind:'bookshelf',x:16,y:1,w:2},
  table('script-agreement-table',9,9,{activity:'script-agreement'}),item('script-agreement-board','script-lesson',9,9,'script-agreement-table','script-agreement'),
  ...study('vowelroom',3,12),door('vowel-court-return',11,15,'scriptcourt',9,23),
 ],[{id:'yusravowels',x:13,y:10,dir:'left',activity:'script-agreement'}]),
 letterworkshop:inside('letterworkshop',24,18,[
  ...[2,18].map((x,i)=>({id:'letter-shelf:'+i,kind:'bookshelf',x,y:1,w:2})),
  table('letter-assembly-table',10,9,{activity:'script-assemble'}),item('letter-assembly-paper','script-line',10,9,'letter-assembly-table','script-assemble'),
  table('letter-tools-table',17,11),item('letter-chalk','script-chalk',17,11,'letter-tools-table','script-study',{study:'scriptcourt'}),
  ...study('letterworkshop',3,12),door('letter-court-return',12,15,'scriptcourt',45,23),
 ],[{id:'najwawriter',x:14,y:10,dir:'left',activity:'script-assemble'}]),
 scripthome:inside('scripthome',20,16,[
  {id:'script-home-window',kind:'window',x:3,y:1},{id:'script-home-shelf',kind:'bookshelf',x:15,y:1,w:2},
  {id:'script-home-bed',kind:'bed',x:3,y:4,w:2,h:3,word:'sarir'},
  table('script-practice-table',12,7,{activity:'script-practice'}),item('script-practice-card','script-lesson',12,7,'script-practice-table','script-practice'),
  ...study('scripthome',3,11),door('script-home-return',10,13,'scriptcourt',9,13),
 ],[]),
};

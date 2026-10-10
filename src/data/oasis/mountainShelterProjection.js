import {MOUNTAIN_SHELTER_SPACES as spaces,SHELTER_HELD_GRIPS} from './mountainShelterPlaces.js';
import {MOUNTAIN_SHELTER_ACTORS as actors,SHELTER_DYNAMIC_IDS,shelterLedger} from './mountainShelterWork.js';
export function projectMountainShelterMap(map,s,baseMaps){
 if(!spaces[map?.id]||!s)return map;const l=shelterLedger(s),people=map.people.filter(p=>!SHELTER_DYNAMIC_IDS.includes(p.id));
 for(const[role,a]of Object.entries(s.actors))if(a.map===map.id){
  const row=Object.values(baseMaps).flatMap(m=>m.people).find(p=>p.id===actors[role].person);if(!row)throw new Error('Missing Shelter cast row.');
  const carry=role==='cloth'?l.curtain==='carried'?'curtain':l.cover==='carried'?'cover':null:l.bench==='carried'?'bench-top':l.shelf==='carried'?'shelf-top':null;
  const grip=SHELTER_HELD_GRIPS[a.dir];
  people.push({...row,...a,...(carry?{carryAsset:'shelter-held-'+carry,carryGrip:{x:grip.x,y:grip.y,layer:grip.behind?'behind':'front'}}:{}),xPx:a.x*16,yPx:a.y*16-8,depth:(a.y+1)*16,frame:Math.floor(row.frame/16)*16+{down:0,left:4,right:8,up:12}[a.dir]});
 }
 const outputs={'shelter-cloth-curtain-card':'curtain','shelter-cloth-cover-card':'cover','shelter-repair-bench-card':'bench','shelter-repair-shelf-card':'shelf'};
 const hidden=id=>outputs[id]&&l[outputs[id]]!=='bench'||id==='shelter-store-corrected-card'&&!s.assignmentsCorrected||id==='shelter-cloth-tools-card'&&l.sewingTools!=='table'||id==='shelter-repair-tools-card'&&l.carpentryTools!=='table';
 const quiet=l.quietPrepared?'ready':l.curtain==='quiet-bay'?'curtain':l.bench==='quiet-bay'?'bench':'open';
 const dry=l.dryPrepared?'ready':l.cover==='dry-bay'?'cover':l.shelf==='dry-bay'?'shelf':'open';
 const replacements={'shelter-lane-bay':'shelter-quiet-bay-'+quiet,'shelter-covered-bay':'shelter-dry-bay-'+dry};
 const contents=id=>id==='shelter-lane-bay'?['curtain','bench'].filter(k=>l[k]==='quiet-bay'):id==='shelter-covered-bay'?['cover','shelf'].filter(k=>l[k]==='dry-bay'):null;
 const sprites=map.sprites.filter(p=>!hidden(p.objectId)).map(p=>({...p,...(replacements[p.objectId]?{asset:replacements[p.objectId],workContents:contents(p.objectId)}:{}),...(outputs[p.objectId]?{workOutput:outputs[p.objectId]}:{})}));
 const interactions=map.interactions.filter(p=>!hidden(p.id)).map(p=>replacements[p.id]?{...p,asset:replacements[p.id]}:p);
 return {...map,people,sprites,interactions};
}

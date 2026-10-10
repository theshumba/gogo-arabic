// Private contextual supports. Dictionary forms and their review state remain exact.
import {COASTAL_ARRIVAL_WORDS} from './coastalArrivalWords.js';
import {COASTAL_ARRIVAL_STUDIES} from './coastalArrivalCurriculum.js';
const contexts={
 mina:'The port contains a working quay, moored ship and storehouse together.',
 rasif:'The quay is the solid walking edge beside the moored vessel.',
 safina:'The larger ship carries the labelled cargo beside the quay.',
 qarib:'The small boat is separate from the larger cargo ship.',
 mirsat:'The anchor is attached to the vessel by its chain.',
 bahhar:'The faceless sailor works beside the vessel and its rope.',
 tadhkira:'The travel ticket is a separate small card beside the traveller’s bag.',
 haqiba:'The traveller’s bag has a handle and is separate from the cargo crates.',
 bawwaba:'The gate is the opening through the port boundary.',
 abbara:'The ferry carries travellers between two shores.',
 shiraa:'The sail is the cloth attached to a vessel’s mast.',
 jawaz:'The passport booklet belongs with the traveller’s belongings, separate from the ticket.',
 tashira:'The visa is represented as a marked page in a travel booklet. This gives no real document advice.',
 shihna:'The shipment is the labelled group of two cargo crates.',
 makhzan:'The storehouse shelters stacked crates beneath its roof.',
 sahil:'The coast is the land edge extending beside the sea.',
 jazira:'The island has sea on every side.',
 mawj:'The waves form several moving crests on the water.',
 madd:'The rising tide reaches a higher mark on the same quay edge.',
 shati:'The shore is the strip where the land meets the water.',
 manara:'The lighthouse stands beside the sea and has a lit top window.',
 busula:'The compass is a round direction instrument with a needle.',
 taqim:'The crew is a group of faceless people working on the same vessel.',
 hammal:'The porter carries one crate, unlike the sailor beside the rope.',
};
export const COASTAL_ARRIVAL_TEACHING=Object.fromEntries(Object.entries(contexts).map(([id,context])=>{
 const map=Object.keys(COASTAL_ARRIVAL_STUDIES).find(map=>COASTAL_ARRIVAL_STUDIES[map].words.includes(id));
 return [id,{map,context,icon:'coastalArrival-word-'+id,illustration:'scripts/coastalArrivalWordArt.py',review:'pending-qualified-review',contextSupportOnly:true}];
}));
export const COASTAL_ARRIVAL_WORD_ART=Object.fromEntries(Object.keys(contexts).map(id=>['coastalArrival-word-'+id,{w:32,h:24,original:'scripts/coastalArrivalWordArt.py'}]));
const exactKeys=(value,keys)=>value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).sort().join('|')===[...keys].sort().join('|');
export function validateCoastalArrivalTeaching(teaching=COASTAL_ARRIVAL_TEACHING,assets=COASTAL_ARRIVAL_WORD_ART){
 const ids=Object.keys(COASTAL_ARRIVAL_WORDS);
 if(!exactKeys(teaching,ids)||!exactKeys(assets,ids.map(id=>'coastalArrival-word-'+id)))return false;
 return ids.every(id=>{
  const row=teaching[id],asset=assets['coastalArrival-word-'+id];
  return exactKeys(row,['map','context','icon','illustration','review','contextSupportOnly'])&&
   row.map===Object.keys(COASTAL_ARRIVAL_STUDIES).find(map=>COASTAL_ARRIVAL_STUDIES[map].words.includes(id))&&row.context===contexts[id]&&row.icon==='coastalArrival-word-'+id&&
   row.illustration==='scripts/coastalArrivalWordArt.py'&&row.review==='pending-qualified-review'&&row.contextSupportOnly===true&&
   exactKeys(asset,['w','h','original'])&&asset.w===32&&asset.h===24&&asset.original===row.illustration;
 });
}
export function coastalArrivalTeachingDefinition(id,word=COASTAL_ARRIVAL_WORDS[id]){
 if(!Object.hasOwn(COASTAL_ARRIVAL_WORDS,id)||!word||!validateCoastalArrivalTeaching())return null;
 const canonical=COASTAL_ARRIVAL_WORDS[id];
 if(!Object.keys(canonical).every(key=>word[key]===canonical[key]))return null;
 const row=COASTAL_ARRIVAL_TEACHING[id];
 return {...word,icon:row.icon,teachingContext:row.context};
}

import {group,oval,box,cyl,ring,lathe,tube,sides,poolLight,symbol,colors as C,sin,cos,PI} from './art.js';
export function traveller(scene){
 const root=group(scene),actor=group(root);
 const body=group(actor);const teal=0x16b5b1,fold=0x086478,cloth=0xef643d,trim=0xffc058,skin=0xab6144;
 const shadow=poolLight(root,.08,.069,.07,1.74,1.14,0,.89);
 // The character looks down the local negative Z axis.
 const scarf=group(body,0,1.25,.26);
 const hood=group(body,0,1.41,-.016);
 oval(hood,teal,0,.04,.027,.346,.385,.335);
 oval(hood,fold,0,.017,-.114,.319,.338,.272);
 oval(hood,skin,0,.003,-.162,.272,.281,.248);
 oval(hood,teal,0,.226,-.112,.29,.147,.232).rotation.z=.32;
 tube(hood,trim,[[-.276,.14,-.2],[-.16,.176,-.31],[.08,.14,-.334],[.24,.073,-.246],[.304,.02,-.08]],.017);
 lathe(body,teal,[[.416,.919],[.404,1.003],[.345,1.16],[.304,1.32],[.272,1.43]]);
 ring(body,trim,0,.935,0,.409,.022);
 for(let i=0;i<3;i++){
  const g=group(scarf,0,-i*.135,i*.07);
  oval(g,i===1?fold:teal,0,0,.041,.195,.167,.077);
 }
 symbol(scarf,'najm',trim,0,-.26,.263,.086);
 const skirt=lathe(body,cloth,[[.36,.215],[.412,.267],[.392,.36],[.295,.76],[.282,1.09],[.144,1.22]]);
 ring(body,trim,0,.29,0,.409,.021);ring(body,C.ink,0,.35,0,.396,.013);
 cyl(body,0x733138,0,.795,0,.303,.117,24);
 tube(body,C.bronze,[[-.31,1.1,0],[-.26,1,.24],[0,.822,.31],[.325,.664,.128]],.04);
 const satchel=group(body,.323,.613,.174);satchel.rotation.z=-.19;
 box(satchel,0x632633,0,0,0,.283,.253,.124);box(satchel,0xbb5931,0,.038,.032,.3,.143,.117);
 box(satchel,trim,0,.002,.104,.05,.083,.02);
 const limbs=sides.map(s=>{
  const arm=group(body,s*.298,1.021,0);arm.rotation.z=s*.22;
  cyl(arm,cloth,0,-.185,0,.11,.384,12,.83);cyl(arm,trim,0,-.366,0,.115,.054);
  oval(arm,skin,0,-.45,-.024,.087,.106,.085);
  const leg=group(actor,s*.155,.63,0);
  cyl(leg,C.night,0,-.312,0,.09,.45,12);
  oval(leg,0x3b2232,0,-.526,-.055,.125,.12,.19);
  return {s,leg,arm};
 });
 return {root,actor,update(t,phase,weight){
  body.position.y=.011*sin(t*2)+.046*weight*Math.abs(sin(phase));hood.rotation.z=.027*sin(t*1.65);
  scarf.rotation.x=-.12+.1*sin(t*2)-weight*.34;
  scarf.rotation.z=.12*sin(t*2.77+phase*.26);skirt.rotation.y=phase*.08;
  for(const {s,leg,arm} of limbs){
   const k=sin(phase)*s*weight;
   leg.rotation.x=k*.67;arm.rotation.x=-k*.56+.06;
   leg.position.y=.63+Math.max(0,s*cos(phase))*weight*.09;
  }
  shadow.scale.x=1.48+weight*.2;
 }};
}

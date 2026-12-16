import {
  seedBank,sites,facilities,arabic,spaces,outdoors,interior,roomNames,byRecipe,pantryPrices,materialPrices
} from './catalog.js';
import { layout,newGrounds,weather,plant,advance,tend,wildNodes } from './gardens.js';
import {newRooms,roomAction,makePiece,makeSupplies} from './rooms.js';
import {gain,starterMaterials,entries} from './workshop.js';
import {counterPrice,cook,groceryPrices,offer} from './cooking.js';

export {season,weather,ready,yieldOf,growth} from './gardens.js';
export const key='gogo-revamp:homestead-v1';
export const labels=c=>c?.crop||c?.tree||c?.item||'Empty';

export function newFarm(){
  return {
    day:1,coins:24,compost:2,
    crops:{Wheat:3,Date:2,Carrot:2,Tomato:2,Onion:2},
    dishes:{},found:{},sold:0,orders:0,
    ...newGrounds(), ...newRooms(),
    materials:{...starterMaterials},projects:{},packed:[],picked:{},gathered:{},harvested:{},blossoms:{},
    prepared:{},mastered:{},served:{},bookmarks:{},stationDay:{},moments:{},
    Village:layout([[0,'House'],[1,'Bakery'],[2,'Date palm'],[3,'Date store'],[4,'Fruit tree'],[5,'Well'],[6,'Fruit stall'],[7,'Laundry'],[10,'Garden hut']]),
    Town:layout([[0,'Market'],[1,'Spice shop'],[2,'Weaving room'],[3,'Farmhouse'],[4,'Stable'],[5,'Fruit tree'],[6,'Cloth stall'],[7,'Fountain'],[8,'Honey stall'],[9,'Date palm'],[13,'Tool shop']]),
  };
}

const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const integer=(v,min=0)=>Number.isSafeInteger(v)&&v>=min;
export function validPlot(place,i){
  return Object.hasOwn(spaces,place)&&integer(i)&&i<spaces[place][0]*spaces[place][1];
}
// Old slots remain authoritative, including intentionally empty rooms. Fill
// only absent household fields. Never write back merely because a save loaded.
export function normalizeFarm(raw){
  const defaults=newFarm();
  if(!record(raw))return defaults;
  const f={...defaults,...raw};
  for(const [k,initial] of entries(defaults)){
    if(record(initial)&&!record(f[k]))f[k]=initial;
    if(typeof initial==='number'&&!integer(f[k],k==='day'?1:0))f[k]=initial;
  }
  for(const place of Object.keys(spaces)){
    f[place]=Object.fromEntries(entries(f[place]).filter(([i,c])=>
      validPlot(place,+i)&&record(c)&&(typeof c.item==='string'||(typeof c.crop==='string'&&Object.hasOwn(seedBank,c.crop)))
    ));
  }
  f.packed=Array.isArray(f.packed)?f.packed.filter(c=>typeof c?.item==='string'):[];
  if(!Array.isArray(f.hang)||f.hang.length!==6)f.hang=defaults.hang;
  f.styles=Object.fromEntries(roomNames.slice(1).map(place=>{
    const style={...defaults.styles[place],...f.styles[place]};
    if(!Array.isArray(style.hang)||style.hang.length!==6)style.hang=defaults.styles[place].hang;
    return [place,style];
  }));
  return f;
}
export function loadFarm(){
  try{return normalizeFarm(JSON.parse(localStorage.getItem(key)));}
  catch{return newFarm();}
}
export function saveFarm(f){
  try{localStorage.setItem(key,JSON.stringify(f));return true;}
  catch{return false;}
}

export function price(f,name){
  if(!seedBank[name]&&pantryPrices[name])return Math.max(1,pantryPrices[name]-1);
  return (seedBank[name]?.price||4)+((f.day+name.length)%3);
}
export function step(f,act){
  const {i,place='Garden',name,type}=act;
  const next=structuredClone(f),grid=next[place],c=grid?.[i];
  const say=msg=>[next,msg],refuse=msg=>[f,msg];
  const wrap=([ok,msg])=>ok?say(msg):refuse(msg);
  if(type==='day')return say(advance(f,next));
  if(type==='water'){
    for(const area of ['Garden','Orchards','Pasture','Apiary']){
      for(const bed of Object.values(next[area]))if(bed.crop)bed.wet=true;
    }
    return say('All beds watered. Rest to grow.');
  }
  if(type==='order'){
    const target=Object.keys(arabic)[f.orders%Object.keys(arabic).length];
    if(name!==target)return refuse('Try the Arabic label again.');
    if(!f.crops[name])return refuse('Grow or collect this first.');
    gain(next.crops,name,-1);next.orders++;next.coins+=12;
    return say('Order delivered. You earned 12 coins.');
  }
  if(type==='cook')return wrap(cook(next,act));
  if(type==='serve')return wrap(offer(next,name));
  if(type==='bookmark'){
    if(!Object.hasOwn(byRecipe,name))return refuse('Choose a dish.');
    if(next.bookmarks[name])delete next.bookmarks[name];else next.bookmarks[name]=true;
    return say(next.bookmarks[name]?'Saved to favourites.':'Removed from favourites.');
  }
  if(type==='sell'){
    const recipe=act.recipe&&byRecipe[name];
    const store=recipe?next.dishes:next.crops;
    if(!integer(store[name],1))return refuse('The shelf is empty.');
    const earned=recipe?counterPrice(recipe):price(f,name);
    next.coins+=earned;next.sold++;gain(store,name,-1);
    return say(name+' sold for '+earned+' coins.');
  }
  if(type==='buy'){
    const quantity=act.quantity??1;
    const goods=Object.hasOwn(materialPrices,name);
    const prices=goods?materialPrices:groceryPrices;
    if(!Object.hasOwn(prices,name)||!integer(quantity,1)||quantity>99)return refuse('Choose a supply.');
    const total=quantity*prices[name];
    if(next.coins<total)return refuse('Sell a harvest to buy supplies.');
    next.coins-=total;
    gain(goods?next.materials:next.crops,name,quantity);
    return say('Bought '+quantity+' '+name+' for '+total+' coins.');
  }
  if(type==='refine')return wrap(makeSupplies(next,name));
  if(type==='craft')return wrap(makePiece(next,name));
  if(type==='outfit'){
    next.outfit=name;
    return say('Outfit changed for the homestead.');
  }
  if(type==='pause'){
    if(!['Dawn','Noon','Dusk','Night'].includes(name))return refuse('Choose a time of day.');
    next.light=name;
    return say('The light has changed. The day stays the same.');
  }
  if(type==='discardPack'){
    const k=act.packed;
    if(!integer(k)||!next.packed[k])return refuse('Select a stored piece.');
    const [piece]=next.packed.splice(k,1);
    if(piece.crafted)gain(next.materials,'Timber');
    return say(piece.crafted?'Salvaged a piece of timber.':'Returned the free piece.');
  }
  if(type==='style'&&name==='exterior'){
    if(!integer(act.value)||act.value>=4)return refuse('Choose a surface.');
    next.exterior=act.value;
    return say('Outside surface changed.');
  }
  if(!validPlot(place,i))return refuse('Choose a plot.');
  if(type==='move'){
    const old=act.fromPlace||place;
    if(!validPlot(old,act.from)||!next[old][act.from])return refuse('Pick a piece to move.');
    if(old!==place&&!(interior(old)&&interior(place)))return refuse('Choose a room.');
    if(c)return refuse('Pick an empty space.');
    grid[i]=next[old][act.from];delete next[old][act.from];
    return say('Moved.');
  }
  if(type==='moment'){
    if(!c)return refuse('Pick a quiet spot.');
    next.moments[c.item||c.crop]=f.day;
    return say('A quiet moment. The day stays the same.');
  }
  if(interior(place))return wrap(roomAction(next,{...act,place}));
  if(type==='pick'){
    const fruit=c?.item==='Date palm'?'Date':c?.item==='Fruit tree'?'Apple':null;
    if(!fruit||f.picked[fruit]===f.day)return refuse('Try again tomorrow.');
    next.picked[fruit]=f.day;gain(next.crops,fruit);
    return say('Picked one '+fruit.toLowerCase()+' for the kitchen.');
  }
  if(type==='clear'){
    if(place==='Wilds'||wildNodes[c?.item])return refuse('Keep the path intact.');
    delete grid[i];return say('Space cleared.');
  }
  if(type==='put'){
    if(c)return refuse('Pick an empty space.');
    if(place==='Wilds')return refuse('Leave the wild edges free.');
    if(outdoors(place)){
      if(Object.hasOwn(seedBank,name))grid[i]=plant(name);
      else if(facilities.includes(name))grid[i]={item:name};
      else return refuse('Choose a seed or farm building.');
    }else {
      if(!Object.hasOwn(sites,name))return refuse('Choose another site.');
      grid[i]={item:name};
    }
    return say(name+(seedBank[name]?' planted.':' placed.'));
  }
  if(outdoors(place))return wrap(tend(next,{...act,place},c));
  return refuse('Choose a plot or rest for the day.');
}

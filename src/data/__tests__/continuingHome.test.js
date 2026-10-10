import {describe,it,expect} from 'vitest';
import {continuingHomeArrangement,continuingHomeCanPlace,continuingHomeProposePlacement,continuingHomeProposeRemoval,continuingHomeClearRoute,continuingHomeUtilities,continuingHomeDisplayRecords} from '../oasis/continuingHome.js';

const home=()=>({placementGrid:Array.from({length:8},()=>Array(10).fill(null)),ownedFurniture:[{furnitureId:'bookshelf',quantity:1},{furnitureId:'lantern',quantity:2}],utilities:{Knowledge:99},retainedLegacyField:'kept'});

describe('a retained personal-home arrangement',()=>{
 it('conserves actual ownership across placement, removal and JSON backup',()=>{
  const original=home(),bytes=JSON.stringify(original),first=continuingHomeProposePlacement(original,{row:2,column:2,furnitureId:'bookshelf'});
  expect(first).not.toBeNull();expect(continuingHomeUtilities(first).Knowledge).toBe(3);
  expect(continuingHomeCanPlace(first,{row:3,column:2,furnitureId:'bookshelf'})).toBe(false);
  const recovered=JSON.parse(JSON.stringify(first));expect(continuingHomeArrangement(recovered)).not.toBeNull();
  const removed=continuingHomeProposeRemoval(recovered,{row:2,column:2});expect(continuingHomeCanPlace(removed,{row:3,column:2,furnitureId:'bookshelf'})).toBe(true);
  expect(JSON.stringify(original)).toBe(bytes);
 });
 it('keeps the entire entrance-to-room walking lane clear',()=>{
  for(let row=0;row<8;row++)expect(continuingHomeCanPlace(home(),{row,column:4,furnitureId:'lantern'})).toBe(false);
  expect(continuingHomeClearRoute(home())).toBe(true);const blocked=home();blocked.placementGrid[3][4]='lantern';expect(continuingHomeClearRoute(blocked)).toBe(false);
 });
 it('rejects unknown objects, fractional cells, prototype names and exhausted quantities',()=>{
  const h=home();for(const placement of [{row:0,column:0,furnitureId:'__proto__'},{row:.5,column:0,furnitureId:'lantern'},{row:0,column:NaN,furnitureId:'lantern'},{row:8,column:0,furnitureId:'lantern'},{row:0,column:0,furnitureId:'study_desk'}])expect(continuingHomeProposePlacement(h,placement)).toBeNull();
  h.placementGrid[1][1]='lantern';h.placementGrid[2][1]='lantern';expect(continuingHomeCanPlace(h,{row:3,column:1,furnitureId:'lantern'})).toBe(false);
 });
 it('rejects malformed or invented legacy arrangements without changing them',()=>{
  const cases=[null,{},home(),home(),home(),home()];cases[2].placementGrid[0].push(null);cases[3].ownedFurniture[0].quantity=1.5;cases[4].ownedFurniture.push({furnitureId:'bookshelf',quantity:1});cases[5].placementGrid[0][0]='chest';
  for(const value of cases){const before=JSON.stringify(value);expect(continuingHomeArrangement(value)).toBeNull();expect(JSON.stringify(value)).toBe(before);}
 });
 it('retains only genuine bounded collection references',()=>{
  const records=[{id:'library-account',kind:'account',sourceId:'library:retained-version'},{id:'oasis-page',kind:'manuscript',sourceId:'oasis'}],options={availableRecords:records};
  expect(continuingHomeDisplayRecords(records,options)).toEqual(records);expect(continuingHomeDisplayRecords([...records,records[0]],options)).toBeNull();expect(continuingHomeDisplayRecords([{id:'ending-page',kind:'manuscript',sourceId:'royal_palace'}],options)).toBeNull();
  expect(continuingHomeDisplayRecords([{...records[0],sourceId:'invented-version'}],options)).toBeNull();expect(continuingHomeDisplayRecords([{...records[1],kind:'crafted-object'}],options)).toBeNull();
 });
 it('allows a bounded display selected from a larger retained collection',()=>{
  const availableRecords=Array.from({length:120},(_,i)=>({id:'account-'+i,kind:'account',sourceId:'retained-source-'+i}));
  expect(continuingHomeDisplayRecords(availableRecords.slice(40,120),{availableRecords})).toHaveLength(80);
  expect(continuingHomeDisplayRecords(availableRecords.slice(0,81),{availableRecords})).toBeNull();
 });
});

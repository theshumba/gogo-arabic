import {describe,it,expect} from 'vitest';
import {NATIVE_PEOPLE_BASELINE_ROWS as base,nativePeopleAtlasInfo,nativePeopleAtlasFrame} from '../nativePeopleAtlas.js';

describe('native cast sheets preserve the original owner file and frame order',()=>{
 it('uses the actual 217-row original without manufacturing another sheet',()=>{
  const info=nativePeopleAtlasInfo(base);
  expect(info).toMatchObject({filename:'people.png',rowCount:217,width:256,height:5208,frameWidth:16,frameHeight:24});
 });
 it('keeps all earlier frame numbers when six shipwrights are appended',()=>{
  const rows=[...base,...Array.from({length:6},(_,n)=>'sourceFixtureShipwright'+n)];
  expect(nativePeopleAtlasInfo(rows)).toMatchObject({filename:'people-cohort-223.png',rowCount:223,height:5352});
  for(const look of base)for(const direction of ['down','left','right','up'])for(let walkFrame=0;walkFrame<4;walkFrame++)expect(nativePeopleAtlasFrame(rows,{look,direction,walkFrame})).toBe(nativePeopleAtlasFrame(base,{look,direction,walkFrame}));
  expect(nativePeopleAtlasFrame(rows,{look:rows[217],direction:'down'})).toBe(3472);
  expect(nativePeopleAtlasFrame(rows,{look:rows[222],direction:'up',walkFrame:3})).toBe(3567);
 });
 it('rejects reordering any earlier cast row',()=>{
  const rows=[...base];[rows[0],rows[1]]=[rows[1],rows[0]];
  expect(nativePeopleAtlasInfo(rows)).toBeNull();
 });
 it('rejects truncated, duplicate and unnamed cast rows',()=>{
  expect(nativePeopleAtlasInfo(base.slice(0,-1))).toBeNull();
  expect(nativePeopleAtlasInfo([...base,base[0]])).toBeNull();
  expect(nativePeopleAtlasInfo([...base,''])).toBeNull();
  expect(nativePeopleAtlasInfo([...base,{}])).toBeNull();
 });
 it('rejects invalid direction, pose or unknown person rather than choosing a frame',()=>{
  for(const options of [{look:base[0],direction:'north'},{look:base[0],direction:'toString'},{look:base[0],walkFrame:-1},{look:base[0],walkFrame:4},{look:base[0],walkFrame:.5},{look:'not-a-cast-row'}])expect(nativePeopleAtlasFrame(base,options)).toBeNull();
 });
 it('does not change supplied cast arrays',()=>{
  const rows=[...base,'sourceFixtureNewPerson'],before=[...rows];nativePeopleAtlasInfo(rows);nativePeopleAtlasFrame(rows,{look:rows.at(-1)});expect(rows).toEqual(before);
 });
});

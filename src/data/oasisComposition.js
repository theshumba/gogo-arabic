// Oasis visual composition. Coordinates are world tiles; gameplay IDs stay in zones.js.
// Crops are measured from the installed Kenmi sheets, with per-object source scale.
const palm = (x, y, small = false) => ({
  key: `kenmi-desert-props-palm-tree-${small ? 2 : 1}`,
  x, y, cropIndex: 0, renderScale: small ? 3 : 3,
  footAnchor: true, collide: true, collideW: 24, collideH: 18, collideOffsetY: -5,
});

export const OASIS_PALMS = [
  [3,3], [5,5,1], [2,8], [3,12,1], [2,17], [2,22,1], [2,27],
  [7,3], [10,5,1], [13,7], [17,6,1],
  [9,15], [8,18,1], [16,13,1],
  [21,14], [23,12,1], [26,12], [28,13,1], [30,15],
  [29,16,1], [25,19,1],
  [29,18], [27,20,1], [24,20], [22,19,1],
  [12,26], [14,27,1], [19,26], [22,27,1], [27,27], [31,27,1], [35,27],
].map(([x,y,small]) => palm(x,y,small));

export const OASIS_FILLER_BUILDINGS = [
  { key: 'kenmi-desert-houses-desert-house-3.2', x: 13, y: 16, renderScale: 3, footAnchor: true },
  { key: 'kenmi-desert-houses-desert-house-1.1', x: 16, y: 25, renderScale: 3, footAnchor: true },
  { key: 'kenmi-desert-houses-desert-house-1.2', x: 27, y: 10, renderScale: 3, footAnchor: true },
];

export const OASIS_POSITIONS = {
  'scholar-yusuf':[10,19], 'merchant-fatima':[14,17], 'student-khalid':[27,23],
  'door-scholar-house':[9,19], 'door-merchant-house':[13,21], 'door-oasis-guild':[29,23],
  'sign-study':[8,20], 'bookshelf-scholar':[11,18], 'painting-oasis-1':[7,18],
  'sign-market':[16,15], 'stall-oasis-1':[13,17], 'barrel-oasis-1':[11,17], 'pot-oasis-1':[15,17],
  'barrel-oasis-2':[15,21], 'bookshelf-student':[27,22], 'crate-oasis-1':[32,23],
  'lantern-oasis-3':[28,25], 'pot-oasis-2':[31,24],
};

export const OASIS_GATHERING_POSITIONS = {
  spot_oasis_herbs_01:[28,19], spot_oasis_herbs_02:[21,13],
  spot_oasis_water_01:[21,16], spot_oasis_papyrus_01:[23,19],
  spot_oasis_herbs_03:[7,20], spot_oasis_animal_01:[11,24],
};

export function placeOasisContracts(items, positions = OASIS_POSITIONS) {
  return items.map(item => positions[item.id] ? {...item,x:positions[item.id][0],y:positions[item.id][1]} : item);
}

export function composeOasisObjects(objects) {
  const replace = new Set([
    'kenmi-desert-houses-desert-house-3.2', 'kenmi-desert-houses-desert-house-1.1',
    'kenmi-desert-props-palm-tree-1', 'kenmi-desert-props-palm-tree-2',
    'kenmi-desert-props-outdoor-decor-animations-desert-grass-1-anim',
    'kenmi-desert-props-outdoor-decor-animations-desert-grass-2-anim',
    'kenmi-desert-props-outdoor-decor-animations-desert-grass-3-anim',
    'kenmi-desert-props-flies-anim',
  ]);
  const retained = objects.filter(o => !replace.has(o.key)).map((o, index) => ({
    ...o, cropIndex: o.cropIndex ?? index % 3,
  }));
  const housePositions = {
    'kenmi-desert-houses-desert-house-2.2':[9,18],
    'kenmi-desert-houses-desert-house-1.3':[13,20],
    'kenmi-desert-houses-desert-house-4.1':[29,22],
  };
  for(const object of retained) {
    if(housePositions[object.key]) [object.x,object.y]=housePositions[object.key];
  }
  const shore = [[21,13],[22,12],[26,12],[28,14],[29,16],[28,18],[26,19],[23,19],[21,17]];
  const grasses = shore.map(([x,y],i) => ({
    key: `kenmi-desert-props-outdoor-decor-animations-desert-grass-${i % 3 + 1}-anim`,
    x, y, renderScale: 3, footAnchor: true,
  }));
  const pots = [[11,16],[15,16],[14,24],[18,25],[25,10],[29,10]].map(([x,y],i) => ({
    key:'kenmi-desert-props-desert-pots-sacks', x,y,cropIndex:i%5,renderScale:3,
  }));
  const ground = [];
  for (let y=4;y<28;y+=2) for (let x=4;x<37;x+=3) {
    if (isOasisWater(x,y) || (x>=11 && x<=16 && y>=12 && y<=16)) continue;
    const offset=((x*17+y*31)%11)/10;
    ground.push({key:'kenmi-desert-props-desert-grass-props',x:x+offset,y:y+((x*7+y)%9)/10,
      cropIndex:(x+y)%3,renderScale:2,collide:false});
  }
  return [...retained, ...OASIS_FILLER_BUILDINGS, ...OASIS_PALMS, ...grasses, ...pots, ...ground];
}

export function isOasisWater(x,y) {
  const widths = {13:[23,26],14:[22,27],15:[22,28],16:[22,28],17:[23,27],18:[24,26]};
  return !!widths[y] && x>=widths[y][0] && x<=widths[y][1];
}

// Called by the existing authoring command. Exits, entrances and gameplay object
// layers are retained. The runtime and generated collision share the same props.
export function composeOasisTerrain(map) {
  const ground=map.layers.find(l=>l.name==='Ground').data;
  const detail=map.layers.find(l=>l.name==='GroundDetail').data;
  const collision=map.layers.find(l=>l.name==='Collision').data;
  const gid = suffix => map.tilesets.find(t=>t.name.endsWith(suffix)).firstgid;
  const sand=gid('desert-beach-tiles-1')+6;
  const water=gid('desert-water-tiles-1');
  const grass=gid('desert-grass');
  for(let y=8;y<28;y++) for(let x=3;x<37;x++) {
    const i=y*40+x;
    ground[i]=sand; detail[i]=0; collision[i]=0;
    if(isOasisWater(x,y)) {
      const n=!isOasisWater(x,y-1),s=!isOasisWater(x,y+1),w=!isOasisWater(x-1,y),e=!isOasisWater(x+1,y);
      const frame=n&&w?3:n&&e?5:s&&w?15:s&&e?17:n?4:s?16:w?9:e?11:10;
      ground[i]=water+frame; collision[i]=sand;
    }
  }
  // Small complete grass patches, not hole-edge pieces assembled into torn rims.
  for(const [x,y] of [[20,12],[27,11],[29,17],[22,19],[8,14],[14,26]]) {
    for(const [dx,dy,f] of [[0,0,9],[1,0,10],[0,1,12],[1,1,13]]) {
      if(!isOasisWater(x+dx,y+dy)) detail[(y+dy)*40+x+dx]=grass+f;
    }
  }
  const block=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)collision[y*40+x]=sand;};
  // Existing three enterable facades and the three measured filler footprints.
  block(8,16,10,18); block(12,19,14,20); block(28,20,31,22);
  block(11,12,15,15); block(15,22,17,24); block(26,7,28,9);
  // Doors and approach tiles remain clear at their original saved-world IDs.
  for(const id of ['door-scholar-house','door-merchant-house','door-oasis-guild']) {
    const [x,y]=OASIS_POSITIONS[id]; collision[y*40+x]=0;
  }
  for(const layer of map.layers.filter(l=>l.type==='objectgroup')) {
    for(const object of layer.objects) {
      const position=OASIS_POSITIONS[object.name] || OASIS_GATHERING_POSITIONS[object.name];
      if(position) {object.x=position[0]*16;object.y=position[1]*16;}
    }
  }
  // Keep the Tiled reference layer in step with the runtime composition.
  const buildings=map.layers.find(l=>l.name==='Buildings');
  if(buildings) {
    const boxes={B1:[8,16,3,4],B2:[12,19,3,3],B3:[28,20,4,4],B4:[11,12,5,4],B5:[15,22,3,3]};
    for(const object of buildings.objects) {
      const box=boxes[object.name];
      if(box) [object.x,object.y,object.width,object.height]=box.map(v=>v*16);
    }
    buildings.objects.push({id:map.nextobjectid++,name:'B6',type:'building',x:26*16,y:7*16,width:3*16,height:3*16,
      rotation:0,visible:true,properties:[{name:'assetKey',type:'string',value:OASIS_FILLER_BUILDINGS[2].key}]});
  }
  return map;
}

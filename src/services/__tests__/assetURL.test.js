import {describe,it,expect} from 'vitest';
import {assetURL} from '../assetURL.js';
import {SHARED_ASSETS} from '../../data/zoneAssetManifests.js';
import {KENMI_CATALOG} from '../../data/kenmiCatalog.js';

describe('campaign asset URLs under the Pages app path',()=>{
 it('keeps local paths and prefixes all campaign character and world manifests once',()=>{
  for(const {path}of [...SHARED_ASSETS,...KENMI_CATALOG]){
   expect(assetURL(path,'/')).toBe(path);
   expect(assetURL(path,'/gogo-arabic/')).toBe('/gogo-arabic'+path);
  }
  expect(assetURL('/assets/maps/oasis-village.json','/gogo-arabic/')).toBe('/gogo-arabic/assets/maps/oasis-village.json');
  expect(assetURL('/assets/sprites/player/bodies/simple-thobe.png','/gogo-arabic/')).toBe('/gogo-arabic/assets/sprites/player/bodies/simple-thobe.png');
 });
 it('preserves already scoped and external URLs',()=>{
  for(const path of ['/gogo-arabic/assets/example.png','https://example.org/assets/example.png','data:image/png;base64,example','assets/example.png'])expect(assetURL(path,'/gogo-arabic/')).toBe(path);
 });
});

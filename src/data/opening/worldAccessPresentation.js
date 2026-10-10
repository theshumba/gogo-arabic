import {validateWorldAccessPreferences} from './worldAccessPreferences.js';
export function worldAccessPresentation(root,{demo=false}={}){const preferences=validateWorldAccessPreferences(demo?root.demo?.worldAccess:root.worldAccess);return {...root.settings,...preferences};}
export function worldAccessShowTouch(preferences,coarsePointer=false){const p=validateWorldAccessPreferences(preferences);return p.touch==='show'||p.touch==='auto'&&coarsePointer;}

import {COASTAL_TRAVEL_SPACES} from './coastalTravelPlaces.js';
import {validateCoastalTravelWork,coastalTravelWorkStock,coastalTravelFirstTurn,coastalTravelFirst} from './coastalTravelWork.js';
export function projectCoastalTravelSpace(id,work){const source=COASTAL_TRAVEL_SPACES[id];if(!source)return null;const w=validateCoastalTravelWork(work),n=w.tasks.length,map={...source,ground:[...source.ground],people:source.people.map(p=>({...p})),objects:source.objects.map(o=>({...o}))};
 if(id==='coastalTravelLane'){map.objects.find(o=>o.id==='coastalTravel-first-route-card').asset='coastalTravel-route-'+(n>=2?coastalTravelFirstTurn(w.variant):'empty');map.objects.find(o=>o.id==='coastalTravel-revised-route-card').asset='coastalTravel-route-'+(n>=5?'straight':'empty');const tray=map.objects.find(o=>o.id==='coastalTravel-marker-stock-card');tray.units=coastalTravelWorkStock(w).routeMarkers.tray;tray.asset='coastalTravel-markers-'+(tray.units===2?'two':tray.units===1?'one':'zero');}
 if(id==='coastalTravelOffice'){const old=map.objects.find(o=>o.id==='coastalTravel-original-card'),revised=map.objects.find(o=>o.id==='coastalTravel-revision-card');old.asset='coastalTravel-original-plan'+(w.original?'-'+w.original:'');old.originalDestination=w.original;old.originalDate=w.originalDate;revised.asset='coastalTravel-'+(n>=4?'revised-plan':'revision-empty');revised.actualDestination=n>=4?w.current:null;revised.actualDate=n>=4?w.currentDate:null;}
 if(id==='coastalTravelCharts')map.objects.find(o=>o.id==='coastalTravel-outcome-card').asset='coastalTravel-outcome-'+(n===6?coastalTravelFirst(w.variant):'empty');
 for(const o of map.objects)if(o.destination){o.visited=o.destination===w.firstVisited||o.destination===w.finalVisited;if(o.visited)o.asset='coastalTravel-'+o.destination+'-visited';}
 return map;
}
export const coastalTravelProjection=work=>({maps:Object.fromEntries(Object.keys(COASTAL_TRAVEL_SPACES).map(id=>[id,projectCoastalTravelSpace(id,work)])),stock:coastalTravelWorkStock(work),held:null,departed:false});
export const coastalTravelLiveProjectionKey=work=>JSON.stringify(validateCoastalTravelWork(work));

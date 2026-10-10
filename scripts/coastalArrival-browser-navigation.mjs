// Drain outstanding document resources before intentionally leaving that document.
// Real UI assertions still establish readiness; request failures still reject.
export async function coastalArrivalDrainNavigation(page){
 await page.waitForLoadState('networkidle',{timeout:60000});
}
export async function coastalArrivalNavigate(page,url){
 await coastalArrivalDrainNavigation(page);
 return page.goto(url);
}
export async function coastalArrivalReload(page){
 await coastalArrivalDrainNavigation(page);
 return page.reload();
}

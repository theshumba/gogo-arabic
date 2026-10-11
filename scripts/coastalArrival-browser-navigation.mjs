// The campaign menu is available before Phaser finishes its preload. Its Save /
// Load button also leaves the canvas through a client-side route, so a document
// network-idle milestone alone does not establish that the old world can close.
// These development observations are read-only. Compiled runs retain public UI.
export async function coastalArrivalDrainNavigation(page){
 // A restore's commit precedes the new document's module entry. Wait for that
 // entry before deciding whether a development campaign exists in this frame.
 await page.waitForLoadState('domcontentloaded',{timeout:60000});
 const campaign=await page.evaluate(()=>/\/game$/.test(location.pathname)&&Boolean(window.__GOGO_STORE__));
 if(campaign)await page.waitForFunction(()=>{
  const game=window.__PHASER_GAME__,scenes=game?.scene?.scenes;
  const world=scenes?.find(scene=>scene.sys.settings.key==='WorldScene');
  if(!world?.playerController?.getPlayer()||!(world.sys.isActive()||world.sys.isPaused()))return false;
  return scenes.every(scene=>!scene.load?.isLoading()&&!scene.load?.list?.size&&!scene.load?.inflight?.size&&!scene.load?.queue?.size);
 },null,{timeout:60000,polling:100});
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
// Restoring assigns a new document asynchronously. Its URL may equal the old
// document, so a URL check alone must never count as the restore completing.
export async function coastalArrivalRestoreFile(page,file){
 // The campaign menu can appear while its canvas is still loading pictures.
 // Let those real requests finish before applySave replaces this document.
 await coastalArrivalDrainNavigation(page);
 await Promise.all([
  page.waitForEvent('framenavigated',{
   predicate:frame=>frame===page.mainFrame()&&/\/(game|opening)$/.test(new URL(frame.url()).pathname),
   timeout:60000,
  }),
  page.getByLabel('Choose a backup file to restore').setInputFiles(file),
 ]);
 await coastalArrivalDrainNavigation(page);
}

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

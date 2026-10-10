import {pathToFileURL} from 'node:url';import {runCoastalArrivalBrowser} from './coastalArrival-browser-driver.mjs';
export const runCoastalArrivalPublic=options=>runCoastalArrivalBrowser({...options,mode:'public'});
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await runCoastalArrivalPublic();

import {pathToFileURL} from 'node:url';import {runCoastalArrivalBrowser} from './coastalArrival-browser-driver.mjs';
export const runCoastalArrivalNormal=options=>runCoastalArrivalBrowser({...options,mode:'normal'});
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await runCoastalArrivalNormal();

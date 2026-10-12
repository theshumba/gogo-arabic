// Node-side read-only expected geometry, scoped to the real compiled normal/demo definitions.
const KEY=Symbol.for('palaceEndingNativePublicContinuation.definitions');
export function installDefinitions(normal,demo){if(globalThis[KEY])throw Error('Native ending definitions were installed twice');globalThis[KEY]={normal,demo};}
export function endingNativeDefinitions(mode){if(!['normal','demo'].includes(mode)||!globalThis[KEY]?.[mode])throw Error('Exact compiled native ending definitions are not loaded');return globalThis[KEY][mode];}

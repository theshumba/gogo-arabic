// Concrete immutable compiled catalogues; importing metadata fetches no art/model/audio bytes.
export async function nativeRuntimeEditionManifest(id) {
  if(id==='current231')return (await import('./nativeRuntimeEditionCurrent.json',{with:{type:'json'}})).default;
  if(id==='futureBoatyard237')return (await import('./nativeRuntimeEditionFutureBoatyard.json',{with:{type:'json'}})).default;
  throw Error('Native runtime source edition is not prepared');
}

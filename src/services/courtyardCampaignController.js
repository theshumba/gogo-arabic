import {
  COURTYARD_CAMPAIGN_ACTION,
  courtyardCampaignTravel,
} from './courtyardCampaignIntegration.js';
import {
  courtyardCampaignPreview,
  courtyardCampaignReadTown,
  courtyardCampaignSourceKey,
  courtyardCampaignExportCopy,
  courtyardCampaignLifeGuard,
} from './courtyardCampaignBoundary.js';
export function createCourtyardCampaignController({
  storage,
  store,
  mode,
  canEnter,
  sendTravel,
  now = Date.now,
}) {
  let offered = null;
  const revision = () => store.getState().courtyardCampaign?.revision ?? 0;
  const dispatch = (payload) =>
    store.dispatch({
      type: COURTYARD_CAMPAIGN_ACTION,
      payload: { ...payload, revision: revision() },
    });
  return {
    state:()=>store.getState().courtyardCampaign,
    hasUndo:()=>Boolean(store.getState().oasisLife.importBackup),
    previewDevice() {
      const text = storage.getItem(courtyardCampaignSourceKey(mode));
      if (text === null) throw Error('No original courtyard record was found in this play mode.');
      offered = courtyardCampaignPreview(text, store.getState(), { mode, origin: 'device' });
      return offered;
    },
    previewFile(text) {
      offered = courtyardCampaignPreview(text, store.getState(), { mode, origin: 'file' });
      return offered;
    },
    clearPreview() {
      offered = null;
    },
    commit() {
      if (!offered) throw Error('Show a courtyard record before copying it.');
      const p = offered;
      if (p.origin === 'device' && storage.getItem(p.sourceKey) !== p.sourceText)
        throw Error('The original courtyard changed. Show the record again.');
      const result = dispatch({
        type: 'copy',
        sourceText: p.sourceText,
        sourceKey: p.sourceKey,
        origin: p.origin,
        guard: p.guard,
        transfer:(()=>{const {sourceText,...metadata}=p.transfer;return metadata;})(),
        at: now(),
      });
      offered = null;
      return result;
    },
    exportOriginal() {
      const text = storage.getItem(courtyardCampaignSourceKey(mode));
      courtyardCampaignReadTown(text);
      return { filename: 'original-courtyard-' + mode + '-exact.json', text };
    },
    exportCopy() {
      const copy = store.getState().courtyardCampaign?.copy;
      if (!copy) throw Error('There is no copied courtyard record to export.');
      return {
        filename: 'courtyard-copy-' + mode + '.json',
        text:copy.origin==='file'?courtyardCampaignExportCopy(copy.sourceText,mode,copy.transfer.sourceOrigin):JSON.stringify({format:'gogo-courtyard-device-copy',version:1,mode,sourceKey:copy.sourceKey,sourceSHA256:copy.transfer.sourceSHA256,sourceText:copy.sourceText}),
      };
    },
    undoCopy() {
      return dispatch({
        type: 'undo-copy',
        guard: courtyardCampaignLifeGuard(store.getState(), mode),
      });
    },
    async route(type) {
      const root = store.getState();
      if (type === 'enter' && !canEnter('backlanes', root, mode))
        throw Error('The connected workyard is not available yet.');
      if (type === 'return' && !canEnter(root.courtyardCampaign?.visit?.from?.map, root, mode))
        throw Error('The original route is unavailable. Your return point is retained.');
      dispatch({ type });
      const command = courtyardCampaignTravel(store.getState(), mode, canEnter);
      try {
        await sendTravel(command);
      } catch (error) {
        dispatch({ type: 'cancel-route' });
        throw error;
      }
      // sendTravel must settle after the real scene's safe arrival callback updates opening.position.
      return dispatch({ type: 'arrived' });
    },
    async resumeRoute(){const command=courtyardCampaignTravel(store.getState(),mode,canEnter);if(!command)throw Error('There is no pending courtyard route.');await sendTravel(command);return dispatch({type:'arrived'});},
    cancelRoute(){return dispatch({type:'cancel-route'});},
    resetDemo() {
      offered = null;
      return dispatch({ type: 'reset-demo' });
    },
  };
}

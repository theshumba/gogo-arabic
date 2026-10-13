import { useEffect, useMemo } from 'react';
import { useStore } from 'react-redux';
import CourtyardCampaignConnected from './CourtyardCampaignConnected.jsx';
import {
  courtyardCampaignAvailable,
  courtyardCampaignApplySave,
} from '../../services/courtyardCampaignIntegration.js';
import { courtyardCampaignOpening } from '../../services/courtyardCampaignBoundary.js';
import { createCourtyardCampaignSceneBridge } from '../../services/courtyardCampaignSceneBridge.js';
import { EventBus } from '../../utils/eventBus.js';
import { EVENTS } from '../../utils/eventBusTypes.js';
const noOp = () => {};
const readOnlyDevice = { getItem: (key) => window.localStorage.getItem(key) };
export function downloadCourtyardFile({ filename, text }) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' })),
    a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
// Embed in the actual OpeningWorld tools. getScene returns instance.scene.getScene('OpeningScene').
export default function CourtyardCampaignPlayer({ mode, getScene, onBeforeRoute = noOp }) {
  const store = useStore();
  const canEnter = useMemo(
    () => (map, root) => {
      if (map === 'backlanes') return courtyardCampaignAvailable(root, mode);
      const visit = root.courtyardCampaign?.visit;
      if (
        !visit ||
        visit.from.map !== map ||
        visit.profile !== courtyardCampaignOpening(root, mode).profile
      )
        return false;
      try {
        courtyardCampaignApplySave(root, mode);
        return true;
      } catch {
        return false;
      }
    },
    [mode]
  );
  const bridge = useMemo(
    () =>
      createCourtyardCampaignSceneBridge({
        bus: EventBus,
        events: EVENTS,
        store,
        getScene,
        mode,
        canEnter,
      }),
    [store, getScene, mode, canEnter]
  );
  useEffect(() => () => bridge.dispose(), [bridge]);
  const sendTravel = useMemo(
    () => async (command) => {
      onBeforeRoute();
      return bridge.sendTravel(command);
    },
    [bridge, onBeforeRoute]
  );
  return (
    <CourtyardCampaignConnected
      mode={mode}
      storage={readOnlyDevice}
      canEnter={canEnter}
      sendTravel={sendTravel}
      downloadFile={downloadCourtyardFile}
    />
  );
}

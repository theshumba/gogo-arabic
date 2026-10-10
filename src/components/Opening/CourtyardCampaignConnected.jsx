import { useMemo } from 'react';
import { useStore, useSelector } from 'react-redux';
import CourtyardCampaignImport from './CourtyardCampaignImport.jsx';
import { createCourtyardCampaignController } from '../../services/courtyardCampaignController.js';
// Host supplies the actual guarded native scene arrival promise, not a timeout or synthetic arrival.
export default function CourtyardCampaignConnected({
  mode,
  storage,
  canEnter,
  sendTravel,
  downloadFile,
}) {
  const store = useStore();
  useSelector((state) => state.courtyardCampaign?.revision ?? 0);
  const controller = useMemo(
    () => createCourtyardCampaignController({ store, storage, mode, canEnter, sendTravel }),
    [store, storage, mode, canEnter, sendTravel]
  );
  return <CourtyardCampaignImport controller={controller} downloadFile={downloadFile} />;
}

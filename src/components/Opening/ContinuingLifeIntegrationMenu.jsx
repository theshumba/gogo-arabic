import ContinuingLifeVisit from './ContinuingLifeVisit.jsx';
// Reuse the authored guided controls only after explicit map/media/schema binding, never from map names alone.
export default function ContinuingLifeIntegrationMenu({binding=null,onTravel}){const registered=binding?.schema===1&&binding?.places===4&&binding?.connected===true&&binding?.nativeAssetsReady===true&&binding?.saveSchemaReady===true;return <ContinuingLifeVisit registered={registered} onTravel={onTravel}/>;}

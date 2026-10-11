import React,{useCallback}from'react';import{useSelector}from'react-redux';import WorldSoundscapesHost from'./WorldSoundscapesHost.jsx';import{worldSoundscapesHowlerFactory}from'../../services/worldSoundscapesHowler.js';
const emptyResolver=()=>null;
// Root supplies only the actual verified pack resolver. No registration or download is implied here.
export default function WorldSoundscapesPlayer({scene,store,demo=false,registration,onMixer,context,children}){
 const preferences=useSelector(s=>demo?s.demo?.worldSoundscapes:s.worldSoundscapes);
 const onPreference=useCallback(payload=>store.dispatch({type:'worldSoundscapes/preferences',payload}),[store]);
 const resolveAsset=registration?.resolveAsset||emptyResolver;
 const readContext=useCallback(()=>({...context,packReady:Boolean(registration?.ready)}),[context,registration?.ready]);
 return <WorldSoundscapesHost scene={scene} getState={store.getState} makeSound={worldSoundscapesHowlerFactory} resolveAsset={resolveAsset} preferences={preferences} onPreference={onPreference} demo={demo} onMixer={onMixer} context={readContext}>{children}</WorldSoundscapesHost>;
}

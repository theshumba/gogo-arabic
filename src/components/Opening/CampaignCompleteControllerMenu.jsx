import {useEffect,useRef} from 'react';
import {campaignCompleteControllerMenuRuntime} from '../../services/campaignCompleteControllerMenuRuntime.js';
export function campaignCompleteControllerMenuHoldWorld(){campaignCompleteControllerMenuRuntime().holdWorldInput();}
export default function CampaignCompleteControllerMenu(props){
  const latest=useRef(props);latest.current=props;
  useEffect(()=>{
    const runtime=campaignCompleteControllerMenuRuntime();
    if(latest.current.takeoverBootstrap)runtime.takeoverBootstrap();
    const root=()=>{const outer=latest.current.rootRef?.current||document.querySelector(latest.current.rootSelector||'#root');return latest.current.scopeSelector?outer?.querySelector(latest.current.scopeSelector):outer;};
    const detach=runtime.attach({id:props.id,priority:props.priority||0,root,
      active:()=>latest.current.activeFromDOM?Boolean(root()):Boolean(latest.current.active),
      cancelSelector:props.cancelSelector,
      cancel:props.onCancel?()=>latest.current.onCancel?.():null,
      menu:props.onMenu?()=>latest.current.onMenu?.():null,
      tools:props.onTools?()=>latest.current.onTools?.():null});
    return detach;
  },[props.id,props.priority,Boolean(props.onCancel),Boolean(props.onMenu),Boolean(props.onTools),props.cancelSelector]);
  useEffect(()=>{campaignCompleteControllerMenuRuntime().refresh();},[props.active,props.boundaryKey]);
  return null;
}

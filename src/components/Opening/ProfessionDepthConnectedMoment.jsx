import React from 'react';import {professionDepthMoment} from '../../data/oasis/professionDepthScene.js';import ProfessionDepthMoment from './ProfessionDepthMoment.jsx';
export default function ProfessionDepthConnectedMoment({moment,state,...props}){const routed=professionDepthMoment(moment,state);return routed?<ProfessionDepthMoment {...props} pathId={routed.professionDepthPath}/>:null;}

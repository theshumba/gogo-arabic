import {describe,it,expect,vi,beforeEach,afterEach} from 'vitest';
import {render,fireEvent,act,cleanup} from '@testing-library/react';
import DesertOfSilenceExchange from './DesertOfSilenceExchange.jsx';
import DesertOfSilenceReading from './DesertOfSilenceReading.jsx';
import DesertOfSilenceRecall from './DesertOfSilenceRecall.jsx';
import {desertOfSilenceFixture,desertOfSilenceMove} from '../../data/oasis/__tests__/desertOfSilenceFixtures.js';
import {DESERT_OF_SILENCE_READINGS,desertOfSilenceConversation} from '../../data/oasis/desertOfSilence.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
for(const kind of ['exchange','reading','return'])it('rejects a model end after profile changes: '+kind,async()=>{const root=desertOfSilenceFixture(kind==='exchange'?'invitation':'remembered'),s=root.oasisJourney.desertOfSilence,reading=DESERT_OF_SILENCE_READINGS[0],person=kind==='exchange'?desertOfSilenceConversation(s).person:kind==='return'?'desertOfSilencesafa':reading.object;desertOfSilenceMove(root,person);let finish;const audio={stop:vi.fn(),play:vi.fn(()=>new Promise(resolve=>{finish=resolve;}))},command=vi.fn(),props={moment:{id:person,map:root.opening.map},state:s,opening:root.opening,audio,command,demo:false,actor:'Dima',reading};const Component=kind==='exchange'?DesertOfSilenceExchange:kind==='reading'?DesertOfSilenceReading:DesertOfSilenceRecall,view=render(<Component {...props}/>);fireEvent.click(document.querySelector(kind==='exchange'?'[data-desertofsilence-hear]':kind==='reading'?'[data-desertofsilence-reading-model]':'[data-desertofsilence-recall-model]'));view.rerender(<Component {...props} opening={{...root.opening,profile:'beginner'}}/>);await act(async()=>finish());expect(command).not.toHaveBeenCalled();});

import {describe,it,expect,vi,beforeEach,afterEach} from 'vitest';
import {render,fireEvent,act,cleanup} from '@testing-library/react';
import GranadaExchange from './GranadaExchange.jsx';
import GranadaReading from './GranadaReading.jsx';
import GranadaRecall from './GranadaRecall.jsx';
import {granadaFixture,granadaMove} from '../../data/oasis/__tests__/granadaFixtures.js';
import {GRANADA_READINGS,granadaConversation} from '../../data/oasis/granada.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
for(const kind of ['exchange','reading','return'])it('rejects a model end after profile changes: '+kind,async()=>{const root=granadaFixture(kind==='exchange'?'invitation':'remembered'),s=root.oasisJourney.granada,reading=GRANADA_READINGS[0],person=kind==='exchange'?granadaConversation(s).person:kind==='return'?'granadanura':reading.object;granadaMove(root,person);let finish;const audio={stop:vi.fn(),play:vi.fn(()=>new Promise(resolve=>{finish=resolve;}))},command=vi.fn(),props={moment:{id:person,map:root.opening.map},state:s,opening:root.opening,audio,command,demo:false,actor:'Dima',reading};const Component=kind==='exchange'?GranadaExchange:kind==='reading'?GranadaReading:GranadaRecall,view=render(<Component {...props}/>);fireEvent.click(document.querySelector(kind==='exchange'?'[data-granada-hear]':kind==='reading'?'[data-granada-reading-model]':'[data-granada-recall-model]'));view.rerender(<Component {...props} opening={{...root.opening,profile:'beginner'}}/>);await act(async()=>finish());expect(command).not.toHaveBeenCalled();});

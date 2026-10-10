import {describe,it,expect,vi,beforeEach,afterEach} from 'vitest';
import {render,fireEvent,act,cleanup} from '@testing-library/react';
import FezExchange from './FezExchange.jsx';
import FezReading from './FezReading.jsx';
import FezRecall from './FezRecall.jsx';
import {fezFixture,fezMove} from '../../data/oasis/__tests__/fezFixtures.js';
import {FEZ_READINGS,fezConversation} from '../../data/oasis/fez.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
for(const kind of ['exchange','reading','return'])it('rejects a model end after profile changes: '+kind,async()=>{const root=fezFixture(kind==='exchange'?'invitation':'remembered'),s=root.oasisJourney.fez,reading=FEZ_READINGS[0],person=kind==='exchange'?fezConversation(s).person:kind==='return'?'feznura':reading.object;fezMove(root,person);let finish;const audio={stop:vi.fn(),play:vi.fn(()=>new Promise(resolve=>{finish=resolve;}))},command=vi.fn(),props={moment:{id:person,map:root.opening.map},state:s,opening:root.opening,audio,command,demo:false,actor:'Dima',reading};const Component=kind==='exchange'?FezExchange:kind==='reading'?FezReading:FezRecall,view=render(<Component {...props}/>);fireEvent.click(document.querySelector(kind==='exchange'?'[data-fez-hear]':kind==='reading'?'[data-fez-reading-model]':'[data-fez-recall-model]'));view.rerender(<Component {...props} opening={{...root.opening,profile:'beginner'}}/>);await act(async()=>finish());expect(command).not.toHaveBeenCalled();});

import {describe,it,expect,vi,beforeEach,afterEach} from 'vitest';
import {render,fireEvent,act,cleanup} from '@testing-library/react';
import SamarkandExchange from './SamarkandExchange.jsx';
import SamarkandReading from './SamarkandReading.jsx';
import SamarkandRecall from './SamarkandRecall.jsx';
import {samarkandFixture,samarkandMove} from '../../data/oasis/__tests__/samarkandFixtures.js';
import {SAMARKAND_READINGS,samarkandConversation} from '../../data/oasis/samarkand.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
for(const kind of ['exchange','reading','return'])it('rejects a model end after profile changes: '+kind,async()=>{const root=samarkandFixture(kind==='exchange'?'invitation':'remembered'),s=root.oasisJourney.samarkand,reading=SAMARKAND_READINGS[0],person=kind==='exchange'?samarkandConversation(s).person:kind==='return'?'samarkandnura':reading.object;samarkandMove(root,person);let finish;const audio={stop:vi.fn(),play:vi.fn(()=>new Promise(resolve=>{finish=resolve;}))},command=vi.fn(),props={moment:{id:person,map:root.opening.map},state:s,opening:root.opening,audio,command,demo:false,actor:'Dima',reading};const Component=kind==='exchange'?SamarkandExchange:kind==='reading'?SamarkandReading:SamarkandRecall,view=render(<Component {...props}/>);fireEvent.click(document.querySelector(kind==='exchange'?'[data-samarkand-hear]':kind==='reading'?'[data-samarkand-reading-model]':'[data-samarkand-recall-model]'));view.rerender(<Component {...props} opening={{...root.opening,profile:'beginner'}}/>);await act(async()=>finish());expect(command).not.toHaveBeenCalled();});

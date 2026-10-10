import {describe,it,expect,vi,beforeEach,afterEach} from 'vitest';
import {render,fireEvent,act,cleanup} from '@testing-library/react';
import DamascusExchange from './DamascusExchange.jsx';
import DamascusReading from './DamascusReading.jsx';
import DamascusRecall from './DamascusRecall.jsx';
import {damascusFixture,damascusMove} from '../../data/oasis/__tests__/damascusFixtures.js';
import {DAMASCUS_READINGS,damascusConversation} from '../../data/oasis/damascus.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
for(const kind of ['exchange','reading','return'])it('rejects a model end after profile changes: '+kind,async()=>{const root=damascusFixture(kind==='exchange'?'commission':'remembered'),s=root.oasisJourney.damascus,reading=DAMASCUS_READINGS[0],person=kind==='exchange'?damascusConversation(s).person:kind==='return'?'damascusdima':reading.object;damascusMove(root,person);let finish;const audio={stop:vi.fn(),play:vi.fn(()=>new Promise(resolve=>{finish=resolve;}))},command=vi.fn(),props={moment:{id:person,map:root.opening.map},state:s,opening:root.opening,audio,command,demo:false,actor:'Dima',reading};const Component=kind==='exchange'?DamascusExchange:kind==='reading'?DamascusReading:DamascusRecall,view=render(<Component {...props}/>);fireEvent.click(document.querySelector(kind==='exchange'?'[data-damascus-hear]':kind==='reading'?'[data-damascus-reading-model]':'[data-damascus-recall-model]'));view.rerender(<Component {...props} opening={{...root.opening,profile:'beginner'}}/>);await act(async()=>finish());expect(command).not.toHaveBeenCalled();});

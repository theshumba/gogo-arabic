import {describe,it,expect,vi,beforeEach,afterEach} from 'vitest';
import {render,fireEvent,act,cleanup} from '@testing-library/react';
import MerchantsIslandExchange from './MerchantsIslandExchange.jsx';
import MerchantsIslandReading from './MerchantsIslandReading.jsx';
import MerchantsIslandRecall from './MerchantsIslandRecall.jsx';
import {merchantsIslandFixture,merchantsIslandMove} from '../../data/oasis/__tests__/merchantsIslandFixtures.js';
import {MERCHANTS_ISLAND_READINGS,merchantsIslandConversation} from '../../data/oasis/merchantsIsland.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
for(const kind of ['exchange','reading','return'])it('rejects a model end after profile changes: '+kind,async()=>{const root=merchantsIslandFixture(kind==='exchange'?'invitation':'remembered'),s=root.oasisJourney.merchantsIsland,reading=MERCHANTS_ISLAND_READINGS[0],person=kind==='exchange'?merchantsIslandConversation(s).person:kind==='return'?'merchantsIslandsafa':reading.object;merchantsIslandMove(root,person);let finish;const audio={stop:vi.fn(),play:vi.fn(()=>new Promise(resolve=>{finish=resolve;}))},command=vi.fn(),props={moment:{id:person,map:root.opening.map},state:s,opening:root.opening,audio,command,demo:false,actor:'Dima',reading};const Component=kind==='exchange'?MerchantsIslandExchange:kind==='reading'?MerchantsIslandReading:MerchantsIslandRecall,view=render(<Component {...props}/>);fireEvent.click(document.querySelector(kind==='exchange'?'[data-merchantsisland-hear]':kind==='reading'?'[data-merchantsisland-reading-model]':'[data-merchantsisland-recall-model]'));view.rerender(<Component {...props} opening={{...root.opening,profile:'beginner'}}/>);await act(async()=>finish());expect(command).not.toHaveBeenCalled();});

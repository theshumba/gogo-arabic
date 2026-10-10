import {describe,it,expect,vi,beforeEach,afterEach} from 'vitest';
import {render,fireEvent,act,cleanup} from '@testing-library/react';
import ForestOfTalesExchange from './ForestOfTalesExchange.jsx';
import ForestOfTalesReading from './ForestOfTalesReading.jsx';
import ForestOfTalesRecall from './ForestOfTalesRecall.jsx';
import {forestOfTalesFixture,forestOfTalesMove} from '../../data/oasis/__tests__/forestOfTalesFixtures.js';
import {FOREST_OF_TALES_READINGS,forestOfTalesConversation} from '../../data/oasis/forestOfTales.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
for(const kind of ['exchange','reading','return'])it('rejects a model end after profile changes: '+kind,async()=>{const root=forestOfTalesFixture(kind==='exchange'?'invitation':'remembered'),s=root.oasisJourney.forestOfTales,reading=FOREST_OF_TALES_READINGS[0],person=kind==='exchange'?forestOfTalesConversation(s).person:kind==='return'?'forestOfTalessafa':reading.object;forestOfTalesMove(root,person);let finish;const audio={stop:vi.fn(),play:vi.fn(()=>new Promise(resolve=>{finish=resolve;}))},command=vi.fn(),props={moment:{id:person,map:root.opening.map},state:s,opening:root.opening,audio,command,demo:false,actor:'Dima',reading};const Component=kind==='exchange'?ForestOfTalesExchange:kind==='reading'?ForestOfTalesReading:ForestOfTalesRecall,view=render(<Component {...props}/>);fireEvent.click(document.querySelector(kind==='exchange'?'[data-forestoftales-hear]':kind==='reading'?'[data-forestoftales-reading-model]':'[data-forestoftales-recall-model]'));view.rerender(<Component {...props} opening={{...root.opening,profile:'beginner'}}/>);await act(async()=>finish());expect(command).not.toHaveBeenCalled();});

import {describe,it,expect,vi,beforeEach,afterEach} from 'vitest';
import {render,fireEvent,act,cleanup} from '@testing-library/react';
import CairoExchange from './CairoExchange.jsx';
import CairoReading from './CairoReading.jsx';
import CairoRecall from './CairoRecall.jsx';
import {cairoFixture,cairoMove} from '../../data/oasis/__tests__/cairoFixtures.js';
import {CAIRO_READINGS,cairoConversation} from '../../data/oasis/cairo.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
for(const kind of ['exchange','reading','return'])it('rejects a model end after profile changes: '+kind,async()=>{const root=cairoFixture(kind==='exchange'?'request':'remembered'),s=root.oasisJourney.cairo,reading=CAIRO_READINGS[0],person=kind==='exchange'?cairoConversation(s).person:kind==='return'?'cairolina':reading.object;cairoMove(root,person);let finish;const audio={stop:vi.fn(),play:vi.fn(()=>new Promise(resolve=>{finish=resolve;}))},command=vi.fn(),props={moment:{id:person,map:root.opening.map},state:s,opening:root.opening,audio,command,demo:false,actor:'Dima',reading};const Component=kind==='exchange'?CairoExchange:kind==='reading'?CairoReading:CairoRecall,view=render(<Component {...props}/>);fireEvent.click(document.querySelector(kind==='exchange'?'[data-cairo-hear]':kind==='reading'?'[data-cairo-reading-model]':'[data-cairo-recall-model]'));view.rerender(<Component {...props} opening={{...root.opening,profile:'beginner'}}/>);await act(async()=>finish());expect(command).not.toHaveBeenCalled();});

import {describe,it,expect,vi,beforeEach,afterEach} from 'vitest';
import {render,fireEvent,act,cleanup} from '@testing-library/react';
import FortressOfMemoryExchange from './FortressOfMemoryExchange.jsx';
import FortressOfMemoryReading from './FortressOfMemoryReading.jsx';
import FortressOfMemoryRecall from './FortressOfMemoryRecall.jsx';
import {fortressOfMemoryFixture,fortressOfMemoryMove} from '../../data/oasis/__tests__/fortressOfMemoryFixtures.js';
import {FORTRESS_OF_MEMORY_READINGS,fortressOfMemoryConversation} from '../../data/oasis/fortressOfMemory.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
for(const kind of ['exchange','reading','return'])it('rejects a model end after profile changes: '+kind,async()=>{const root=fortressOfMemoryFixture(kind==='exchange'?'invitation':'remembered'),s=root.oasisJourney.fortressOfMemory,reading=FORTRESS_OF_MEMORY_READINGS[0],person=kind==='exchange'?fortressOfMemoryConversation(s).person:kind==='return'?'fortressOfMemorysafa':reading.object;fortressOfMemoryMove(root,person);let finish;const audio={stop:vi.fn(),play:vi.fn(()=>new Promise(resolve=>{finish=resolve;}))},command=vi.fn(),props={moment:{id:person,map:root.opening.map},state:s,opening:root.opening,audio,command,demo:false,actor:'Dima',reading};const Component=kind==='exchange'?FortressOfMemoryExchange:kind==='reading'?FortressOfMemoryReading:FortressOfMemoryRecall,view=render(<Component {...props}/>);fireEvent.click(document.querySelector(kind==='exchange'?'[data-fortressofmemory-hear]':kind==='reading'?'[data-fortressofmemory-reading-model]':'[data-fortressofmemory-recall-model]'));view.rerender(<Component {...props} opening={{...root.opening,profile:'beginner'}}/>);await act(async()=>finish());expect(command).not.toHaveBeenCalled();});

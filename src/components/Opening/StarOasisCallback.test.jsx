import {describe,it,expect,vi,beforeEach,afterEach} from 'vitest';
import {render,fireEvent,act,cleanup} from '@testing-library/react';
import StarOasisExchange from './StarOasisExchange.jsx';
import StarOasisReading from './StarOasisReading.jsx';
import StarOasisRecall from './StarOasisRecall.jsx';
import {starOasisFixture,starOasisMove} from '../../data/oasis/__tests__/starOasisFixtures.js';
import {STAR_OASIS_READINGS,starOasisConversation} from '../../data/oasis/starOasis.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
for(const kind of ['exchange','reading','return'])it('rejects a model end after profile changes: '+kind,async()=>{const root=starOasisFixture(kind==='exchange'?'invitation':'remembered'),s=root.oasisJourney.starOasis,reading=STAR_OASIS_READINGS[0],person=kind==='exchange'?starOasisConversation(s).person:kind==='return'?'starOasissafa':reading.object;starOasisMove(root,person);let finish;const audio={stop:vi.fn(),play:vi.fn(()=>new Promise(resolve=>{finish=resolve;}))},command=vi.fn(),props={moment:{id:person,map:root.opening.map},state:s,opening:root.opening,audio,command,demo:false,actor:'Dima',reading};const Component=kind==='exchange'?StarOasisExchange:kind==='reading'?StarOasisReading:StarOasisRecall,view=render(<Component {...props}/>);fireEvent.click(document.querySelector(kind==='exchange'?'[data-staroasis-hear]':kind==='reading'?'[data-staroasis-reading-model]':'[data-staroasis-recall-model]'));view.rerender(<Component {...props} opening={{...root.opening,profile:'beginner'}}/>);await act(async()=>finish());expect(command).not.toHaveBeenCalled();});

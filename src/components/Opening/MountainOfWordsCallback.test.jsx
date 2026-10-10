import {describe,it,expect,vi,beforeEach,afterEach} from 'vitest';
import {render,fireEvent,act,cleanup} from '@testing-library/react';
import MountainOfWordsExchange from './MountainOfWordsExchange.jsx';
import MountainOfWordsReading from './MountainOfWordsReading.jsx';
import MountainOfWordsRecall from './MountainOfWordsRecall.jsx';
import {mountainOfWordsFixture,mountainOfWordsMove} from '../../data/oasis/__tests__/mountainOfWordsFixtures.js';
import {MOUNTAIN_OF_WORDS_READINGS,mountainOfWordsConversation} from '../../data/oasis/mountainOfWords.js';
beforeEach(()=>vi.useRealTimers());afterEach(cleanup);
for(const kind of ['exchange','reading','return'])it('rejects a model end after profile changes: '+kind,async()=>{const root=mountainOfWordsFixture(kind==='exchange'?'invitation':'remembered'),s=root.oasisJourney.mountainOfWords,reading=MOUNTAIN_OF_WORDS_READINGS[0],person=kind==='exchange'?mountainOfWordsConversation(s).person:kind==='return'?'mountainOfWordssafa':reading.object;mountainOfWordsMove(root,person);let finish;const audio={stop:vi.fn(),play:vi.fn(()=>new Promise(resolve=>{finish=resolve;}))},command=vi.fn(),props={moment:{id:person,map:root.opening.map},state:s,opening:root.opening,audio,command,demo:false,actor:'Dima',reading};const Component=kind==='exchange'?MountainOfWordsExchange:kind==='reading'?MountainOfWordsReading:MountainOfWordsRecall,view=render(<Component {...props}/>);fireEvent.click(document.querySelector(kind==='exchange'?'[data-mountainofwords-hear]':kind==='reading'?'[data-mountainofwords-reading-model]':'[data-mountainofwords-recall-model]'));view.rerender(<Component {...props} opening={{...root.opening,profile:'beginner'}}/>);await act(async()=>finish());expect(command).not.toHaveBeenCalled();});

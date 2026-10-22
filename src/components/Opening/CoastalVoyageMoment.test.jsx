import {render,screen,fireEvent,act,cleanup} from '@testing-library/react';
import {beforeEach,afterEach,describe,it,expect,vi} from 'vitest';
import CoastalVoyageMoment from './CoastalVoyageMoment.jsx';
import {coastalVoyageSourceFixture} from '../../../scripts/coastalVoyageSourceExercise.mjs';
import {coastalVoyageDemoMoment} from '../../data/oasis/coastalVoyageDemo.js';
beforeEach(() => vi.useRealTimers());
afterEach(cleanup);
const props=()=>{const f=coastalVoyageSourceFixture(),state=coastalVoyageDemoMoment('welcome-talk','office-first');state.demoSkips=[];return {moment:{id:'coastalVoyageZaki',map:'coastalVoyageQuay'},state,opening:f.opening,audio:{play:vi.fn().mockResolvedValue(undefined),stop:vi.fn()},command:vi.fn(),onStudyWord:vi.fn(),onClose:vi.fn()};};
describe('Voyage native model-end control',()=>{
 it('waits for supplied real voice completion before recording heard',async()=>{const p=props();let end;p.audio.play.mockImplementation(()=>new Promise(r=>end=r));render(<CoastalVoyageMoment {...p}/>);fireEvent.click(screen.getByRole('button',{name:'Hear Zaki'}));expect(p.command).not.toHaveBeenCalled();await act(async()=>{end();await Promise.resolve();});expect(p.command).toHaveBeenCalledWith({type:'hear',id:'welcome',turn:0,revision:1});});
 it('grants nothing on rejected audio and ignores a late end after unmount',async()=>{const p=props();p.audio.play.mockRejectedValue(Error('Unavailable'));const view=render(<CoastalVoyageMoment {...p}/>);await act(async()=>{fireEvent.click(screen.getByRole('button',{name:'Hear Zaki'}));await Promise.resolve();});expect(screen.getByText('Unavailable')).toBeTruthy();expect(p.command).not.toHaveBeenCalled();view.unmount();const q=props();let end;q.audio.play.mockImplementation(()=>new Promise(r=>end=r));const other=render(<CoastalVoyageMoment {...q}/>);fireEvent.click(screen.getByRole('button',{name:'Hear Zaki'}));other.unmount();await act(async()=>{end();});expect(q.command).not.toHaveBeenCalled();expect(q.audio.stop).toHaveBeenCalledOnce();});
 it('does not expose normal skips and uses only the injected demo controls',()=>{const p=props(),renderDemoCheck=vi.fn((id,action)=><button onClick={action}>Prepared skip {id}</button>),view=render(<CoastalVoyageMoment {...p} renderDemoCheck={renderDemoCheck}/>);expect(renderDemoCheck).not.toHaveBeenCalled();view.rerender(<CoastalVoyageMoment {...p} demo renderDemoCheck={renderDemoCheck}/>);fireEvent.click(screen.getByRole('button',{name:'Prepared skip welcome'}));expect(p.command).toHaveBeenCalledWith({type:'skip',id:'welcome',variant:'office-first'});});
});

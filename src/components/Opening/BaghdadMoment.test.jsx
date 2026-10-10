import { useState } from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, waitFor, act } from '@testing-library/react';
import BaghdadMoment from './BaghdadMoment.jsx';
import { BAGHDAD_CAMPAIGN_PAGES, BAGHDAD_LINES, baghdadConversation, baghdadTurn } from '../../data/oasis/baghdad.js';
import { BAGHDAD_CONVERSATION_WORDS } from '../../data/oasis/baghdadLearning.js';
import { baghdadDemoMoment, baghdadDemoPose, canonicalBaghdadDemoSkip, skipBaghdadStep } from '../../data/oasis/baghdadDemo.js';
import { executeBaghdadCommand } from '../../data/oasis/baghdadCommands.js';
beforeEach(() => vi.useRealTimers());
afterEach(cleanup);
const voice = () => ({ stop: vi.fn(), play: vi.fn(() => Promise.resolve()) });
function mount(phase, target, variant = 'page-number', demo = false, profile = 'reader', audio = voice(), teach = true) {
  const s = baghdadDemoMoment(phase, variant); if (!demo) { s.demoSkips = []; s.replies = s.replies.map(r => ({ ...r, demo: false })); }
  const modality = profile === 'beginner' ? 'listen' : 'read';
  const words = teach ? Object.fromEntries([...new Set(Object.values(BAGHDAD_CONVERSATION_WORDS).flat())].map(id => [id, { taughtAt: 1, primary: modality, context: 'earlier-owned-context', modalities: { [modality]: { taughtAt: 1, delayedRecallAt: 99, retainedEarlierField: 'exact' } } }])) : {};
  const r = { opening: { ...baghdadDemoPose(phase), profile, words }, demo: { opening: baghdadDemoPose(phase), profile }, oasisJourney: { baghdad: s, campaign: { pages: [...BAGHDAD_CAMPAIGN_PAGES], ending: { id: 'manuscript-ending', version: 1, completed: true, pagesObserved: [...BAGHDAD_CAMPAIGN_PAGES] } } }, time: { isPaused: false } };
  const close = vi.fn(), learn = vi.fn();
  function Harness() { const [state, setState] = useState(s); return <BaghdadMoment moment={{ id: target, map: r.opening.map }} state={state} opening={r.opening} audio={audio} onLearn={learn} demo={demo} command={e => { const applied = e.type === 'skip' ? Boolean(canonicalBaghdadDemoSkip(r, e, demo)) && skipBaghdadStep(r.oasisJourney.baghdad) : executeBaghdadCommand(r, e, demo); if (applied) setState(structuredClone(r.oasisJourney.baghdad)); return applied; }} onClose={close} />; }
  const view = render(<Harness />); return { r, close, learn, audio, view, state: () => r.oasisJourney.baghdad };
}
async function hear(h, t) {
  fireEvent.click(document.querySelector('[data-baghdad-hear]')); await waitFor(() => expect(h.state().heard).toBe(true));
  expect(document.querySelector('[data-baghdad-reply]')).toBeNull();
  fireEvent.click(document.querySelector('[data-baghdad-model="' + t.choices[0] + '"]')); await waitFor(() => expect(h.state().models).toHaveLength(1));
  expect(document.querySelector('[data-baghdad-reply]')).toBeNull();
  fireEvent.click(document.querySelector('[data-baghdad-model="' + t.choices[1] + '"]')); await waitFor(() => expect(h.state().models).toHaveLength(2));
}
describe('isolated Baghdad profile-specific, play-end-guarded moments', () => {
  for (const profile of ['beginner', 'letters', 'reader']) for (const variant of ['page-number', 'reader-name']) for (const phase of ['request', 'paper', 'copy', 'correction', 'reader']) it('uses all heard choices in ' + profile + '/' + phase + '/' + variant, async () => {
    const person = baghdadConversation(baghdadDemoMoment(phase, variant)).person;
    const h = mount(phase, person, variant, false, profile), earlier = JSON.stringify(h.r.opening.words);
    for (let n = 0; n < 4; n++) {
      const t = baghdadTurn(h.state()); expect(document.querySelector('[data-baghdad-reply]')).toBeNull();
      await hear(h, t);
      if (t.clarification) { expect(document.querySelector('[data-baghdad-reply]')).toBeDisabled(); fireEvent.click(document.querySelector('[data-baghdad-clarify]')); await waitFor(() => expect(h.state().clarified).toBe(true)); }
      if (profile === 'beginner') expect(screen.queryByLabelText('Write the reply you have already practised.')).toBeNull();
      fireEvent.click(document.querySelector('[data-baghdad-support]'));
      fireEvent.click(document.querySelector('[data-baghdad-reply="' + t.answer + '"]'));
    }
    expect(h.state().phase).not.toBe(phase); expect(h.state().replies.filter(a => a.phase === phase)).toHaveLength(4);
    expect(h.state().replies.filter(a => a.phase === phase).every(a => a.assisted && a.mode === (profile === 'beginner' ? 'selected-listen' : 'selected-read') && !a.demo && !Object.hasOwn(a, 'spoken'))).toBe(true);
    expect(JSON.stringify(h.r.opening.words)).toBe(earlier); expect(screen.queryByText(/Continue this exchange for the demo/)).toBeNull();
  });
  for (const profile of ['letters', 'reader']) it('writes only a familiar practised correction: ' + profile, async () => {
    const h = mount('correction', 'baghdadfawzi', 'reader-name', false, profile), t = baghdadTurn(h.state());
    await hear(h, t); const text = screen.getByLabelText('Write the reply you have already practised.');
    fireEvent.change(text, { target: { value: 'نَصٌّ غَيْرُ مَعْرُوفٍ' } }); fireEvent.click(screen.getByRole('button', { name: 'Use my written reply' })); expect(h.state().turn).toBe(0);
    fireEvent.change(text, { target: { value: BAGHDAD_LINES[t.answer].ar } }); fireEvent.click(screen.getByRole('button', { name: 'Use my written reply' })); expect(h.state().turn).toBe(1);
    expect(h.state().replies.at(-1)).toMatchObject({ mode: 'written', correct: true }); expect(h.state().replies.at(-1)).not.toHaveProperty('text'); expect(h.state().replies.at(-1)).not.toHaveProperty('spoken');
  });
  it('offers a next lesson without inventing teaching or permitting an unheard exchange', () => {
    const h = mount('copy', 'baghdadiman', 'page-number', false, 'beginner', voice(), false); const next = document.querySelector('[data-baghdad-next-word]'); expect(next.dataset.baghdadNextWord).toBe('nasikh'); fireEvent.click(next); expect(h.learn).toHaveBeenCalledWith('nasikh'); expect(h.r.opening.words).toEqual({}); expect(h.state().heard).toBe(false); expect(h.audio.play).not.toHaveBeenCalled();
  });
  it('does not hear a model after failed playback', async () => {
    const h = mount('request', 'baghdadmaher', 'page-number', false, 'beginner', { stop: vi.fn(), play: vi.fn(() => Promise.reject(new Error('Private voice failed'))) });
    fireEvent.click(document.querySelector('[data-baghdad-hear]')); await screen.findByText('Private voice failed'); expect(h.state().heard).toBe(false); expect(h.state().models).toEqual([]);
  });
  it('does not hear an answer choice after its playback fails', async () => {
    const audio = voice(), h = mount('request', 'baghdadmaher', 'page-number', false, 'reader', audio);
    fireEvent.click(document.querySelector('[data-baghdad-hear]')); await waitFor(() => expect(h.state().heard).toBe(true)); audio.play.mockRejectedValueOnce(new Error('Private reply failed'));
    fireEvent.click(document.querySelector('[data-baghdad-model]')); await screen.findByText('Private reply failed'); expect(h.state().models).toEqual([]); expect(document.querySelector('[data-baghdad-reply]')).toBeNull();
  });
  for (const change of ['away', 'stale', 'unmounted']) it('rejects a pending end when ' + change, async () => {
    let finish; const audio = { stop: vi.fn(), play: vi.fn(() => new Promise(resolve => { finish = resolve; })) }, h = mount('request', 'baghdadmaher', 'page-number', false, 'reader', audio);
    fireEvent.click(document.querySelector('[data-baghdad-hear]')); expect(h.state().heard).toBe(false);
    if (change === 'away') h.r.opening.position = { x: 50, y: 40, dir: 'up' };
    if (change === 'stale') h.state().revision += 1;
    if (change === 'unmounted') h.view.unmount();
    await act(async () => finish()); expect(h.state().heard).toBe(false); if (change === 'unmounted') expect(audio.stop).toHaveBeenCalled();
  });
  it('lets beginners repeat a whole prompt without recording speech or moving the turn', async () => {
    const h = mount('request', 'baghdadmaher', 'page-number', false, 'beginner');
    fireEvent.click(document.querySelector('[data-baghdad-hear]')); await waitFor(() => expect(h.state().heard).toBe(true)); fireEvent.click(document.querySelector('[data-baghdad-clarify]')); await waitFor(() => expect(h.state().repetitions).toBe(1)); expect(h.state().turn).toBe(0); expect(h.state().replies).toEqual([]);
  });
  it('keeps wrong sorting recoverable and changes actual paper order once', () => {
    const h = mount('sort', 'baghdad-sort'); fireEvent.click(document.querySelector('[data-baghdad-sort]')); expect(h.state().phase).toBe('sort');
    fireEvent.change(screen.getByLabelText('Page order'), { target: { value: '1,2,3' } }); fireEvent.click(document.querySelector('[data-baghdad-sort]')); expect(h.state().phase).toBe('copy'); expect(h.state().work.order).toEqual([1, 2, 3]);
  });
  it('requires the note and older copy at the collation desk', () => {
    const h = mount('collate', 'baghdad-corrected-copy'); fireEvent.click(document.querySelector('[data-baghdad-collate]')); expect(h.state().phase).toBe('collate');
    for (const checkbox of screen.getAllByRole('checkbox')) fireEvent.click(checkbox); fireEvent.click(document.querySelector('[data-baghdad-collate]')); expect(h.state().phase).toBe('reader'); expect(h.state().work.olderRetained).toBe(true);
  });
  it('demo skip executes the actual consequence while normal teaching remains exact', () => {
    const h = mount('reader', 'baghdadrawan', 'reader-name', true, 'beginner'), normal = JSON.stringify(h.r.opening);
    fireEvent.click(document.querySelector('[data-baghdad-skip]')); expect(h.state().phase).toBe('deliver'); expect(h.state().demoSkips).toContain('reader'); expect(h.state().replies.filter(a => a.phase === 'reader').every(a => a.demo)).toBe(true); expect(JSON.stringify(h.r.opening)).toBe(normal);
    fireEvent.click(screen.getByRole('button', { name: 'Back to the Baghdad story' })); expect(h.close).toHaveBeenCalledOnce();
  });
});

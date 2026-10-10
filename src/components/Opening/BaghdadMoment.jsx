import { useState } from 'react';
import { BAGHDAD_CAST, BAGHDAD_PERIOD } from '../../data/oasis/baghdadPlaces.js';
import { BAGHDAD_WORDS, BAGHDAD_STUDIES } from '../../data/oasis/baghdadCurriculum.js';
import { freshBaghdad, baghdadObjective, baghdadConversation, baghdadSamples } from '../../data/oasis/baghdad.js';
import styles from './OpeningWorld.module.css';
import BaghdadExchange from './BaghdadExchange.jsx';
const names = Object.fromEntries(BAGHDAD_CAST.map(([id, name]) => [id, name]));
// Controlled, isolated source component: the shared store/scene adapter is deliberately not registered.
// Parent must run commands through canonicalBaghdadCommand, including real player proximity.
export default function BaghdadMoment({ moment, state = freshBaghdad(), command, onClose, demo = false, opening = {}, audio = null, onLearn }) {
  const [variant, setVariant] = useState('page-number'), [order, setOrder] = useState('3,1,2'), [note, setNote] = useState(false), [retain, setRetain] = useState(false), [feedback, setFeedback] = useState('');
  const c = baghdadConversation(state), samples = baghdadSamples(state);
  const call = e => { const result = command({ ...e, revision: e.revision ?? state.revision }); setFeedback(result === false ? 'Return to the correct desk or check the details again.' : ''); return result; };
  const study = BAGHDAD_STUDIES[moment.study || moment.map];
  return <><h2>{names[moment.id] || 'The Baghdad copy commission'}</h2><p>{baghdadObjective(state)}</p>
    <details><summary>About this place and its Arabic</summary><p>{BAGHDAD_PERIOD.label}. {BAGHDAD_PERIOD.notice}</p><p>These are original teaching drafts. Any local Majed voice is a development placeholder. Arabic review and native recordings are pending. Selections and model matching do not establish speaking, delayed recall or mastery.</p></details>
    {state.phase === 'idle' && moment.id === 'baghdadmaher' && <><label>Which detail changed? <select value={variant} onChange={e => setVariant(e.target.value)}><option value="page-number">A page number</option><option value="reader-name">The reader’s name</option></select></label><button data-baghdad-start onClick={() => call({ type: 'start', variant })}>Ask about the reader’s copy</button></>}
    {c?.person === moment.id && <BaghdadExchange state={state} moment={moment} opening={opening} audio={audio} command={call} demo={demo} onLearn={onLearn} actor={names[moment.id]} />}
    {state.phase === 'sort' && moment.id === 'baghdad-sort' && <><p>Three dry teaching slips show page numbers 3, 1 and 2. They are original exercise labels, not manuscript quotations.</p><label>Page order <select value={order} onChange={e => setOrder(e.target.value)}><option>3,1,2</option><option>1,2,3</option><option>2,3,1</option></select></label><button data-baghdad-sort onClick={() => call({ type: 'sort', paper: 'dry', order: order.split(',').map(Number) })}>Arrange the dry pages</button></>}
    {state.phase === 'compare' && ['baghdad-source', 'baghdad-working-copy'].includes(moment.id) && <><p>Source: page {samples.source.pageNumber}, {samples.source.reader}, marginal note present.</p><p>Earlier copy: page {samples.copy.pageNumber}, {samples.copy.reader}, marginal note absent.</p><button data-baghdad-compare onClick={() => call({ type: 'compare', sample: moment.id === 'baghdad-source' ? 'source' : 'copy' })}>Compare this supported sample</button><p>{state.work.compared.length} of 2 samples inspected.</p></>}
    {state.phase === 'collate' && moment.id === 'baghdad-corrected-copy' && <><p>The revised copy reads page 2, Rawan, pages 1, 2, 3. Its source stays in Iman’s room.</p><label><input type="checkbox" checked={note} onChange={e => setNote(e.target.checked)} />The marginal note is included.</label><label><input type="checkbox" checked={retain} onChange={e => setRetain(e.target.checked)} />The earlier copy is retained beside the correction.</label><button data-baghdad-collate onClick={() => call({ type: 'collate', pageNumber: 2, reader: 'Rawan', order: [1, 2, 3], note, keepOlder: retain })}>Check the revised set</button></>}
    {state.phase === 'deliver' && moment.id === 'baghdad-reader-desk' && <button data-baghdad-deliver onClick={() => call({ type: 'deliver' })}>Place the checked copy on Rawan’s desk</button>}
    {state.phase === 'report' && moment.id === 'baghdadmaher' && <button data-baghdad-report onClick={() => call({ type: 'report' })}>Report the completed commission</button>}
    {state.report && names[moment.id] && <><p>The source stayed with Iman, the earlier version stayed with Fawzi, and Rawan received the corrected reading copy. Maher remembers her noon return and the need to tell him if it changes.</p><button onClick={() => call({ type: 'return', person: moment.id })}>Remember this work together</button></>}
    {state.report && moment.id === 'baghdad-note' && <><p>The note belongs to its main text. A label cannot establish who wrote a historical work.</p><button onClick={() => call({ type: 'discover' })}>Remember why source and note stay together</button></>}
    {state.report && moment.id === 'baghdadyunus' && ['main-text', 'margin-note'].filter(id => !state.commissions.includes(id)).map(id => <div key={id} data-baghdad-commission={id}><p>Yunus asks for the {id === 'main-text' ? 'main text' : 'marginal note'} of the original teaching sheet.</p>{['matn', 'hashiya'].map(selected => <button key={selected} data-baghdad-selection={selected} onClick={() => call({ type: 'commission', id, selected })}><span lang="ar" dir="rtl">{BAGHDAD_WORDS[selected].ar}</span><br />{BAGHDAD_WORDS[selected].en}</button>)}</div>)}
    {demo && !c && !['idle', 'remembered'].includes(state.phase) && <button onClick={() => call({ type: 'skip', phase: state.phase })}>Continue this working step for the demo</button>}
    {study && <details><summary>Words used here</summary><p>{study.purpose}</p>{study.words.filter(id => BAGHDAD_WORDS[id]).map(id => <p key={id}><span lang="ar" dir="rtl">{BAGHDAD_WORDS[id].ar}</span> · {BAGHDAD_WORDS[id].tr} · {BAGHDAD_WORDS[id].en}</p>)}</details>}
    <p role="status">{feedback}</p><button onClick={onClose}>Back to the Baghdad story</button>
  </>;
}

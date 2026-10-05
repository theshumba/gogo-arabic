// The words on top of the world: text box, choices, word cards, letters, practice, trial and word book.
// Styled per variation by theme tokens.
import { ALPHABET, DISTRICT } from './data.js';
import { litWord, progress } from './learning.js';

const AR = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[ \u060C]+[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const arEl = (tag, cls, html) => Object.assign(el(tag, cls, html), { lang: 'ar', dir: 'rtl' });
const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000));
const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
const OK_KEYS = ['KeyE', 'Space', 'Enter', 'KeyZ'];
const timeLeft = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} left`; };
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1A7 7 0 0 0 19 12z" fill="currentColor"/></svg>';

export class UI {
  constructor(mount, { touch } = {}) {
    this.root = el('div', 'ui');
    mount.appendChild(this.root);
    this.fadeEl = el('div', 'fade on'); this.root.appendChild(this.fadeEl);
    this.layer = el('div', 'layer'); this.root.appendChild(this.layer);
    this.queue = [];
    this.active = 0;
    this.keyHandlers = [];
    addEventListener('keydown', (e) => {
      const h = this.keyHandlers[this.keyHandlers.length - 1];
      if (!h) return;
      e.preventDefault(); e.stopImmediatePropagation();
      if (e.repeat && !e.code.startsWith('Arrow')) return;
      h(e);
    }, true);
    this.bookBtn = el('button', 'book-btn hidden', '<span class="ar">كَلِمَاتِي</span><span>Word book</span>');
    this.bookBtn.onclick = () => this.game && this.toggleBook(this.game);
    this.root.appendChild(this.bookBtn);
    this.touch = touch ?? matchMedia('(pointer: coarse)').matches;
    if (this.touch) this.buildPad();
  }
  attach(game) { this.game = game; this.refresh(); }
  refresh() { if (this.game && Object.keys(this.game.save_.words).length) this.bookBtn.classList.remove('hidden'); }

  pushKeys(fn) { this.keyHandlers.push(fn); this.active++; }
  popKeys() { this.keyHandlers.pop(); this.active--; }

  buildPad() {
    const pad = el('div', 'pad');
    for (const d of ['up', 'left', 'right', 'down']) {
      const b = el('button', `pad-${d}`, '');
      b.onpointerdown = (e) => { e.preventDefault(); this.onPad?.(d, true); };
      b.onpointerup = b.onpointerleave = () => this.onPad?.(d, false);
      pad.appendChild(b);
    }
    const a = el('button', 'pad-a', 'A');
    a.onpointerdown = (e) => { e.preventDefault(); if (this.advance) this.advance(); else this.onA?.(); };
    this.root.append(pad, a);
  }

  fade(on, dur = 0.28) {
    this.fadeEl.style.transitionDuration = `${dur}s`;
    this.fadeEl.classList.toggle('on', on);
    return sleep(dur);
  }

  rich(text, audio) {
    const frag = document.createDocumentFragment();
    let last = 0;
    for (const m of text.matchAll(AR)) {
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      const s = el('span', 'ar', m[0]); s.lang = 'ar'; s.dir = 'rtl';
      const id = audio?.idFor(m[0]);
      if (id) { s.classList.add('hear'); s.title = 'Hear it'; s.onclick = (e) => { e.stopPropagation(); audio.say(id); }; }
      frag.appendChild(s);
      last = m.index + m[0].length;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    return frag;
  }

  // Letters appear one by one; Arabic appears whole word by word.
  async say(speaker, text, { audio: sound, en } = {}) {
    const audio = this.game?.audio;
    const box = el('div', 'textbox');
    if (speaker) box.appendChild(el('div', 'speaker', speaker));
    const body = el('div', 'text');
    box.appendChild(body);
    if (en) box.appendChild(el('div', 'text-en', en));
    const more = el('div', 'more', '▼');
    box.appendChild(more);
    this.layer.appendChild(box);
    const full = this.rich(text, audio);
    const nodes = [...full.childNodes];
    let skip = false, done = false;
    const finish = new Promise((resolve) => {
      const go = () => { if (!done) { skip = true; return; } this.popKeys(); this.advance = null; box.remove(); audio?.select(); resolve(); };
      this.advance = go;
      box.onpointerdown = (e) => { e.stopPropagation(); go(); };
      this.pushKeys((e) => { if (['KeyE', 'Space', 'Enter', 'KeyZ', 'Escape', 'KeyX'].includes(e.code)) go(); });
    });
    if (sound) audio?.say(sound);
    for (const n of nodes) {
      if (n.nodeType === 3) {
        const t = document.createTextNode('');
        body.appendChild(t);
        for (const ch of n.textContent) {
          t.textContent += ch;
          if (!skip) { if (ch !== ' ' && t.textContent.length % 2) audio?.blip(); await sleep(1 / 40); }
        }
      } else { body.appendChild(n); if (!skip) await sleep(0.18); }
    }
    done = true;
    box.classList.add('done');
    return finish;
  }

  hint(text) {
    const h = el('div', 'hint', text);
    this.root.appendChild(h);
    setTimeout(() => h.classList.add('out'), 6500);
    setTimeout(() => h.remove(), 7200);
  }
  banner(ar, en) {
    const b = el('div', 'banner');
    b.append(Object.assign(el('div', 'ar', ar), { lang: 'ar', dir: 'rtl' }), el('div', 'en', en));
    this.root.appendChild(b);
    setTimeout(() => b.classList.add('out'), 3200);
    setTimeout(() => b.remove(), 4000);
  }
  async toast(title, sub) {
    const t = el('div', 'toast');
    t.append(this.rich(title), el('div', 'sub', sub));
    this.root.appendChild(t);
    await sleep(2.4);
    t.classList.add('out');
    await sleep(0.4);
    t.remove();
  }

  iconBox(icon) {
    const box = el('div', 'icon');
    if (icon) { const c = icon.cloneNode ? icon : icon; const img = new Image(); img.src = c.toDataURL ? c.toDataURL() : c; img.alt = ''; box.appendChild(img); }
    return box;
  }
  playBtn(audio, id, big) {
    const b = el('button', `play${big ? ' big' : ''}`, `${PLAY}<span>${big ? 'Listen' : ''}</span>`);
    b.onclick = (e) => { e.stopPropagation(); audio.say(id); b.classList.add('pulse'); setTimeout(() => b.classList.remove('pulse'), 500); };
    return b;
  }

  modal(cls, build) {
    return new Promise((resolve) => {
      const back = el('div', 'modal-back');
      const card = el('div', `card ${cls}`);
      back.appendChild(card);
      this.layer.appendChild(back);
      let closed = false;
      const close = (v) => {
        if (closed) return; closed = true;
        this.popKeys(); this.advance = null;
        card.className = 'card closing';
        back.classList.add('out'); setTimeout(() => back.remove(), 200); resolve(v);
      };
      const keys = build(card, close);
      this.pushKeys(keys || ((e) => { if (['KeyE', 'Space', 'Enter', 'KeyZ', 'Escape', 'KeyX'].includes(e.code)) close(); }));
      if (!keys) this.advance = () => close();
    });
  }

  // A word you looked at. Village words can be learned straight from here.
  wordCard(w, { first, icon, audio, game, id, learnable }) {
    audio.word();
    const p = this.modal('word', (card, close) => {
      card.append(this.iconBox(icon));
      const line = el('div', 'word-line');
      line.append(this.playBtn(audio, id), arEl('div', 'ar big', w.ar));
      card.append(line, el('div', 'tr', w.tr), el('div', 'en', w.en));
      card.append(el('div', 'status', first ? 'New word · added to your word book as <b>heard</b>' : (game.learned(id) ? 'In your word book · <b>learned</b>' : 'In your word book · heard')));
      const btns = el('div', 'btns');
      if (learnable) { const l = el('button', 'ok learn', 'Learn it'); l.onclick = () => close('learn'); btns.append(l); }
      const ok = el('button', `ok${learnable ? ' quiet' : ''}`, learnable ? 'Later' : 'OK'); ok.onclick = () => close(); btns.append(ok);
      card.append(btns);
      setTimeout(() => audio.say(id), 250);
      return (e) => {
        if (OK_KEYS.includes(e.code)) close(learnable ? 'learn' : undefined);
        if (['Escape', 'KeyX'].includes(e.code)) close();
      };
    });
    this.refresh();
    return p;
  }
  teachCard(w, { icon, audio, id }) {
    return this.modal('word teach', (card, close) => {
      card.append(el('div', 'steps', '<span class="on">See</span><span class="on">Hear</span><span>Choose</span><span>Say</span>'));
      card.append(this.iconBox(icon));
      const line = el('div', 'word-line');
      const ar = el('div', 'ar big', w.ar); ar.lang = 'ar'; ar.dir = 'rtl';
      line.append(this.playBtn(audio, id, true), ar);
      card.append(line, el('div', 'tr', w.tr), el('div', 'en', w.en));
      card.append(el('div', 'status', 'Press play to hear it again.'));
      const ok = el('button', 'ok', 'Got it'); ok.onclick = () => close(); card.append(ok);
      setTimeout(() => audio.say(id), 350);
    });
  }

  // Choices: Arabic lines (with sound) or plain English answers (`label`). `big` shows Arabic above the question.
  choose(prompt, options, audio, { big } = {}) {
    return this.modal('choice', (card, close) => {
      if (big) card.append(arEl('div', 'ar big', big));
      const pr = el('div', 'prompt'); pr.append(this.rich(prompt)); card.append(pr);
      let sel = 0;
      const rows = options.map((o, i) => {
        const r = el('div', `option${o.ar ? '' : ' plain'}`);
        const id = o.audio;
        if (id) r.append(this.playBtn(audio, id));
        const t = el('div', 'opt-text');
        if (o.ar) t.append(arEl('div', 'ar', o.ar));
        if (o.tr) t.append(el('div', 'tr', o.tr));
        if (o.label) t.append(el('div', 'opt-label', o.label));
        r.append(t);
        r.dataset.value = String(o.value);
        r.onclick = () => close(o.value);
        r.onpointerenter = () => { sel = i; paint(); };
        card.append(r);
        return r;
      });
      const paint = () => rows.forEach((r, i) => r.classList.toggle('sel', i === sel));
      paint();
      return (e) => {
        if (['ArrowUp', 'KeyW'].includes(e.code)) { sel = (sel + rows.length - 1) % rows.length; paint(); audio.select(); }
        if (['ArrowDown', 'KeyS'].includes(e.code)) { sel = (sel + 1) % rows.length; paint(); audio.select(); }
        if (['KeyP', 'KeyR'].includes(e.code) && options[sel].audio) audio.say(options[sel].audio);
        if (['KeyE', 'Space', 'Enter', 'KeyZ'].includes(e.code)) close(options[sel].value);
      };
    });
  }

  // One question about one word. Listening: hear it, pick the picture. Reading: see the picture, pick the word.
  // `head` adds the trial's counters and, with `until`, a countdown that answers 'timeout' when it runs out.
  ask({ mode = 'listen', id, prompt, options, icon, title, head, note }) {
    const audio = this.game.audio;
    this.game.quizAnswer = id;
    const timer = {};
    return this.modal(`ask ask-${mode}`, (card, close) => {
      if (title) card.append(el('div', 'pill', title));
      if (head) {
        const h = el('div', 'quiz-head');
        const time = el('span', 'time', head.until ? timeLeft(head.until - performance.now()) : 'Calm mode');
        h.append(el('span', '', head.left), el('span', '', head.mid), time);
        card.append(h);
        if (head.bar != null) card.append(el('div', 'meter', `<i style="width:${head.bar * 100}%"></i>`));
        const tick = () => { const ms = head.until - performance.now(); if (ms <= 0) { close('timeout'); return; } time.textContent = timeLeft(ms); timer.id = setTimeout(tick, 250); };
        if (head.until) tick();
      }
      const pr = el('div', 'prompt'); pr.append(this.rich(prompt)); card.append(pr);
      if (note) card.append(el('div', 'status note', note));
      let tiles;
      if (mode === 'read') {
        card.append(this.iconBox(icon));
        const row = el('div', 'words');
        tiles = options.map((o) => { const b = el('button', 'word-opt'); b.append(arEl('span', 'ar', o.ar)); b.dataset.value = o.value; b.onclick = () => close(o.value); row.append(b); return b; });
        card.append(row);
      } else {
        card.append(this.playBtn(audio, id, true));
        const row = el('div', 'pics');
        tiles = options.map((o) => { const t = el('button', 'pic'); t.append(this.iconBox(o.icon)); t.dataset.value = o.value; t.title = o.label || ''; t.onclick = () => close(o.value); row.append(t); return t; });
        card.append(row);
        setTimeout(() => audio.say(id), 300);
      }
      let sel = 0;
      const paint = () => tiles.forEach((t, i) => t.classList.toggle('sel', i === sel));
      tiles.forEach((t, i) => { t.onpointerenter = () => { sel = i; paint(); }; });
      paint();
      return (e) => {
        if (['ArrowLeft', 'KeyA', 'ArrowUp', 'KeyW'].includes(e.code)) { sel = (sel + tiles.length - 1) % tiles.length; paint(); audio.select(); }
        if (['ArrowRight', 'KeyD', 'ArrowDown', 'KeyS'].includes(e.code)) { sel = (sel + 1) % tiles.length; paint(); audio.select(); }
        if (['KeyP', 'KeyR'].includes(e.code) && mode !== 'read') audio.say(id);
        if (OK_KEYS.includes(e.code)) close(options[sel].value);
      };
    }).then((v) => { clearTimeout(timer.id); return v; });
  }

  // A letter lights up inside a word: hear it, see it alone, then pick it out from its look-alike.
  letterCard({ word, wordId, step, intro }) {
    const audio = this.game.audio;
    this.game.letterAnswer = step.letter;
    return this.modal('letter', (card, close) => {
      card.append(el('div', 'pill', intro));
      const line = el('div', 'word-line');
      line.append(this.playBtn(audio, wordId), arEl('div', 'ar big', litWord(word.ar, step.letter)));
      card.append(line, el('div', 'tr', `${word.tr} · ${word.en}`));
      const glyph = el('div', 'glyph-line');
      glyph.append(this.playBtn(audio, step.sound), arEl('div', 'ar glyph', step.letter), el('div', 'glyph-name', step.name));
      const tip = el('div', 'status'); tip.append(this.rich(step.tip));
      const note = el('div', 'status note');
      const row = el('div', 'letter-pick');
      const options = shuffle([step.letter, step.twin]);
      let sel = 0;
      const pick = (l) => {
        if (l === step.letter) { audio.correct(); close(true); return; }
        audio.gentle();
        note.replaceChildren(this.rich(`That one is ${l}. Look at the dots again.`));
      };
      const btns = options.map((l, i) => {
        const b = arEl('button', 'letter-btn', l); b.dataset.value = l;
        b.onclick = () => pick(l); b.onpointerenter = () => { sel = i; paint(); };
        row.append(b); return b;
      });
      const paint = () => btns.forEach((b, i) => b.classList.toggle('sel', i === sel));
      paint();
      card.append(glyph, tip, el('div', 'prompt', `Which one is ${step.name}?`), row, note);
      setTimeout(() => audio.say(wordId).then(() => audio.say(step.sound)), 300);
      return (e) => {
        if (['ArrowLeft', 'KeyA', 'ArrowRight', 'KeyD'].includes(e.code)) { sel = 1 - sel; paint(); audio.select(); }
        if (['KeyP', 'KeyR'].includes(e.code)) audio.say(step.sound);
        if (OK_KEYS.includes(e.code)) pick(options[sel]);
      };
    });
  }

  // A word read alone, every letter known. Play is there to check, not to give it away.
  readCard({ ar, tr, en, id, title, sub }) {
    return this.modal('word read', (card, close) => {
      card.append(el('div', 'pill', title));
      const line = el('div', 'word-line');
      line.append(this.playBtn(this.game.audio, id), arEl('div', 'ar big', ar));
      card.append(line, el('div', 'tr', tr), el('div', 'en', en));
      if (sub) { const s = el('div', 'status'); s.append(this.rich(sub)); card.append(s); }
      const ok = el('button', 'ok', 'Yes!'); ok.onclick = () => close(); card.append(ok);
    });
  }

  // Say it out loud and hear yourself, then the real voice. Optional, never scored, nothing kept.
  speakCard({ ar, tr, en, id }) {
    const audio = this.game.audio;
    let stream = null, url = null, recorder = null;
    const cleanup = () => {
      if (recorder?.state === 'recording') recorder.stop();
      stream?.getTracks().forEach((t) => t.stop());
      if (url) URL.revokeObjectURL(url);
    };
    return this.modal('speak', (card, close) => {
      const done = () => { cleanup(); close(); };
      card.append(el('div', 'pill', 'Say it out loud'));
      const line = el('div', 'word-line');
      line.append(this.playBtn(audio, id), arEl('div', 'ar big', ar));
      card.append(line, el('div', 'tr', tr), el('div', 'en', en));
      const rec = el('button', 'rec', `${MIC}<span>Record</span>`);
      const mine = el('button', 'play big mine hidden', `${PLAY}<span>You, then her</span>`);
      const note = el('div', 'status', 'Say it, then hear yourself beside the real voice. Nothing is kept or sent anywhere.');
      rec.onclick = async (e) => {
        e.stopPropagation();
        if (recorder?.state === 'recording') return;
        try { stream ||= await navigator.mediaDevices.getUserMedia({ audio: true }); } catch {
          note.textContent = 'No microphone here. That is fine: say it to yourself, then press Next.';
          rec.disabled = true; return;
        }
        const chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (ev) => chunks.push(ev.data);
        recorder.onstop = () => {
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
          mine.classList.remove('hidden'); rec.classList.remove('on'); rec.querySelector('span').textContent = 'Again';
        };
        rec.classList.add('on'); rec.querySelector('span').textContent = 'Listening…';
        recorder.start();
        setTimeout(() => recorder.state === 'recording' && recorder.stop(), 2600);
      };
      mine.onclick = (e) => {
        e.stopPropagation();
        if (!url || audio.muted) return;
        const yours = new window.Audio(url);
        yours.onended = () => audio.say(id);
        yours.play().catch(() => {});
      };
      const row = el('div', 'speak-row'); row.append(rec, mine);
      const next = el('button', 'ok', 'Next'); next.onclick = done;
      card.append(row, note, next);
      return (e) => {
        if ([...OK_KEYS, 'Escape', 'KeyX'].includes(e.code)) done();
        if (e.code === 'KeyP') audio.say(id);
      };
    });
  }

  // The end of a trial: passed, or not yet with the words that need another look.
  resultCard({ passed, knew, total, missed, words }) {
    return this.modal('result', (card, close) => {
      card.append(el('div', 'pill', passed ? 'Passed' : 'Not yet'));
      card.append(el('h3', 'result-title', passed ? 'You knew every word' : `You knew ${knew} of ${total}`));
      if (missed.length) {
        card.append(el('div', 'status', 'These need another look. They will come back to you as reviews, then you can try again.'));
        const list = el('div', 'missed');
        for (const id of missed) {
          const r = el('div', 'missed-row');
          r.append(this.playBtn(this.game.audio, id), arEl('span', 'ar', words[id].ar), el('span', '', words[id].en));
          list.append(r);
        }
        card.append(list);
      }
      const ok = el('button', 'ok', passed ? 'Open the road' : 'OK'); ok.onclick = () => close(); card.append(ok);
    });
  }

  // The trial's progress, as in the approved still: words learned and how strong they are in review.
  showProgress({ title, learned, total, ratio, ready }) {
    this.hideProgress();
    const pct = Math.round(ratio * 100);
    const box = el('div', 'progress-panel', `<div class="pp-title">${title}</div>
      <div class="pp-label">Words learned</div><div class="meter"><i style="width:${(learned / total) * 100}%"></i></div><div class="pp-num">${learned} / ${total}</div>
      <div class="pp-label">Strong in review</div><div class="meter"><i style="width:${pct}%"></i></div><div class="pp-num">${pct}% · ${ready ? 'trial ready' : 'not ready yet'}</div>`);
    this.root.appendChild(box);
    this.progressEl = box;
    this.bookBtn.classList.add('away');
  }
  hideProgress() { this.progressEl?.remove(); this.progressEl = null; this.bookBtn.classList.remove('away'); }

  toggleBook(game) {
    if (this.bookOpen) return this.bookOpen();
    if (this.active || !Object.keys(game.save_.words).length) return;
    const WORDS = game.constructor.WORDS;
    let learnId = null;
    this.modal('book', (card, close) => {
      this.bookOpen = () => close();
      card.append(el('div', 'book-title', '<span class="ar" lang="ar" dir="rtl">كَلِمَاتِي</span> My word book'));
      const letters = ALPHABET.filter((l) => game.save_.letters[l] === 'learned');
      if (letters.length) {
        const strip = el('div', 'letters-strip');
        const row = arEl('span', 'ls-row');
        for (const l of letters) row.append(arEl('span', 'ar ls-letter', l));
        strip.append(el('span', 'ls-title', 'Letters you know'), row);
        card.append(strip);
      }
      const pr = progress(game.save_);
      card.append(el('div', 'status book-progress', `Village words: ${pr.learned} of ${pr.total} learned · ${Math.round(pr.ratio * 100)}% strong in review`));
      const list = el('div', 'book-list');
      const entries = Object.entries(game.save_.words).sort((a, b) => (b[1] === 'learned') - (a[1] === 'learned'));
      for (const [id, status] of entries) {
        const w = WORDS[id]; if (!w) continue;
        const r = el('div', `book-row ${status}`);
        r.append(this.iconBox(game.renderer.icon(w.icon)), this.playBtn(game.audio, id));
        r.append(arEl('div', 'ar', w.ar), el('div', 'tr', w.tr), el('div', 'en', w.en));
        if (status === 'heard' && DISTRICT.words.includes(id)) {
          const b = el('button', 'mini', 'Learn'); b.onclick = () => { learnId = id; close(); }; r.append(b);
        } else r.append(el('div', 'tag', game.save_.strong[id] ? 'strong' : status));
        list.append(r);
      }
      card.append(list);
      const n = entries.filter(([, s]) => s === 'learned').length;
      card.append(el('div', 'status', `${entries.length} heard · ${n} learned. Only learned words are ever tested.`));
      const ok = el('button', 'ok', 'Close'); ok.onclick = () => close(); card.append(ok);
      return (e) => { if (['Escape', 'KeyX', 'Tab', 'KeyB', 'Enter', 'KeyE', 'Space'].includes(e.code)) close(); };
    }).then(() => { this.bookOpen = null; if (learnId) game.run(() => game.learnWord(learnId)); });
  }

  endCard({ heard, learned, letters, variant, onAgain }) {
    const back = el('div', 'end');
    back.innerHTML = `<div class="end-in"><div class="ar" lang="ar" dir="rtl">إِلَى الْوَاحَةِ</div>
      <h2>The road to the Oasis is open</h2>
      <p>That is the end of the opening in <b>${variant}</b>.</p>
      <p>${heard} words heard · ${learned} learned${letters ? ` · ${letters} letters read` : ''}</p>
      <div class="end-btns"><button class="again">Play again</button><a class="ok" href="../index.html">Try another variation</a></div></div>`;
    back.querySelector('.again').onclick = onAgain;
    this.root.appendChild(back);
    this.fade(false, 0.6);
  }
}

// The words on top of the world: text box, choices, word cards, word book. Styled per variation by theme tokens.
const AR = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[ \u060C]+[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000));
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';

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
  async say(speaker, text, { audio: sound } = {}) {
    const audio = this.game?.audio;
    const box = el('div', 'textbox');
    if (speaker) box.appendChild(el('div', 'speaker', speaker));
    const body = el('div', 'text');
    box.appendChild(body);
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
        card.classList.remove('word', 'choice', 'pick', 'book', 'teach'); card.classList.add('closing');
        back.classList.add('out'); setTimeout(() => back.remove(), 200); resolve(v);
      };
      const keys = build(card, close);
      this.pushKeys(keys || ((e) => { if (['KeyE', 'Space', 'Enter', 'KeyZ', 'Escape', 'KeyX'].includes(e.code)) close(); }));
      if (!keys) this.advance = () => close();
    });
  }

  wordCard(w, { first, icon, audio, game, id }) {
    audio.word();
    const p = this.modal('word', (card, close) => {
      card.append(this.iconBox(icon));
      const line = el('div', 'word-line');
      const ar = el('div', 'ar big', w.ar); ar.lang = 'ar'; ar.dir = 'rtl';
      const wid = id;
      line.append(this.playBtn(audio, wid), ar);
      card.append(line, el('div', 'tr', w.tr), el('div', 'en', w.en));
      card.append(el('div', 'status', first ? 'New word · added to your word book as <b>heard</b>' : (game.learned(wid) ? 'In your word book · <b>learned</b>' : 'In your word book · heard')));
      const ok = el('button', 'ok', 'OK'); ok.onclick = () => close(); card.append(ok);
      setTimeout(() => audio.say(wid), 250);
    });
    this.refresh();
    return p;
  }
  teachCard(w, { icon, audio, id }) {
    return this.modal('word teach', (card, close) => {
      card.append(el('div', 'steps', '<span class="on">See</span><span class="on">Hear</span><span>Choose</span><span>Ask</span>'));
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

  choose(prompt, options, audio) {
    return this.modal('choice', (card, close) => {
      card.append(el('div', 'prompt', prompt));
      let sel = 0;
      const rows = options.map((o, i) => {
        const r = el('div', 'option');
        const id = o.audio;
        if (id) r.append(this.playBtn(audio, id));
        const t = el('div', 'opt-text');
        const ar = el('div', 'ar', o.ar); ar.lang = 'ar'; ar.dir = 'rtl';
        t.append(ar);
        if (o.tr) t.append(el('div', 'tr', o.tr));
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

  pickPicture(prompt, id, options, audio) {
    return this.modal('pick', (card, close) => {
      const pr = el('div', 'prompt');
      pr.append(this.rich(prompt));
      card.append(pr);
      card.append(this.playBtn(audio, id, true));
      const row = el('div', 'pics');
      let sel = 0;
      const tiles = options.map((o, i) => {
        const t = el('button', 'pic');
        t.append(this.iconBox(o.icon));
        t.dataset.value = String(o.value);
        t.title = o.label || '';
        t.onclick = () => close(o.value);
        t.onpointerenter = () => { sel = i; paint(); };
        row.append(t);
        return t;
      });
      card.append(row);
      const paint = () => tiles.forEach((t, i) => t.classList.toggle('sel', i === sel));
      paint();
      setTimeout(() => audio.say(id), 300);
      return (e) => {
        if (['ArrowLeft', 'KeyA'].includes(e.code)) { sel = (sel + tiles.length - 1) % tiles.length; paint(); audio.select(); }
        if (['ArrowRight', 'KeyD'].includes(e.code)) { sel = (sel + 1) % tiles.length; paint(); audio.select(); }
        if (['KeyP', 'KeyR'].includes(e.code)) audio.say(id);
        if (['KeyE', 'Space', 'Enter', 'KeyZ'].includes(e.code)) close(options[sel].value);
      };
    });
  }

  toggleBook(game) {
    if (this.bookOpen) return this.bookOpen();
    if (this.active || !Object.keys(game.save_.words).length) return;
    const WORDS = game.constructor.WORDS;
    this.modal('book', (card, close) => {
      this.bookOpen = () => close();
      card.append(el('div', 'book-title', '<span class="ar" lang="ar" dir="rtl">كَلِمَاتِي</span> My word book'));
      const list = el('div', 'book-list');
      const entries = Object.entries(game.save_.words).sort((a, b) => (b[1] === 'learned') - (a[1] === 'learned'));
      for (const [id, status] of entries) {
        const w = WORDS[id]; if (!w) continue;
        const r = el('div', `book-row ${status}`);
        r.append(this.iconBox(game.renderer.icon(w.icon)), this.playBtn(game.audio, id));
        const ar = el('div', 'ar', w.ar); ar.lang = 'ar'; ar.dir = 'rtl';
        r.append(ar, el('div', 'tr', w.tr), el('div', 'en', w.en), el('div', 'tag', status));
        list.append(r);
      }
      card.append(list);
      const n = entries.filter(([, s]) => s === 'learned').length;
      card.append(el('div', 'status', `${entries.length} heard · ${n} learned. Only learned words are ever tested.`));
      const ok = el('button', 'ok', 'Close'); ok.onclick = () => close(); card.append(ok);
      return (e) => { if (['Escape', 'KeyX', 'Tab', 'KeyB', 'Enter', 'KeyE', 'Space'].includes(e.code)) close(); };
    }).then(() => { this.bookOpen = null; });
  }

  endCard({ heard, learned, variant, onAgain }) {
    const back = el('div', 'end');
    back.innerHTML = `<div class="end-in"><div class="ar" lang="ar" dir="rtl">إِلَى الْوَاحَةِ</div>
      <h2>The road to the Oasis is open</h2>
      <p>That is the end of the opening in <b>${variant}</b>.</p>
      <p>${heard} words heard · ${learned} learned</p>
      <div class="end-btns"><button class="again">Play again</button><a class="ok" href="../index.html">Try another variation</a></div></div>`;
    back.querySelector('.again').onclick = onAgain;
    this.root.appendChild(back);
    this.fade(false, 0.6);
  }
}

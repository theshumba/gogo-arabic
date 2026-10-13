(() => {
  const root=document.getElementById('root');
  const origins=["http://127.0.0.1:3250"];
  function fail(error){root.replaceChildren();const section=document.createElement('main');section.className='campaign-complete-recovery';section.setAttribute('role','alert');const heading=document.createElement('h1');heading.textContent='The world could not open.';const text=document.createElement('p');text.textContent=error?.message||String(error);const retry=document.createElement('a');retry.href=window.location.pathname+window.location.search;retry.textContent='Try again';const title=document.createElement('a');title.href='/';title.textContent='Choose how to play';section.append(heading,text,retry,title);root.append(section);}
  function choose(mode,view){const url=new URL('/',window.location.origin);url.searchParams.set('mode',mode);if(view)url.searchParams.set('view',view);window.location.assign(url.href);}
  function title(){root.replaceChildren();const main=document.createElement('main');main.className='campaign-complete-title';const heading=document.createElement('h1');heading.textContent='Gogo Arabic';const subtitle=document.createElement('p');subtitle.textContent='Follow the story, or explore the whole world.';const choices=document.createElement('div');choices.className='campaign-complete-choices';for(const mode of ['normal','demo']){const card=document.createElement('section');card.className='campaign-complete-choice';const label=mode==='normal'?'Play normally':'Explore everything';const h=document.createElement('h2');h.textContent=label;const p=document.createElement('p');p.textContent=mode==='normal'?'Continue your own journey, with story and learning progress.':'Visit every built place and try any activity. Your normal save stays separate.';const play=document.createElement('button');play.type='button';play.textContent=label;play.addEventListener('click',()=>choose(mode));const saves=document.createElement('a');saves.href='/?mode='+mode+'&view=saves';saves.textContent='Save and recovery';saves.setAttribute('aria-label',mode==='normal'?'Normal save and recovery':'Exploration save and recovery');card.append(h,p,play,saves);choices.append(card);}const pocketLink=document.createElement('a');pocketLink.href='/?mode=normal&view=pocket';pocketLink.textContent='Gogo Pocket: five minutes with your words';main.append(heading,subtitle,choices,pocketLink);root.append(main);}
  try{
    if(!origins.includes(window.location.origin))throw Error('Open the separate complete game address.');
    const url=new URL(window.location.href);const mode=url.searchParams.get('mode');
    if(mode!=='normal'&&mode!=='demo'){title();return;}
    try{window.sessionStorage.setItem('gogo-play-mode',mode);}catch{}
    const moduleURL=document.getElementById('campaign-complete-bootstrap')?.dataset.entry;
    if(!moduleURL||!/^\/assets\/[A-Za-z0-9._/-]+\.js$/.test(moduleURL)||moduleURL.includes('..'))throw Error('The complete game module is missing.');
    root.textContent='Opening your world...';root.setAttribute('role','status');
    import(moduleURL).then(()=>root.removeAttribute('role')).catch(fail);
  }catch(error){fail(error);}
})();

(function installCampaignCompleteControllerMenu(target) {
  const key = '__GOGO_CAMPAIGN_CONTROLLER_MENU_V1__';
  if (target[key]) return target[key];
  const document = target.document, contexts = new Map();
  let frame = null, ticking = false, focused = typeof document.hasFocus === 'function' ? document.hasFocus() : true;
  let selectedPad = null, armed = false, previous = {}, heldBoundary = false;
  let focusControl = null, editSelect = null, lastScope = null, lastContext = null;
  const marker = 'data-campaign-controller-focus';
  const style = document.createElement('style');
  style.setAttribute('data-campaign-controller-style', 'true');
  style.textContent = '[' + marker + '="true"]{outline:var(--focus-ring)!important;outline-offset:var(--focus-ring-offset)!important;}';
  document.head.append(style);
  const unmark = () => { focusControl?.removeAttribute(marker); focusControl = null; };
  const reset = () => { selectedPad = null; armed = false; previous = {}; editSelect = null; unmark(); };
  const visible = element => {
    if (!element?.isConnected || element.closest('[hidden],[inert],[aria-hidden="true"]') || !element.getClientRects().length) return false;
    const appearance = target.getComputedStyle(element);
    return appearance.display !== 'none' && appearance.visibility !== 'hidden' && appearance.visibility !== 'collapse' && appearance.opacity !== '0';
  };
  const enabled = element => visible(element) && !element.matches(':disabled') && !element.closest('[aria-disabled="true"]');
  const rootFor = context => typeof context.root === 'function' ? context.root() : context.root;
  const active = context => typeof context.active === 'function' ? Boolean(context.active()) : Boolean(context.active);
  const scopeFor = root => {
    const modals = [...root.querySelectorAll('[role="dialog"][aria-modal="true"],[role="alertdialog"][aria-modal="true"]')].filter(visible);
    return modals.at(-1) || root;
  };
  const controls = scope => [...scope.querySelectorAll('button,a[href],select,input:not([type="hidden"]),textarea,summary,[role="button"][tabindex]')].filter(enabled);
  const moveFocus = control => {
    if (!enabled(control)) return;
    unmark(); focusControl = control; control.setAttribute(marker, 'true');
    control.focus({ preventScroll: true });
    control.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
  };
  const holdWorldInput = () => { heldBoundary = true; reset(); };
  const blocksWorld = () => heldBoundary || [...contexts.values()].some(active);
  const pressed = (pad, index) => Boolean(pad.buttons[index]?.pressed || pad.buttons[index]?.value >= 0.5);
  const directionFor = pad => {
    if (pressed(pad, 12)) return 'up';
    if (pressed(pad, 13)) return 'down';
    if (pressed(pad, 14)) return 'left';
    if (pressed(pad, 15)) return 'right';
    const x = pad.axes[0] || 0, y = pad.axes[1] || 0;
    if (Math.max(Math.abs(x), Math.abs(y)) < 0.3) return null;
    return Math.abs(y) >= Math.abs(x) ? y < 0 ? 'up' : 'down' : x < 0 ? 'left' : 'right';
  };
  const selectStep = (select, step) => {
    if (!enabled(select) || select.multiple) return;
    const options = [...select.options].filter(option => !option.disabled && !option.parentElement?.disabled && !option.hidden);
    const index = options.findIndex(option => option.index === select.selectedIndex), next = options[index + step];
    if (!next) return;
    select.selectedIndex = next.index;
    // React's installed change-event implementation uses the native bubbling change for select elements.
    select.dispatchEvent(new target.Event('change', { bubbles: true }));
  };
  const activate = control => {
    if (!enabled(control)) return;
    if (control.tagName === 'SELECT') {
      if (!control.multiple) editSelect = editSelect === control ? null : control;
      return;
    }
    if (control.tagName === 'TEXTAREA' || control.tagName === 'INPUT' && !['button','submit','reset','checkbox','radio','file','image'].includes(control.type)) {
      moveFocus(control); return;
    }
    control.click();
  };
  const navigate = (context, scope, direction) => {
    if (editSelect) { selectStep(editSelect, direction === 'up' || direction === 'left' ? -1 : 1); return; }
    const items = controls(scope); if (!items.length) return;
    const index = items.indexOf(document.activeElement), step = direction === 'up' || direction === 'left' ? -1 : 1;
    moveFocus(items[index < 0 ? step > 0 ? 0 : items.length - 1 : (index + step + items.length) % items.length]);
  };
  const cancel = (context, scope) => {
    if (editSelect) { editSelect = null; return; }
    const control = context.cancelSelector ? [...scope.querySelectorAll(context.cancelSelector)].find(enabled) : null;
    if (control) { holdWorldInput(); control.click(); }
    else if (typeof context.cancel === 'function') { holdWorldInput(); context.cancel(); }
  };
  const tick = () => {
    frame = null;
    if (!contexts.size) return;
    ticking = true;
    try {
      if (!focused || document.hidden) { reset(); return; }
      const ranked = [...contexts.values()].sort((a, b) => (b.priority || 0) - (a.priority || 0));
      const context = ranked.find(row => active(row) && visible(rootFor(row)));
      const world = context ? null : ranked.find(row => !active(row) && typeof row.menu === 'function' && visible(rootFor(row)));
      const scope = context ? scopeFor(rootFor(context)) : null;
      if (scope !== lastScope || context !== lastContext) { reset(); lastScope = scope; lastContext = context; }
      if (editSelect && (!enabled(editSelect) || !scope?.contains(editSelect))) editSelect = null;
      const pads = [...(target.navigator.getGamepads?.() || [])].filter(pad => pad?.connected);
      const pad = pads.find(pad => pad.index === selectedPad) || pads.find(pad => directionFor(pad) || [0,1,2,9].some(index => pressed(pad, index))) || pads[0];
      if (!pad) { reset(); return; }
      if (selectedPad !== pad.index) { reset(); selectedPad = pad.index; }
      const state = { direction: directionFor(pad), a: pressed(pad, 0), b: pressed(pad, 1), tools: pressed(pad, 2), menu: pressed(pad, 9) };
      const neutral = !state.direction && !state.a && !state.b && !state.tools && !state.menu;
      if (!armed) { if (neutral) { armed = true; heldBoundary = false; } previous = state; return; }
      if (context && scope) {
        const items = controls(scope);
        if (!items.includes(document.activeElement) && items.length) moveFocus(items[0]);
        else if (items.includes(document.activeElement) && focusControl !== document.activeElement) moveFocus(document.activeElement);
        if (state.b && !previous.b) cancel(context, scope);
        else if (state.a && !previous.a) {
          const control = document.activeElement;
          if (items.includes(control)) {
            if (control.tagName !== 'SELECT') holdWorldInput();
            activate(control);
          }
        } else if (state.direction && state.direction !== previous.direction) navigate(context, scope, state.direction);
      } else if (world && state.menu && !previous.menu) { holdWorldInput(); world.menu(); }
      else if (world && state.tools && !previous.tools && typeof world.tools === 'function') { holdWorldInput(); world.tools(); }
      previous = state;
    } catch (error) { api.lastError = error?.message || String(error); reset(); }
    finally { ticking = false; if (contexts.size && frame === null) frame = target.requestAnimationFrame(tick); }
  };
  const ensureFrame = () => { if (!ticking && frame === null && contexts.size) frame = target.requestAnimationFrame(tick); };
  const stopEmpty = () => { if (!contexts.size && frame !== null) { target.cancelAnimationFrame(frame); frame = null; reset(); } };
  const blur = () => { focused = false; reset(); };
  const focus = () => { focused = true; reset(); };
  target.addEventListener('blur', blur);
  target.addEventListener('focus', focus);
  target.addEventListener('gamepaddisconnected', reset);
  document.addEventListener('visibilitychange', reset);
  document.addEventListener('pointerdown', reset, true);
  document.addEventListener('keydown', reset, true);
  const api = {
    version: 1, lastError: null, blocksWorld, holdWorldInput,
    refresh: () => { reset(); ensureFrame(); },
    takeoverBootstrap() { contexts.delete('bootstrap-title'); reset(); stopEmpty(); },
    attach(context) {
      if (!context || typeof context.id !== 'string' || !context.id) throw Error('An explicit controller context is required');
      const record = { ...context }; contexts.set(context.id, record); reset(); ensureFrame();
      return () => { if (contexts.get(context.id) === record) contexts.delete(context.id); reset(); stopEmpty(); };
    },
  };
  target[key] = api;
  return api;
})(window);
(() => {
  const root=document.getElementById('root');
  if(!root)return;
  const titleRoot=()=>root.querySelector('.campaign-complete-title,.campaign-complete-recovery[role="alert"]');
  window.__GOGO_CAMPAIGN_CONTROLLER_MENU_V1__.attach({id:'bootstrap-title',priority:0,root:titleRoot,active:()=>Boolean(titleRoot())});
})();

// Private, portable copy of the actual conversation choices. No save or game scripts.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { invitationLine, voices } from '../../../src/revamp/bookshelf/campCard.js';
import { moments } from '../../../src/revamp/bookshelf/seventh/campTalk.js';
import { openings } from '../../../src/revamp/bookshelf/seventh/campArt.js';
const folder = process.env.GOGO_GALLERY_DIR || join(homedir(), 'Desktop');
const artFolder = process.env.GOGO_SHELF_PROOF || '/tmp/gogo-shelf-dec/art';
mkdirSync(folder, { recursive: true });
const labels = [
  'Two boxes of bowls, one teacher and the last bunch of coriander',
  'A receipt kept in a blue book',
  'One missing dirham and a line in the cloth',
  'Seven authors, six stitches and a chair',
  'The mountain in the ledger and two private letters',
  'Which well comes first?',
  'A place kept by the fire',
];
const art = openings.map((key, i) => {
  const data = readFileSync(join(artFolder, '07-' + key + '.png')).toString('base64');
  return `<img alt="${labels[i]}" src="data:image/png;base64,${data}">`;
});
const scenes = Object.entries(moments);
if (art.length !== scenes.length) throw Error('Art mismatch');
const escapeText = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const line = ({ ar, en }) =>
  '<b lang="ar" dir="rtl">' + escapeText(ar) + '</b><span>' + escapeText(en) + '</span>';
writeFileSync(
  join(folder, 'GoGo-Arabic-Widad-Plays.html'),
  `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Widad’s table · GoGo Arabic</title>
<style>
:root{--sky:#191524;--linen:#ffedcf;--light:#f7c058;--shade:#362538;--rule:#855843;--ink:#351f22}
*{box-sizing:border-box}
body{background:var(--sky);color:var(--linen);max-width:1160px;margin:auto;padding:clamp(16px,4vw,50px);font:17px/1.45 system-ui}
header,nav{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
header{border-bottom:1px solid var(--rule);padding-bottom:15px}small,label{font-size:14px}
button,select{font:inherit;color:inherit;background:var(--shade);border:1px solid var(--rule);cursor:pointer;padding:10px 14px;max-width:100%}
button:hover,button:focus-visible,select:focus-visible{outline:2px solid var(--light)}
button[aria-pressed=true]{background:var(--light);color:var(--ink)}h1{font:normal clamp(31px,4vw,53px)/1.08 Georgia;margin:10px 0 25px}strong,small{color:var(--light)}img{display:block;width:100%;image-rendering:pixelated}
article:not([hidden]){display:grid;grid-template-columns:1fr 1fr;gap:4vw;margin-top:32px}b{display:block;font:normal 1.65rem/1.55 'Geeza Pro',serif;text-align:right}span{display:block;font-size:16px;margin-top:4px}
section button{display:block;text-align:left;width:100%;margin:10px 0;padding:11px 16px}
aside{background:var(--linen);color:var(--ink);padding:18px;border-left:5px solid var(--light);margin-top:14px}
aside p{margin:13px 0 0;font-style:italic}
footer{border-top:1px solid var(--rule);margin:30px 0;padding-top:17px;font-size:15px}nav{margin-top:20px}.hide span{display:none}input{accent-color:var(--light)}@media(max-width:770px){article:not([hidden]){grid-template-columns:1fr}img{max-width:450px;margin:auto}
article{margin-top:18px}b{font-size:1.4rem}}
</style>
<header><strong>GoGo Arabic · Camp</strong><small>Grade Seven · On not saying it</small></header>
<nav><select aria-label="Choose a conversation">
${scenes.map(([n, m]) => '<option>' + n + ' · ' + escapeText(m.title) + '</option>').join('')}
<option>28 · Tomorrow at the fire</option></select>
<label><input type="checkbox" checked> English meanings</label></nav>
<main>
${scenes
  .map(
    ([n, m], i) => `<article ${i ? 'hidden' : ''}>
<div><small>Chapter ${n} · ${i + 1} of ${scenes.length}</small>
<h1>${escapeText(m.title)}</h1>${art[i]}<p>${escapeText(m.who)}</p>${line(m.opening)}</div>
<section><strong>Take Widad’s place</strong><p>What would you say or do?</p>
${m.turns.map((o) => '<button aria-pressed="false">' + line(o) + '</button>').join('')}
<div aria-live="polite">
${m.turns.map((o) => '<aside hidden>' + escapeText(m.who) + ' replies' + line(o.reply) + '<p>' + escapeText(o.after) + '</p></aside>').join('')}
</div></section></article>`
  )
  .join('')}
<article hidden>
<div><small>Chapter 28 · Widad’s last word</small>
<h1>Tomorrow at the fire</h1>${art.at(-1)}<p>Widad’s card</p>${line(invitationLine(0))}</div>
<section><strong>Who tells the story tomorrow?</strong>
<p>Try a name or leave a space. Read what Burhan says when you return.</p>
${voices.map((v) => '<button aria-pressed="false">' + line({ ar: v.word, en: v.name }) + '</button>').join('')}
<div aria-live="polite">
${voices.map((v, i) => '<aside hidden>' + line(invitationLine(i + 1)) + '<p>Burhan replies</p>' + line(v) + '</aside>').join('')}
</div></section></article>
</main>
<nav><button id="back">Last card</button><button id="next">Next conversation</button></nav>
<footer>This silent preview keeps no save. In the game, reach Camp and look for the writing table in the record tent. Finish chapter 28 to choose who tells the next story.</footer>
<script>
const chapters=[...document.querySelectorAll('article')],menu=document.querySelector('select');
function pick(i){menu.selectedIndex=(i+chapters.length)%chapters.length;chapters.forEach((a,j)=>a.hidden=j!==menu.selectedIndex);
document.querySelector('#back').textContent=menu.selectedIndex===0?'Last card':'Previous';
document.querySelector('#next').textContent=menu.selectedIndex===chapters.length-1?'First conversation':menu.selectedIndex===chapters.length-2?'Last card':'Next conversation';
window.scrollTo(0,0)}

menu.onchange=()=>pick(menu.selectedIndex);
document.querySelector('#back').onclick=()=>pick(menu.selectedIndex-1);
document.querySelector('#next').onclick=()=>pick(menu.selectedIndex+1);
document.querySelector('input').onchange=e=>document.body.classList.toggle('hide',!e.target.checked);
for(const a of chapters){
const buttons=a.querySelectorAll('section button'),answers=a.querySelectorAll('aside');
buttons.forEach((b,j)=>b.onclick=()=>{buttons.forEach((x,i)=>x.setAttribute('aria-pressed',i===j));answers.forEach((x,i)=>x.hidden=i!==j);answers[j].scrollIntoView({block:'nearest'})});
}
</script></html>`
);

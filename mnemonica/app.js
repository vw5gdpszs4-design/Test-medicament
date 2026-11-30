'use strict';

/* ================= Utilitaires ================= */
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const TS = '︎'; // force l'affichage texte des symboles (pas d'emoji)

const SUITS = {
  C: { sym: '♣', name: 'trèfle', cls: 'club' },
  H: { sym: '♥', name: 'cœur', cls: 'heart' },
  S: { sym: '♠', name: 'pique', cls: 'spade' },
  D: { sym: '♦', name: 'carreau', cls: 'diamond' },
};
const VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const VALUE_SHORT = { A: 'A', J: 'V', Q: 'D', K: 'R' };
const VALUE_NAME = { A: 'As', J: 'Valet', Q: 'Dame', K: 'Roi' };
const DEFAULT_BLUR = { x: 50, y: 50, rx: 27, ry: 36 };
const BLOCKS = [[1, 13, '1–13'], [14, 26, '14–26'], [27, 39, '27–39'], [40, 52, '40–52']];

const byN = {};
MNEMONICA.forEach(x => { byN[x.n] = x; });

const parseCard = c => ({ v: c.slice(0, -1), s: c.slice(-1) });
const short = v => VALUE_SHORT[v] || v;
const sym = s => SUITS[s].sym + TS;
const cardName = c => { const { v, s } = parseCard(c); return `${VALUE_NAME[v] || v} de ${SUITS[s].name}`; };
const cc = c => { const { v, s } = parseCard(c); return `<span class="cc ${SUITS[s].cls}">${short(v)}${sym(s)}</span>`; };

function pcard(c, size = 'lg') {
  const { v, s } = parseCard(c);
  const S = SUITS[s], sv = short(v);
  return `<div class="pcard ${size} ${S.cls}">
    <span class="corner tl">${sv}<br>${sym(s)}</span>
    <span class="center"><span class="cv">${sv}</span><span class="cs">${sym(s)}</span></span>
    <span class="corner br">${sv}<br>${sym(s)}</span></div>`;
}

const imgSrc = n => `images/${String(n).padStart(2, '0')}.png`;
window.picFail = img => { const p = img.closest('.pic'); if (p) p.classList.add('missing'); };

function picHTML(x, { blur = false } = {}) {
  const { v, s } = parseCard(x.c);
  const b = Object.assign({}, DEFAULT_BLUR, x.blur || {});
  const ph = blur
    ? `<div class="ph-suit q">?</div>`
    : `<div class="ph-suit ${SUITS[s].cls}">${short(v)}${sym(s)}</div>`;
  return `<div class="pic">
    <img src="${imgSrc(x.n)}" alt="${x.scene}" onerror="picFail(this)" draggable="false">
    ${blur ? `<img class="blurlayer" src="${imgSrc(x.n)}" alt="" draggable="false" onerror="this.remove()"
      style="--bx:${b.x}%;--by:${b.y}%;--rx:${b.rx}%;--ry:${b.ry}%">` : ''}
    <div class="ph">${ph}<div class="ph-scene">${x.scene}</div><div class="ph-note">Image à venir</div></div>
  </div>`;
}

function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

let toastTimer;
function toast(msg, bad = false) {
  const t = $('#toast');
  t.textContent = msg;
  t.className = 'show' + (bad ? ' bad' : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.className = bad ? 'bad' : ''; }, 1600);
}

function burst(chars = ['✨', '🎉', '⭐', '🔥']) {
  for (let i = 0; i < 16; i++) {
    const e = document.createElement('span');
    e.className = 'burst';
    e.textContent = chars[i % chars.length];
    const a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 120;
    e.style.setProperty('--dx', Math.cos(a) * d + 'px');
    e.style.setProperty('--dy', Math.sin(a) * d + 'px');
    e.style.setProperty('--rot', (Math.random() * 360 - 180) + 'deg');
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 1100);
  }
}

function swipe(el, cb) {
  let x0 = null, y0 = 0;
  el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) cb(dx < 0 ? 1 : -1);
  });
}

/* ================= Stockage ================= */
const store = {
  get(k, d) { try { const v = localStorage.getItem('mnemo.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('mnemo.' + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } },
};
let stats = store.get('stats', {}); // n -> { ok, ko, streak }

function record(n, perfect) {
  const s = stats[n] || { ok: 0, ko: 0, streak: 0 };
  if (perfect) { s.ok++; s.streak++; } else { s.ko++; s.streak = 0; }
  stats[n] = s;
  store.set('stats', stats);
}
const mastered = n => (stats[n] && stats[n].streak >= 3);
const totalAnswers = () => Object.values(stats).reduce((t, s) => t + s.ok + s.ko, 0);

const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const doneToday = () => store.get('days', []).includes(dayKey());
function streak() {
  const days = new Set(store.get('days', []));
  const d = new Date();
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let s = 0;
  while (days.has(dayKey(d))) { s++; d.setDate(d.getDate() - 1); }
  return s;
}

/* ================= Routeur ================= */
let actions = {};
let teardown = null;

function render(html, acts) {
  app.innerHTML = html;
  actions = acts || {};
}
app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b || !app.contains(b) || b.disabled) return;
  const fn = actions[b.dataset.act];
  if (fn) fn(b, e);
});

const go = path => { location.hash = '#/' + path; };
const replace = path => { location.replace('#/' + path); };

const routes = [
  [/^$/, () => home()],
  [/^galerie$/, () => gallery()],
  [/^galerie\/(\d+)$/, m => detail(+m[1])],
  [/^entrainement$/, () => trainSetup()],
  [/^entrainement\/jeu$/, () => trainPlay()],
  [/^jour$/, () => daily()],
];

function route() {
  if (teardown) { teardown(); teardown = null; }
  const h = location.hash.replace(/^#\/?/, '');
  const r = routes.find(([re]) => re.test(h));
  window.scrollTo(0, 0);
  if (r) r[1](h.match(r[0])); else home();
}
window.addEventListener('hashchange', route);

const topbar = (title, right = '') =>
  `<div class="topbar"><button class="iconbtn" data-act="back" aria-label="Retour">‹</button><h2>${title}</h2>${right}</div>`;

/* ================= Accueil ================= */
function home() {
  const m = MNEMONICA.filter(x => mastered(x.n)).length;
  const st = streak();
  const done = doneToday();
  render(`<div class="screen">
    <header class="hero">
      <div class="fan">${pcard('4C', 'sm')}${pcard('2H', 'sm')}${pcard('7D', 'sm')}</div>
      <h1>Mnemonica</h1>
      <p>L'ordre de Tamariz, carte après carte, en images</p>
    </header>
    <div class="stats">
      <div class="stat"><b>🔥 ${st}</b><span>jour${st > 1 ? 's' : ''} de suite</span></div>
      <div class="stat"><b>${m}<small>/52</small></b><span>maîtrisées</span></div>
      <div class="stat"><b>${totalAnswers()}</b><span>réponses</span></div>
    </div>
    <button class="tile hl" data-act="daily">
      <div class="ic">☀️</div>
      <div><h3>Apprentissage du jour</h3><p>13 images à regarder défiler</p></div>
      <span class="badge ${done ? 'ok' : ''}">${done ? '✓ Fait' : 'À faire'}</span>
    </button>
    <button class="tile" data-act="train">
      <div class="ic">🎯</div>
      <div><h3>Entraînement</h3><p>Retrouve la position ou la carte</p></div>
    </button>
    <button class="tile" data-act="gallery">
      <div class="ic">🖼️</div>
      <div><h3>Galerie</h3><p>Les 52 images et leur explication</p></div>
    </button>
    <p class="foot">Une carte est « maîtrisée » après 3 bonnes réponses d'affilée, du premier coup et sans aide.</p>
  </div>`, {
    daily: () => go('jour'),
    train: () => go('entrainement'),
    gallery: () => go('galerie'),
  });
}

/* ================= Galerie ================= */
function gallery() {
  const b = store.get('gblock', -1);
  const items = b < 0 ? MNEMONICA : MNEMONICA.filter(x => x.n >= BLOCKS[b][0] && x.n <= BLOCKS[b][1]);
  const chips = [[-1, 'Tout'], ...BLOCKS.map((B, i) => [i, B[2]])];
  render(`<div class="screen">
    ${topbar('Galerie')}
    <div class="chips">${chips.map(([i, l]) => `<button class="chipbtn ${i === b ? 'on' : ''}" data-act="block" data-i="${i}">${l}</button>`).join('')}</div>
    <div class="grid">${items.map(x => `
      <button class="thumb" data-act="open" data-n="${x.n}">
        ${picHTML(x)}<span class="num">${x.n}</span>${cc(x.c)}${mastered(x.n) ? '<span class="mastered">⭐</span>' : ''}
      </button>`).join('')}
    </div>
  </div>`, {
    back: () => go(''),
    block: el => { store.set('gblock', +el.dataset.i); gallery(); },
    open: el => go('galerie/' + el.dataset.n),
  });
}

function detail(n) {
  const x = byN[n];
  if (!x) return replace('galerie');
  const prev = n === 1 ? 52 : n - 1, next = n === 52 ? 1 : n + 1;
  render(`<div class="screen detail">
    ${topbar('Galerie', `<span class="muted">${n} / 52</span>`)}
    ${picHTML(x)}
    <div class="dhead">
      <div class="dnum">${n}</div>
      ${pcard(x.c, 'sm')}
      <div><div class="dname">${cardName(x.c)}</div>${mastered(n) ? '<div class="muted">⭐ Maîtrisée</div>' : ''}</div>
    </div>
    <div class="why"><b>${n} = ${x.scene}</b> · ${x.why}</div>
    <p class="desc">${x.desc}</p>
    <div class="actions">
      <button class="btn" data-act="prev">‹ ${prev}</button>
      <button class="btn" data-act="next">${next} ›</button>
    </div>
  </div>`, {
    back: () => go('galerie'),
    prev: () => replace('galerie/' + prev),
    next: () => replace('galerie/' + next),
  });
  swipe($('.detail'), d => replace('galerie/' + (d > 0 ? next : prev)));
}

/* ================= Entraînement : réglages ================= */
const prefs = () => Object.assign({ mode: 'card', blocks: [0, 1, 2, 3], len: 13 }, store.get('prefs', {}));
const poolFromBlocks = blocks =>
  MNEMONICA.filter(x => blocks.some(i => x.n >= BLOCKS[i][0] && x.n <= BLOCKS[i][1])).map(x => x.n);
let pendingTrain = null;

function trainSetup() {
  const p = prefs();
  const modes = [
    ['card', '🃏 → 🔢', 'On te montre la carte', 'Tu donnes sa position'],
    ['pos', '🔢 → 🃏', 'On te donne la position', 'Tu retrouves la carte'],
    ['mix', '🔀', 'Les deux mélangés', 'Le vrai test'],
  ];
  const lens = [[13, '13'], [26, '26'], [52, '52'], [0, '∞']];
  render(`<div class="screen">
    ${topbar('Entraînement')}
    <div class="section"><h4>Ce qu'on te donne</h4>
      ${modes.map(([k, ic, t, s]) => `<button class="opt ${p.mode === k ? 'on' : ''}" data-act="mode" data-k="${k}">
        <span class="ic">${ic}</span><span><b>${t}</b><span>${s}</span></span></button>`).join('')}
    </div>
    <div class="section"><h4>Positions à travailler</h4>
      <div class="seg">${BLOCKS.map((B, i) => `<button class="${p.blocks.includes(i) ? 'on' : ''}" data-act="blk" data-i="${i}">${B[2]}</button>`).join('')}</div>
    </div>
    <div class="section"><h4>Nombre de questions</h4>
      <div class="seg">${lens.map(([v, l]) => `<button class="${p.len === v ? 'on' : ''}" data-act="len" data-v="${v}">${l}</button>`).join('')}</div>
    </div>
    <button class="btn gold big" data-act="start">C'est parti !</button>
  </div>`, {
    back: () => go(''),
    mode: el => { store.set('prefs', { ...p, mode: el.dataset.k }); trainSetup(); },
    blk: el => {
      const i = +el.dataset.i;
      let b = p.blocks.includes(i) ? p.blocks.filter(x => x !== i) : [...p.blocks, i].sort();
      if (!b.length) { toast('Garde au moins un groupe'); return; }
      store.set('prefs', { ...p, blocks: b }); trainSetup();
    },
    len: el => { store.set('prefs', { ...p, len: +el.dataset.v }); trainSetup(); },
    start: () => { pendingTrain = null; go('entrainement/jeu'); },
  });
}

/* ================= Entraînement : jeu ================= */
let T = null;

function trainPlay() {
  let cfg = pendingTrain;
  if (!cfg) { const p = prefs(); cfg = { mode: p.mode, len: p.len, pool: poolFromBlocks(p.blocks) }; }
  pendingTrain = null;
  T = { cfg, mode: cfg.mode, len: cfg.len, pool: cfg.pool, deck: [], i: 0, perfect: 0, combo: 0, best: 0, missed: [], q: null, auto: null };
  teardown = () => clearTimeout(T && T.auto);
  nextQ();
}

function drawCard() {
  if (!T.deck.length) {
    let d = shuffle(T.pool);
    // Les cartes ratées souvent reviennent plus vite
    d.sort((a, b) => weakness(b) - weakness(a) + (Math.random() - .5) * 2);
    if (T.q && d.length > 1 && d[0] === T.q.n) d.push(d.shift());
    T.deck = d;
  }
  return T.deck.shift();
}
function weakness(n) {
  const s = stats[n];
  if (!s) return .5;
  return s.ko / (1 + s.ok) - (mastered(n) ? .5 : 0);
}

function nextQ() {
  if (T.len && T.i >= T.len) return summary();
  const n = drawCard();
  const kind = T.mode === 'mix' ? (Math.random() < .5 ? 'card' : 'pos') : T.mode;
  T.q = { n, kind, tries: 0, helped: false, input: '', sel: { v: null, s: null }, done: false };
  renderQ();
}

function renderQ() {
  const q = T.q, x = byN[q.n];
  const prog = T.len ? (T.i / T.len) * 100 : 0;
  const head = `<div class="playbar">
    <button class="iconbtn" data-act="quit" aria-label="Terminer">✕</button>
    <div class="progress"><i style="width:${prog}%"></i></div>
    <div class="counter">${T.len ? `${T.i + 1}/${T.len}` : `#${T.i + 1}`}</div>
    <div class="combo ${T.combo >= 3 ? 'hot' : ''}">🔥${T.combo}</div>
  </div>`;
  let stage, input;
  if (q.kind === 'card') {
    stage = `<p class="ask">Quelle est la position ${q.helped ? 'du ' + cc(x.c) : 'de cette carte'} ?</p>
      <div class="stage">${q.helped ? `<div class="hintpic">${picHTML(x)}</div>` : pcard(x.c)}</div>`;
    input = `<div class="answer" id="ans">${ansText()}</div>
      <div class="keypad">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button class="key" data-act="d" data-d="${d}">${d}</button>`).join('')}
        <button class="key" data-act="del" aria-label="Effacer">⌫</button>
        <button class="key" data-act="d" data-d="0">0</button>
        <button class="key ok" data-act="ok">OK</button>
      </div>`;
  } else {
    stage = `<p class="ask">Quelle carte est en position…</p>
      <div class="stage">${q.helped
        ? `<div class="hintwrap"><div class="bignum">${q.n}</div><div class="hintpic">${picHTML(x, { blur: true })}</div></div>`
        : `<div class="bignum">${q.n}</div>`}</div>`;
    input = `<div class="picker">
      <div class="vals">${VALUES.map(v => `<button class="val ${q.sel.v === v ? 'on' : ''}" data-act="v" data-v="${v}">${short(v)}</button>`).join('')}</div>
      <div class="suits">${Object.keys(SUITS).map(s => `<button class="suit ${SUITS[s].cls} ${q.sel.s === s ? 'on' : ''}" data-act="s" data-s="${s}" aria-label="${SUITS[s].name}">${sym(s)}</button>`).join('')}</div>
    </div>`;
  }
  render(`<div class="screen play">${head}${stage}<div id="iz">${input}</div>
    <div class="actions">
      <button class="btn" data-act="help" ${q.helped ? 'disabled' : ''}>💡 Aide</button>
      <button class="btn" data-act="giveup">🏳️ Réponse</button>
    </div>
  </div>`, playActions);
}

const ansText = () => T.q.input || '<span class="q">?</span>';
function updAns() { const a = $('#ans'); if (a) a.innerHTML = ansText(); }
function updPicker() {
  app.querySelectorAll('.val').forEach(b => b.classList.toggle('on', b.dataset.v === T.q.sel.v));
  app.querySelectorAll('.suit').forEach(b => b.classList.toggle('on', b.dataset.s === T.q.sel.s));
}

const playActions = {
  quit: () => { if (T.i > 0 || (T.q && T.q.done)) summary(); else go('entrainement'); },
  d: el => {
    const q = T.q;
    if (q.done || q.input.length >= 2) return;
    if (!q.input && el.dataset.d === '0') return;
    q.input += el.dataset.d;
    updAns();
    // Validation automatique dès que la réponse ne peut plus s'allonger (6 à 9, ou 2 chiffres)
    if (q.input.length === 2 || +q.input * 10 > 52) submitPos();
  },
  del: () => { T.q.input = T.q.input.slice(0, -1); updAns(); },
  ok: () => { if (T.q.input) submitPos(); },
  help: () => { T.q.helped = true; renderQ(); },
  giveup: () => { if (!T.q.done) resolve(false); },
  v: el => { if (T.q.done) return; T.q.sel.v = el.dataset.v; updPicker(); checkSel(); },
  s: el => { if (T.q.done) return; T.q.sel.s = el.dataset.s; updPicker(); checkSel(); },
  next: () => advance(),
  review: el => { go('galerie/' + el.dataset.n); },
};

function submitPos() {
  const q = T.q, v = +q.input;
  if (v === q.n) return resolve(true);
  wrong(v < 1 || v > 52 ? 'Entre un nombre de 1 à 52' : `Non, ce n'est pas ${v}`);
}

function checkSel() {
  const q = T.q;
  if (!q.sel.v || !q.sel.s) return;
  const code = q.sel.v + q.sel.s;
  if (code === byN[q.n].c) return resolve(true);
  wrong(`Non, ce n'est pas le ${short(q.sel.v)}${sym(q.sel.s)}`);
}

function wrong(msg) {
  const q = T.q;
  q.tries++;
  q.input = '';
  q.sel = { v: null, s: null };
  updAns(); updPicker();
  const z = $('#iz');
  z.classList.remove('shake'); void z.offsetWidth; z.classList.add('shake');
  if (navigator.vibrate) navigator.vibrate(80);
  toast(msg, true);
}

function resolve(found) {
  const q = T.q;
  q.done = true;
  const perfect = found && q.tries === 0 && !q.helped;
  record(q.n, perfect);
  if (perfect) {
    T.perfect++; T.combo++; T.best = Math.max(T.best, T.combo);
    if (T.combo % 5 === 0) { burst(); toast(`🔥 Combo ×${T.combo} !`); }
  } else {
    T.combo = 0;
    if (!T.missed.includes(q.n)) T.missed.push(q.n);
  }
  const x = byN[q.n];
  const title = perfect ? '✨ Parfait !' : found ? '✓ Trouvé !' : 'La réponse était…';
  const AUTO = 1800;
  app.insertAdjacentHTML('beforeend', `<div class="sheet-back"><div class="sheet">
    <h3 class="${found ? 'good' : 'bad'}">${title}</h3>
    ${picHTML(x)}
    <div class="dhead"><div class="dnum">${x.n}</div>${pcard(x.c, 'sm')}<div><div class="dname">${cardName(x.c)}</div><div class="muted">${x.scene} · ${x.why}</div></div></div>
    <p class="desc">${x.desc}</p>
    <div class="actions"><button class="btn gold big" data-act="next">Suivant →</button></div>
    ${perfect ? `<div class="autobar"><i style="animation-duration:${AUTO}ms"></i></div>` : ''}
  </div></div>`);
  if (perfect) T.auto = setTimeout(advance, AUTO);
}

function advance() {
  clearTimeout(T.auto);
  T.i++;
  nextQ();
}

function summary() {
  clearTimeout(T.auto);
  const answered = T.i + (T.q && T.q.done ? 1 : 0);
  const ratio = answered ? T.perfect / answered : 0;
  const stars = ratio >= .9 ? 3 : ratio >= .6 ? 2 : answered ? 1 : 0;
  const msg = ['Continue, ça va venir !', 'Pas mal du tout !', 'Très bien !', 'Impressionnant !'][stars];
  if (stars === 3) burst(['⭐', '✨', '🎉']);
  render(`<div class="screen">
    <div class="result">
      <div class="stars">${'⭐'.repeat(stars)}${'<span style="opacity:.25">⭐</span>'.repeat(3 - stars)}</div>
      <h2>${msg}</h2>
      <p>${T.perfect} / ${answered} du premier coup sans aide · meilleur combo 🔥${T.best}</p>
    </div>
    ${T.missed.length ? `<div class="missed"><h4 class="muted">À revoir (${T.missed.length})</h4>
      <div class="grid">${T.missed.map(n => `<button class="thumb" data-act="review" data-n="${n}">${picHTML(byN[n])}<span class="num">${n}</span>${cc(byN[n].c)}</button>`).join('')}</div></div>` : ''}
    <div class="actions" style="margin-top:22px">
      <button class="btn" data-act="home">Accueil</button>
      <button class="btn gold" data-act="again">Rejouer</button>
    </div>
    ${T.missed.length ? `<button class="btn big" style="margin-top:10px" data-act="errors">🔁 Retravailler les erreurs</button>` : ''}
  </div>`, {
    home: () => go(''),
    again: () => { pendingTrain = T.cfg; trainPlay(); },
    errors: () => { pendingTrain = { mode: T.cfg.mode, pool: T.missed.slice(), len: T.missed.length }; trainPlay(); },
    review: el => go('galerie/' + el.dataset.n),
  });
}

/* ================= Apprentissage du jour ================= */
function dailyIds() {
  const k = dayKey();
  const d = store.get('daily', null);
  if (d && d.date === k && d.ids && d.ids.length === 13) return d.ids;
  const seen = store.get('seen', {});
  let pool = MNEMONICA.map(x => x.n);
  const ids = [];
  while (ids.length < 13) {
    const w = pool.map(n => (mastered(n) ? .35 : 1) / (1 + (seen[n] || 0) * .5));
    let r = Math.random() * w.reduce((a, b) => a + b, 0), i = 0;
    while (r > w[i] && i < w.length - 1) { r -= w[i]; i++; }
    ids.push(pool[i]);
    pool = pool.filter((_, j) => j !== i);
  }
  store.set('daily', { date: k, ids });
  return ids;
}

function daily() {
  const ids = dailyIds();
  const DUR = 8000;
  let i = 0, el = 0, last = performance.now(), paused = false, raf = 0;
  render(`<div class="story">
    <div class="segs">${ids.map(() => '<i><b></b></i>').join('')}</div>
    <div class="story-head"><span class="muted" id="sc"></span><button class="iconbtn" data-act="close" aria-label="Fermer">✕</button></div>
    <div class="story-body" id="sb"></div>
    <div class="story-hint" id="sh">Touche à droite pour avancer, à gauche pour revenir.<br>Maintiens le doigt pour faire une pause.</div>
    <div class="tapzones"><div data-z="prev"></div><div data-z="next"></div></div>
  </div>`, { close: () => go('') });

  const segs = [...app.querySelectorAll('.segs b')];
  const story = $('.story');
  const seen = store.get('seen', {});

  function show() {
    const x = byN[ids[i]];
    $('#sb').innerHTML = `<div class="fresh">
      <div class="story-title"><div class="dnum">${x.n}</div>${pcard(x.c, 'sm')}<div class="dname">${cardName(x.c)}</div></div>
    </div>
    ${picHTML(x)}
    <div class="why"><b>${x.n} = ${x.scene}</b> · ${x.why}</div>
    <p class="desc">${x.desc}</p>`;
    $('#sc').textContent = `${i + 1} / ${ids.length}`;
    segs.forEach((s, j) => { s.style.width = j < i ? '100%' : '0%'; });
    el = 0;
    seen[x.n] = (seen[x.n] || 0) + 1;
    store.set('seen', seen);
    if (i > 0) $('#sh').style.opacity = 0;
  }
  function step(d) {
    i = Math.max(0, i + d);
    if (i >= ids.length) { cancelAnimationFrame(raf); return finishDaily(ids); }
    show();
  }
  function tick(t) {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(100, t - last);
    last = t;
    if (paused || document.hidden) return;
    el += dt;
    segs[i].style.width = Math.min(100, (el / DUR) * 100) + '%';
    if (el >= DUR) step(1);
  }

  const tz = $('.tapzones');
  let downAt = 0, holdTimer = 0;
  tz.addEventListener('pointerdown', () => {
    downAt = Date.now();
    holdTimer = setTimeout(() => { paused = true; story.classList.add('paused'); }, 220);
  });
  const release = (e, tap) => {
    clearTimeout(holdTimer);
    const wasHold = paused;
    paused = false;
    story.classList.remove('paused');
    if (tap && !wasHold && Date.now() - downAt < 220) step(e.target.dataset.z === 'prev' ? -1 : 1);
  };
  tz.addEventListener('pointerup', e => release(e, true));
  tz.addEventListener('pointercancel', e => release(e, false));
  tz.addEventListener('contextmenu', e => e.preventDefault());

  show();
  raf = requestAnimationFrame(tick);
  teardown = () => cancelAnimationFrame(raf);
}

function finishDaily(ids) {
  const days = store.get('days', []);
  if (!days.includes(dayKey())) { days.push(dayKey()); store.set('days', days.slice(-400)); }
  burst(['☀️', '✨', '🃏']);
  const st = streak();
  render(`<div class="screen">
    <div class="result">
      <div class="stars">🎉</div>
      <h2>Images du jour vues !</h2>
      <p>🔥 ${st} jour${st > 1 ? 's' : ''} de suite. Reviens demain pour 13 nouvelles images.</p>
    </div>
    <button class="btn gold big" style="margin-top:16px" data-act="quiz">🎯 Me tester sur ces 13 cartes</button>
    <div class="actions">
      <button class="btn" data-act="home">Accueil</button>
      <button class="btn" data-act="again">↺ Revoir</button>
    </div>
    <h4 class="muted" style="margin:22px 0 10px">Les cartes du jour</h4>
    <div class="grid">${ids.map(n => `<button class="thumb" data-act="open" data-n="${n}">${picHTML(byN[n])}<span class="num">${n}</span>${cc(byN[n].c)}</button>`).join('')}</div>
  </div>`, {
    home: () => go(''),
    again: () => daily(),
    open: el => go('galerie/' + el.dataset.n),
    quiz: () => { pendingTrain = { mode: 'mix', pool: ids.slice(), len: 13 }; go('entrainement/jeu'); },
  });
}

/* ================= Démarrage ================= */
route();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

(() => {
  'use strict';
  const app = document.getElementById('app');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Меша, али никад не враћа исти редослед (да задатак не буде већ решен).
  const scramble = a => { if (a.length < 2 || a.every(x => x === a[0])) return a.slice(); let s; do { s = shuffle(a); } while (s.every((x, i) => x === a[i])); return s; };
  const pickSome = (a, n) => shuffle(a).slice(0, n);

  // ---------- Садржај ----------
  const KID = window.KID.map(t => ({
    id: t.id, name: t.name, icon: t.icon,
    words: t.words.map(([en, sr, pic]) => ({ id: 'kw:' + en, en, sr, pic })),
    sentences: t.sentences.map(([en, sr]) => ({ id: 'ks:' + en, en, sr }))
  }));
  const PHRASES = window.PHRASES.map(t => ({
    id: t.id, lvl: t.lvl, name: t.name, icon: t.icon,
    items: t.items.map(([en, sr, alts]) => ({ id: 'ap:' + en, en, sr, alts: alts || [] }))
  }));
  const GRAMMAR = window.GRAMMAR.map(l => ({
    id: l.id, lvl: l.lvl, name: l.name, sub: l.sub, html: l.html,
    ex: l.ex.map(e => Object.assign({ id: 'ag:' + e.q }, e))
  }));

  // ---------- Напредак (чува се у прегледачу) ----------
  const KEY = 'ucimo-engleski.v1';
  const blank = () => ({ items: {}, stars: {}, streak: 0, last: 0 });
  let db = null;
  try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* нема сачуваног */ }
  if (!db || typeof db !== 'object') db = {};
  ['kid', 'adult'].forEach(p => { db[p] = Object.assign(blank(), db[p]); });
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* не може да се сачува */ } };
  const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };
  const GAPS = [0, 1, 2, 4, 8, 16]; // дани до следећег понављања
  function record(p, id, ok) {
    const it = db[p].items[id] || { b: 0, d: 0 };
    if (ok) { it.b = Math.min(5, it.b + 1); it.d = today() + GAPS[it.b]; } else { it.b = 0; it.d = today(); }
    db[p].items[id] = it; save();
  }
  function touchStreak(p) {
    const t = today(), s = db[p];
    if (s.last === t) return;
    s.streak = s.last === t - 1 ? s.streak + 1 : 1;
    s.last = t; save();
  }
  const streakNow = p => (db[p].last >= today() - 1 ? db[p].streak : 0);
  // Српска множина: 1 дан, 2 дана, 5 дана, 21 дан.
  const plural = (n, one, few, many) => (n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many);
  const daysTxt = n => plural(n, 'дан', 'дана', 'дана') + ' заредом';
  const stars = (p, key) => db[p].stars[key] || 0;
  const starStr = n => '<span class="stars">' + '★'.repeat(n) + '<i>' + '★'.repeat(3 - n) + '</i></span>';

  // ---------- Поређење текста ----------
  const CONTR = {
    "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is', "she's": 'she is',
    "it's": 'it is', "that's": 'that is', "what's": 'what is', "where's": 'where is', "there's": 'there is',
    "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not', "aren't": 'are not',
    "wasn't": 'was not', "weren't": 'were not', "haven't": 'have not', "hasn't": 'has not', "won't": 'will not',
    "can't": 'can not', cannot: 'can not', "couldn't": 'could not', "shouldn't": 'should not', "wouldn't": 'would not',
    "mustn't": 'must not', "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
    "i'll": 'i will', "you'll": 'you will', "he'll": 'he will', "she'll": 'she will', "we'll": 'we will',
    "they'll": 'they will', "it'll": 'it will', "i'd": 'i would', "let's": 'let us'
  };
  const norm = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim()
    .split(' ').map(w => CONTR[w] || w).join(' ');
  const sameText = (a, b) => norm(a) === norm(b);

  // За говор: бројеви и речи које исто звуче рачунају се као исте.
  const DIGITS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const HOMO = {};
  [['two', 'too', 'to'], ['four', 'for'], ['eight', 'ate'], ['one', 'won'], ['red', 'read'], ['blue', 'blew'],
    ['sun', 'son'], ['sea', 'see'], ['eye', 'i'], ['hair', 'hare'], ['bear', 'bare'], ['write', 'right'],
    ['nose', 'knows'], ['flower', 'flour'], ['buy', 'by', 'bye'], ['meet', 'meat'], ['know', 'no'], ['hour', 'our'],
    ['there', 'their'], ['centre', 'center'], ['film', 'movie']]
    .forEach(g => g.forEach(w => { HOMO[w] = g[0]; }));
  const snorm = s => norm(s).split(' ').map(w => (/^\d+$/.test(w) && DIGITS[+w]) || w).map(w => HOMO[w] || w);
  function speechScore(target, alts) {
    const tw = snorm(target);
    let best = { n: -1, heard: alts[0] || '', hits: tw.map(() => false) };
    alts.forEach(a => {
      const set = new Set(snorm(a));
      const hits = tw.map(w => set.has(w));
      const n = hits.filter(Boolean).length;
      if (n > best.n) best = { n, heard: a, hits };
    });
    best.pass = tw.length === 1 ? best.n === 1 : best.n / tw.length >= 0.8;
    return best;
  }

  // ---------- Заједнички делови приказа ----------
  const picHtml = (pic, cls) => {
    if (!pic) return '';
    if (pic[0] === '#') return `<span class="pic swatch ${cls || ''}" style="background:${pic}"></span>`;
    return `<span class="pic ${/^\d+$/.test(pic) ? 'num' : ''} ${cls || ''}">${esc(pic)}</span>`;
  };
  const top = (title, back, right) => `<header class="top">
    ${back !== null ? `<a class="back" href="#${back}" aria-label="Назад">‹</a>` : '<span></span>'}
    <h1>${esc(title)}</h1><span class="right">${right || ''}</span></header>`;
  const audioBtns = () => `<div class="audio">
    <button class="round" data-say="1" aria-label="Послушај">🔊</button>
    <button class="round small" data-say="slow" aria-label="Послушај споро">🐢</button></div>`;
  function wireAudio(root, text) {
    root.querySelectorAll('[data-say]').forEach(b => { b.onclick = () => Speech.say(text, b.dataset.say === 'slow'); });
  }
  function go(hash) { if (location.hash.slice(1) === hash) render(); else location.hash = hash; }
  function setTheme(p) { document.body.className = p ? 'theme-' + p : ''; }

  // ---------- Грађење задатака ----------
  const wordOpt = w => ({ key: w.id, pic: w.pic, label: w.sr });
  const exListen = (w, pool) => ({
    type: 'choose', id: w.id, prompt: 'Слушај и изабери', audio: w.en, reveal: w.en,
    options: shuffle([w].concat(pickSome(pool.filter(x => x.id !== w.id), 3))).map(wordOpt), answer: w.id
  });
  const exLetters = w => ({
    type: 'tiles', id: w.id, prompt: 'Сложи реч', pic: w.pic, sr: w.sr, audio: w.en,
    pieces: w.en.replace(/ /g, '').split(''), sep: '', target: w.en, letters: true
  });
  const exSentTiles = (s, plain) => ({
    type: 'tiles', id: s.id, prompt: 'Поређај речи', sr: s.sr, sayAfter: s.en, target: s.en,
    pieces: plain ? norm(s.en).split(' ') : s.en.split(' '), sep: ' '
  });
  const exType = s => ({ type: 'type', id: s.id, prompt: 'Напиши на енглеском', sr: s.sr, target: s.en, alts: s.alts, sayAfter: s.en, selfOk: true });
  const exDict = s => ({ type: 'type', id: s.id, prompt: 'Напиши оно што чујеш', audio: s.en, target: s.en, alts: [], srAfter: s.sr });
  const exSpeak = (x, kid) => ({ type: 'speak', id: x.id, prompt: 'Слушај и понови', pic: x.pic, target: x.en, sr: x.sr, kid });
  const exGramChoose = e => ({ type: 'choose', id: e.id, prompt: 'Изабери тачан одговор', text: e.q, options: shuffle(e.o).map(o => ({ key: o, label: o })), answer: e.a, sayAfter: e.q.replace('___', e.a).replace(/\(.*?\)/g, '') });
  const exGramType = e => ({ type: 'type', id: e.id, prompt: 'Упиши реч која недостаје', gap: e.q, hint: e.h, target: e.a, alts: [], sayAfter: e.q.replace('___', e.a).replace(/\(.*?\)/g, '') });

  // За понављање: за сваку ставку један насумичан тип задатка.
  const REVIEW = { kid: {}, adult: {} };
  KID.forEach(t => {
    t.words.forEach(w => { REVIEW.kid[w.id] = () => (Math.random() < 0.5 ? exListen(w, t.words) : exLetters(w)); });
    t.sentences.forEach(s => { REVIEW.kid[s.id] = () => exSentTiles(s, false); });
  });
  PHRASES.forEach(t => t.items.forEach(s => { REVIEW.adult[s.id] = () => (Math.random() < 0.5 ? exType(s) : exDict(s)); }));
  GRAMMAR.forEach(l => l.ex.forEach(e => { REVIEW.adult[e.id] = () => (Math.random() < 0.5 ? exGramChoose(e) : exGramType(e)); }));
  const dueIds = p => Object.keys(db[p].items).filter(id => REVIEW[p][id] && db[p].items[id].d <= today());
  function startReview(p) {
    const ids = pickSome(dueIds(p), 12);
    start({ p, title: 'Понављање', back: p, items: ids.map(id => REVIEW[p][id]()), again: () => startReview(p) });
  }

  // ---------- Почетна ----------
  let confirmReset = false;
  function viewHome() {
    setTheme('');
    app.innerHTML = `<div class="home">
      <div class="hero"><div class="logo">🇬🇧</div><h1>Учимо енглески</h1><p>Изабери свој ниво</p></div>
      <a class="profile kid" href="#kid"><span class="big">🧒</span><span><b>Почетни ниво</b><small>Речи, слова, прве реченице и изговор</small></span></a>
      <a class="profile adult" href="#adult"><span class="big">🧑</span><span><b>Средњи ниво</b><small>Писање, граматика, диктат и изговор</small></span></a>
      <div class="reset">${confirmReset
        ? 'Обрисати сав напредак на овом уређају? <button data-r="yes">Да, обриши</button> <button data-r="no">Не</button>'
        : '<button data-r="ask">Обриши напредак</button>'}</div>
    </div>`;
    app.querySelectorAll('[data-r]').forEach(b => {
      b.onclick = () => {
        if (b.dataset.r === 'yes') { db = { kid: blank(), adult: blank() }; save(); }
        confirmReset = b.dataset.r === 'ask';
        viewHome();
      };
    });
  }

  const statBar = p => {
    const total = Object.values(db[p].stars).reduce((a, b) => a + b, 0);
    return `<div class="stats"><span>🔥 ${streakNow(p)} <small>${daysTxt(streakNow(p))}</small></span><span>⭐ ${total} <small>${plural(total, 'звездица', 'звездице', 'звездица')}</small></span></div>`;
  };
  const reviewBtn = p => {
    const n = dueIds(p).length;
    return n ? `<button class="wide review" data-review>🔁 Понови (${n})</button>` : '';
  };

  // ---------- Почетни ниво ----------
  const KID_ACTS = [
    { k: 'learn', icon: '📖', name: 'Учи речи', desc: 'Погледај и послушај' },
    { k: 'listen', icon: '👂', name: 'Слушај', desc: 'Чуј реч и изабери слику' },
    { k: 'write', icon: '✏️', name: 'Напиши', desc: 'Сложи реч од слова' },
    { k: 'sent', icon: '🧩', name: 'Реченице', desc: 'Поређај речи у реченицу' },
    { k: 'speak', icon: '🎤', name: 'Изговор', desc: 'Слушај и понови' }
  ];
  function viewKid() {
    setTheme('kid');
    app.innerHTML = top('Почетни ниво', '') + statBar('kid') + reviewBtn('kid') + `<div class="grid">${KID.map(t => {
      const got = KID_ACTS.reduce((a, x) => a + stars('kid', t.id + ':' + x.k), 0);
      return `<a class="tile" href="#kid-${t.id}"><span class="ic">${t.icon}</span><b>${esc(t.name)}</b>
        <span class="bar"><i style="width:${Math.round(got / 15 * 100)}%"></i></span></a>`;
    }).join('')}</div>`;
    const r = app.querySelector('[data-review]'); if (r) r.onclick = () => startReview('kid');
  }
  function viewKidTopic(t) {
    setTheme('kid');
    app.innerHTML = top(t.icon + ' ' + t.name, 'kid') + `<div class="list">${KID_ACTS.map(a =>
      `<button class="row" data-act="${a.k}"><span class="ic">${a.icon}</span><span><b>${a.name}</b><small>${a.desc}</small></span>${starStr(stars('kid', t.id + ':' + a.k))}</button>`).join('')}</div>`;
    app.querySelectorAll('[data-act]').forEach(b => { b.onclick = () => kidAct(t, b.dataset.act); });
  }
  function kidAct(t, k) {
    const base = { p: 'kid', back: 'kid-' + t.id, starKey: t.id + ':' + k, again: () => kidAct(t, k) };
    if (k === 'learn') return startCards(Object.assign(base, { title: t.name, cards: t.words }));
    let items;
    if (k === 'listen') items = pickSome(t.words, 10).map(w => exListen(w, t.words));
    if (k === 'write') items = pickSome(t.words, 8).map(exLetters);
    if (k === 'sent') items = shuffle(t.sentences).map(s => exSentTiles(s, false));
    if (k === 'speak') items = pickSome(t.words, 6).map(w => exSpeak(w, true)).concat(pickSome(t.sentences, 3).map(s => exSpeak(s, true)));
    start(Object.assign(base, { title: KID_ACTS.find(a => a.k === k).name, items }));
  }

  // ---------- Средњи ниво ----------
  const PH_ACTS = [
    { k: 'learn', icon: '📖', name: 'Учи', desc: 'Прочитај и послушај реченице' },
    { k: 'tiles', icon: '🧩', name: 'Сложи', desc: 'Поређај речи у реченицу' },
    { k: 'type', icon: '⌨️', name: 'Преведи', desc: 'Напиши реченицу на енглеском' },
    { k: 'dict', icon: '👂', name: 'Диктат', desc: 'Напиши оно што чујеш' },
    { k: 'speak', icon: '🎤', name: 'Изговор', desc: 'Слушај и понови' }
  ];
  const GR_ACTS = [
    { k: 'choose', icon: '☑️', name: 'Изабери', desc: 'Изабери тачан облик' },
    { k: 'gap', icon: '⌨️', name: 'Упиши', desc: 'Сам упиши реч која недостаје' }
  ];
  const STEPS = ['основе', 'прошлост и питања', 'сложеније'];
  function viewAdult() {
    setTheme('adult');
    const gRow = l => {
      const got = GR_ACTS.reduce((a, x) => a + stars('adult', l.id + ':' + x.k), 0);
      return `<a class="row" href="#adult-g-${l.id}"><span class="ic">📘</span><span><b>${esc(l.name)}</b><small>${esc(l.sub)}</small></span><span class="count">${got}/6 ★</span></a>`;
    };
    const pRow = t => {
      const got = PH_ACTS.reduce((a, x) => a + stars('adult', t.id + ':' + x.k), 0);
      return `<a class="row" href="#adult-p-${t.id}"><span class="ic">${t.icon}</span><span><b>${esc(t.name)}</b><small>${t.items.length} реченица</small></span><span class="count">${got}/15 ★</span></a>`;
    };
    app.innerHTML = top('Средњи ниво', '') + statBar('adult') + reviewBtn('adult') + STEPS.map((name, i) => {
      const gs = GRAMMAR.filter(l => l.lvl === i + 1), ps = PHRASES.filter(t => t.lvl === i + 1);
      const max = gs.length * 6 + ps.length * 15;
      const got = gs.reduce((a, l) => a + GR_ACTS.reduce((b, x) => b + stars('adult', l.id + ':' + x.k), 0), 0) +
        ps.reduce((a, t) => a + PH_ACTS.reduce((b, x) => b + stars('adult', t.id + ':' + x.k), 0), 0);
      return `<section class="step"><h2>${i + 1}. корак: ${name}</h2><span class="bar"><i style="width:${Math.round(got / max * 100)}%"></i></span>
        <div class="list">${gs.map(gRow).join('')}${ps.map(pRow).join('')}</div></section>`;
    }).join('');
    const r = app.querySelector('[data-review]'); if (r) r.onclick = () => startReview('adult');
  }
  const actRows = (acts, id) => `<div class="list">${acts.map(a =>
    `<button class="row" data-act="${a.k}"><span class="ic">${a.icon}</span><span><b>${a.name}</b><small>${a.desc}</small></span>${starStr(stars('adult', id + ':' + a.k))}</button>`).join('')}</div>`;
  function viewGrammar(l) {
    setTheme('adult');
    app.innerHTML = top(l.name, 'adult') + `<article class="lesson">${l.html}</article><h2>Вежбе</h2>` + actRows(GR_ACTS, l.id);
    app.querySelectorAll('[data-act]').forEach(b => { b.onclick = () => grammarAct(l, b.dataset.act); });
  }
  function grammarAct(l, k) {
    start({ p: 'adult', back: 'adult-g-' + l.id, starKey: l.id + ':' + k, title: l.name, again: () => grammarAct(l, k),
      items: shuffle(l.ex).map(k === 'choose' ? exGramChoose : exGramType) });
  }
  function viewPhrases(t) {
    setTheme('adult');
    app.innerHTML = top(t.icon + ' ' + t.name, 'adult') + actRows(PH_ACTS, t.id);
    app.querySelectorAll('[data-act]').forEach(b => { b.onclick = () => phraseAct(t, b.dataset.act); });
  }
  function phraseAct(t, k) {
    const base = { p: 'adult', back: 'adult-p-' + t.id, starKey: t.id + ':' + k, again: () => phraseAct(t, k) };
    if (k === 'learn') return startCards(Object.assign(base, { title: t.name, cards: t.items }));
    const some = pickSome(t.items, 8);
    const items = k === 'tiles' ? some.map(s => exSentTiles(s, true)) : k === 'type' ? some.map(exType)
      : k === 'dict' ? some.map(exDict) : some.map(s => exSpeak(s, false));
    start(Object.assign(base, { title: PH_ACTS.find(a => a.k === k).name, items }));
  }

  // ---------- Картице за учење ----------
  let deck = null;
  function startCards(o) { deck = Object.assign({ i: 0 }, o); go('cards'); }
  function viewCards() {
    if (!deck) return go('');
    setTheme(deck.p);
    const c = deck.cards[deck.i], last = deck.i === deck.cards.length - 1;
    app.innerHTML = top(deck.title, deck.back, `${deck.i + 1}/${deck.cards.length}`) + `<div class="card">
      ${picHtml(c.pic, 'huge')}<div class="en">${esc(c.en)}</div><div class="sr">${esc(c.sr)}</div>${audioBtns()}</div>
      <div class="foot two"><button class="ghost" data-nav="-1" ${deck.i ? '' : 'disabled'}>‹ Назад</button>
      <button class="primary" data-nav="1">${last ? 'Готово ✓' : 'Даље ›'}</button></div>`;
    wireAudio(app, c.en);
    Speech.say(c.en);
    if (!db[deck.p].items[c.id]) { db[deck.p].items[c.id] = { b: 0, d: today() }; save(); }
    app.querySelectorAll('[data-nav]').forEach(b => {
      b.onclick = () => {
        if (b.dataset.nav === '1' && last) {
          db[deck.p].stars[deck.starKey] = 3; touchStreak(deck.p); save();
          Speech.stop(); return go(deck.back);
        }
        deck.i += +b.dataset.nav; viewCards();
      };
    });
  }

  // ---------- Вежба ----------
  let session = null;
  function start(o) {
    if (!o.items.length) return go(o.back);
    session = Object.assign({ queue: o.items.slice(), total: o.items.length, done: 0, firstOk: 0, seen: new Set(), tries: {} }, o);
    go('run');
  }
  function viewRun() {
    if (!session) return go('');
    setTheme(session.p);
    if (!session.queue.length) return viewResult();
    const ex = session.queue[0];
    app.innerHTML = `<header class="top run"><a class="back" href="#${session.back}" aria-label="Затвори">✕</a>
      <span class="progress"><i style="width:${Math.round(session.done / session.total * 100)}%"></i></span></header>
      <div class="stage"><p class="prompt">${esc(ex.prompt)}</p><div id="ex"></div></div><div class="foot" id="foot"></div>`;
    ({ choose: runChoose, tiles: runTiles, type: runType, speak: runSpeak })[ex.type](ex, document.getElementById('ex'), document.getElementById('foot'));
  }
  // Крај једног задатка: бележи резултат и приказује повратну информацију.
  function finish(ex, ok, o) {
    o = o || {};
    const first = !session.seen.has(ex.id);
    if (first) { session.seen.add(ex.id); if (ok) session.firstOk++; record(session.p, ex.id, ok); }
    Speech.beep(ok);
    const foot = document.getElementById('foot');
    const shown = o.noAnswer ? '' : `<div class="ans">${esc(o.answer || ex.target || '')}</div>`;
    foot.className = 'foot fb ' + (ok ? 'ok' : 'bad');
    foot.innerHTML = `<div class="msg"><b>${ok ? pickSome(['Тачно!', 'Браво!', 'Одлично!', 'Супер!'], 1)[0] : (o.badMsg || 'Тачан одговор:')}</b>${ok && !o.showOnOk ? '' : shown}
      ${o.extra ? `<div class="extra">${esc(o.extra)}</div>` : ''}</div>
      ${!ok && ex.selfOk ? '<button class="link" id="self">Мој одговор је ипак тачан</button>' : ''}
      <button class="primary" id="next">Даље ›</button>`;
    if (ex.sayAfter) Speech.say(ex.sayAfter);
    let good = ok;
    const self = document.getElementById('self');
    if (self) self.onclick = () => {
      good = true; self.remove();
      if (first) { session.firstOk++; record(session.p, ex.id, true); }
      foot.className = 'foot fb ok'; foot.querySelector('b').textContent = 'У реду, рачуна се као тачно.';
    };
    const next = document.getElementById('next');
    next.onclick = () => {
      Speech.stop();
      session.queue.shift();
      const n = session.tries[ex.id] = (session.tries[ex.id] || 0) + 1;
      if (!good && !o.noRetry && n < 3) session.queue.push(ex); else session.done++;
      viewRun();
    };
    next.focus();
  }

  function runChoose(ex, el, foot) {
    const pics = ex.options.some(o => o.pic);
    el.innerHTML = (ex.audio ? audioBtns() : '') + (ex.text ? `<div class="sentence">${esc(ex.text)}</div>` : '') +
      `<div class="opts ${pics ? 'pics' : 'text'}">${ex.options.map((o, i) =>
        `<button data-i="${i}">${picHtml(o.pic)}<span>${esc(o.label)}</span></button>`).join('')}</div>`;
    if (ex.audio) { wireAudio(el, ex.audio); Speech.say(ex.audio); }
    el.querySelectorAll('.opts button').forEach(b => {
      b.onclick = () => {
        const o = ex.options[+b.dataset.i], ok = o.key === ex.answer;
        el.querySelectorAll('.opts button').forEach(x => {
          x.disabled = true;
          if (ex.options[+x.dataset.i].key === ex.answer) x.classList.add('ok');
        });
        if (!ok) b.classList.add('bad');
        finish(ex, ok, { answer: ex.reveal || (ex.text ? ex.text.replace('___', ex.answer) : ex.answer), showOnOk: !!ex.reveal });
      };
    });
  }

  function runTiles(ex, el, foot) {
    const bank = scramble(ex.pieces).map((t, i) => ({ t, i, used: false }));
    const ans = [];
    el.innerHTML = (ex.pic ? picHtml(ex.pic, 'huge') : '') + `<div class="sr">${esc(ex.sr)}</div>` + (ex.audio ? audioBtns() : '') +
      `<div class="answer ${ex.letters ? 'letters' : ''}" id="ans"></div><div class="bank ${ex.letters ? 'letters' : ''}" id="bank"></div>`;
    foot.innerHTML = '<button class="primary" id="check" disabled>Провери</button>';
    if (ex.audio) wireAudio(el, ex.audio);
    const check = document.getElementById('check');
    let locked = false;
    function draw() {
      document.getElementById('ans').innerHTML = ans.map((b, k) => `<button class="chip" data-a="${k}">${esc(b.t)}</button>`).join('') || '<span class="ph">Додирни да сложиш</span>';
      document.getElementById('bank').innerHTML = bank.map(b => `<button class="chip ${b.used ? 'used' : ''}" data-b="${b.i}" ${b.used ? 'disabled' : ''}>${esc(b.t)}</button>`).join('');
      check.disabled = ans.length !== bank.length;
      if (locked) return;
      el.querySelectorAll('[data-b]').forEach(x => { x.onclick = () => { const b = bank.find(y => y.i === +x.dataset.b); b.used = true; ans.push(b); draw(); }; });
      el.querySelectorAll('[data-a]').forEach(x => { x.onclick = () => { const b = ans.splice(+x.dataset.a, 1)[0]; b.used = false; draw(); }; });
    }
    draw();
    check.onclick = () => {
      locked = true;
      const ok = ans.map(b => b.t).join(ex.sep) === ex.pieces.join(ex.sep);
      document.getElementById('ans').classList.add(ok ? 'ok' : 'bad');
      el.querySelectorAll('.chip').forEach(c => { c.disabled = true; });
      if (ex.letters) ex = Object.assign({}, ex, { sayAfter: ex.audio });
      finish(ex, ok, { showOnOk: false });
    };
  }

  function runType(ex, el, foot) {
    const gapHtml = ex.gap ? `<div class="sentence">${esc(ex.gap).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</div>${ex.hint ? `<div class="hint">глагол / реч: <b>${esc(ex.hint)}</b></div>` : ''}` : '';
    el.innerHTML = (ex.audio ? audioBtns() : '') + (ex.sr ? `<div class="sr big">${esc(ex.sr)}</div>` : '') + gapHtml +
      `<input id="inp" type="text" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${ex.gap ? 'реч која недостаје' : 'Пиши на енглеском'}">`;
    foot.innerHTML = '<button class="primary" id="check" disabled>Провери</button>';
    const inp = document.getElementById('inp'), check = document.getElementById('check');
    if (ex.audio) { wireAudio(el, ex.audio); Speech.say(ex.audio); }
    inp.focus();
    inp.oninput = () => { check.disabled = !inp.value.trim(); };
    inp.onkeydown = e => { if (e.key === 'Enter' && !check.disabled) check.onclick(); };
    check.onclick = () => {
      const v = inp.value, ok = [ex.target].concat(ex.alts || []).some(t => sameText(t, v));
      inp.disabled = true; inp.classList.add(ok ? 'ok' : 'bad');
      finish(ex, ok, { answer: ex.gap ? ex.gap.replace('___', ex.target) : ex.target, extra: ex.srAfter, showOnOk: !!ex.srAfter || !!ex.gap });
    };
  }

  function runSpeak(ex, el, foot) {
    const words = ex.target.split(' ');
    el.innerHTML = (ex.pic ? picHtml(ex.pic, 'huge') : '') +
      `<div class="en say" id="say">${words.map(w => `<span>${esc(w)}</span>`).join(' ')}</div><div class="sr">${esc(ex.sr)}</div>${audioBtns()}
      <button class="mic" id="mic" aria-label="Говори">🎤</button><div class="status" id="status"></div>`;
    wireAudio(el, ex.target);
    Speech.say(ex.target, ex.kid);
    const status = document.getElementById('status'), mic = document.getElementById('mic');
    foot.innerHTML = '<button class="ghost" id="skip">Прескочи</button>';
    document.getElementById('skip').onclick = () => { Speech.stop(); finish(ex, false, { noRetry: true, noAnswer: true, badMsg: 'Прескочено' }); };
    if (!Speech.canListen) {
      mic.remove();
      status.innerHTML = 'Овај прегледач не може да препозна говор (ради у Chrome-у и Safari-ју).<br>Понови наглас и оцени сам:';
      foot.innerHTML = '<div class="two"><button class="ghost" id="no">Тешко ми је</button><button class="primary" id="yes">Рекао сам добро</button></div>';
      document.getElementById('yes').onclick = () => finish(ex, true, { noAnswer: true });
      document.getElementById('no').onclick = () => finish(ex, false, { noRetry: true, noAnswer: true, badMsg: 'Вежбаћемо ово поново.' });
      return;
    }
    status.textContent = 'Додирни микрофон и изговори';
    let tries = 0, busy = false;
    mic.onclick = async () => {
      if (busy) return;
      busy = true; mic.classList.add('on'); status.textContent = 'Слушам…';
      try {
        const r = speechScore(ex.target, await Speech.listen());
        document.querySelectorAll('#say span').forEach((s, i) => { s.className = r.hits[i] ? 'ok' : 'bad'; });
        tries++;
        if (r.pass) { mic.disabled = true; status.textContent = 'Чуо сам: «' + r.heard + '»'; finish(ex, true, { noAnswer: true }); }
        else if (tries >= 3) { mic.disabled = true; status.textContent = 'Чуо сам: «' + r.heard + '»'; finish(ex, false, { noRetry: true, noAnswer: true, badMsg: 'Послушај још једном. Црвене речи нисам препознао.' }); }
        else status.textContent = 'Чуо сам: «' + r.heard + '». Послушај и покушај поново (' + tries + '/3).';
      } catch (e) {
        const m = { 'not-allowed': 'Дозволи приступ микрофону у прегледачу.', 'service-not-allowed': 'Дозволи приступ микрофону у прегледачу.',
          'no-speech': 'Нисам ништа чуо. Покушај поново.', network: 'За препознавање говора потребан је интернет.',
          'audio-capture': 'Микрофон није пронађен.' };
        status.textContent = m[e.message] || 'Препознавање није успело. Покушај поново.';
      }
      busy = false; mic.classList.remove('on');
    };
  }

  function viewResult() {
    const s = session, ratio = s.firstOk / s.total;
    const n = ratio >= 0.9 ? 3 : ratio >= 0.65 ? 2 : 1;
    if (s.starKey && n > stars(s.p, s.starKey)) db[s.p].stars[s.starKey] = n;
    touchStreak(s.p); save();
    app.innerHTML = `<div class="result"><div class="bigstars">${starStr(n)}</div>
      <h1>${n === 3 ? 'Одлично!' : n === 2 ? 'Врло добро!' : 'Завршено!'}</h1>
      <p>Тачно из првог покушаја: <b>${s.firstOk} од ${s.total}</b></p>
      <p class="streak">🔥 ${streakNow(s.p)} ${daysTxt(streakNow(s.p))}</p>
      <div class="foot two"><button class="ghost" id="again">Поново</button><button class="primary" id="back">Настави ›</button></div></div>`;
    Speech.beep(true);
    document.getElementById('again').onclick = () => s.again();
    document.getElementById('back').onclick = () => { session = null; go(s.back); };
  }

  // ---------- Рутирање ----------
  function render() {
    Speech.stop();
    const h = location.hash.slice(1);
    window.scrollTo(0, 0);
    if (h === 'run') return viewRun();
    if (h === 'cards') return viewCards();
    session = null; deck = null;
    let m;
    if (h === 'kid') return viewKid();
    if (h === 'adult') return viewAdult();
    if ((m = /^kid-(.+)$/.exec(h)) && KID.find(t => t.id === m[1])) return viewKidTopic(KID.find(t => t.id === m[1]));
    if ((m = /^adult-g-(.+)$/.exec(h)) && GRAMMAR.find(l => l.id === m[1])) return viewGrammar(GRAMMAR.find(l => l.id === m[1]));
    if ((m = /^adult-p-(.+)$/.exec(h)) && PHRASES.find(t => t.id === m[1])) return viewPhrases(PHRASES.find(t => t.id === m[1]));
    viewHome();
  }
  window.addEventListener('hashchange', render);
  render();
})();

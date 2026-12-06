/* Transfo — app perso. Toutes les données restent sur l'appareil (localStorage + IndexedDB pour les photos). */
(function () {
  'use strict';
  const D = window.TF_DATA, B = window.TF_BODY;
  const KEY = 'transfo:v1';
  const $app = document.getElementById('app');
  const DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  const DAYS_LONG = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

  /* ---------- utilitaires ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Math.random().toString(36).slice(2, 9);
  const pad = (n) => (n < 10 ? '0' : '') + n;
  const iso = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => iso(new Date());
  const wd = (d) => (d.getDay() + 6) % 7; // 0 = lundi
  const fmt = (n, dec) => Number(n).toLocaleString('fr-FR', { maximumFractionDigits: dec == null ? 0 : dec, minimumFractionDigits: 0 });
  const parseNum = (v) => parseFloat(String(v).replace(',', '.'));
  const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); };

  const ICON = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    body: '<circle cx="12" cy="4.5" r="2.5"/><path d="M12 8v7M6 10l6-1.5 6 1.5M9 21l3-6 3 6"/>',
    gym: '<path d="M6 6v12M3 9v6M18 6v12M21 9v6M6 12h12"/>',
    food: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-3 5-3 9h3v9"/>',
    chart: '<path d="M4 20V11M10 20V4M16 20v-7M22 20H2"/>',
    walk: '<circle cx="13" cy="4" r="2"/><path d="M11 21l2-6-3-3 1-5 3 3h3M8 12l-2 5"/>',
    bed: '<path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 2 3 4"/>',
    cart: '<path d="M3 4h2l2 12h11l2-8H6M9 20a1 1 0 1 0 0 .01M17 20a1 1 0 1 0 0 .01"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'
  };
  const ico = (n, s, sw) => '<svg width="' + (s || 24) + '" height="' + (s || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>';

  /* ---------- état ---------- */
  function blank() {
    return {
      v: 1,
      settings: { kcal: 2100, p: 170, g: 230, l: 60, steps: 8000, bed: '23:30', name: '' },
      program: [],
      week: { 0: { t: 'repos' }, 1: { t: 'repos' }, 2: { t: 'repos' }, 3: { t: 'repos' }, 4: { t: 'repos' }, 5: { t: 'repos' }, 6: { t: 'footing' } },
      meals: { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] },
      customFoods: {},
      days: {},
      history: [],
      weights: [],
      bilans: [],
      shopping: { manual: [], out: {}, day: 5, time: '10:00', lastDone: null },
      live: null,
      ui: {}
    };
  }
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch (e) { S = blank(); }
  S.ui = S.ui || {};
  // Semaine : S.week[i] = liste de jetons (id de séance, 'footing', 'opt:pecs,biceps'). S.over[lundi] = semaine modifiée.
  (function migrate() {
    const w = S.week || {}, out = {};
    for (let i = 0; i < 7; i++) { const v = w[i]; out[i] = Array.isArray(v) ? v : !v || v.t === 'repos' ? [] : v.t === 'footing' ? ['footing'] : [v.id]; }
    S.week = out; S.over = S.over || {};
  })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Stockage plein : exporte puis supprime des photos.'); } };
  const day = (k) => { k = k || today(); S.days[k] = S.days[k] || { eaten: {}, steps: 0, sleep: false, seance: false, sets: 0, rest: false }; return S.days[k]; };
  const monday = (d) => { const x = d ? new Date(d) : new Date(); x.setDate(x.getDate() - wd(x)); return iso(x); };
  const planDay = (i, wk) => { const o = S.over[wk || monday()]; return ((o ? o[i] : S.week[i]) || []).slice(); };
  function ensureOver() { const wk = monday(); if (!S.over[wk]) { S.over[wk] = {}; for (let i = 0; i < 7; i++) S.over[wk][i] = (S.week[i] || []).slice(); } return S.over[wk]; }
  function tokName(t) {
    if (t === 'footing') return 'Footing Z2';
    if (t.indexOf('opt:') === 0) return 'Facultative · ' + t.slice(4).split(',').map((m) => (D.MUSCLES[m] || { name: m }).name).join(', ');
    const p = S.program.find((x) => x.id === t); return p ? p.name : 'Séance supprimée';
  }
  const tokColor = (t) => (t === 'footing' ? '#B98CFF' : t.indexOf('opt:') === 0 ? '#5AB0FF' : '#C6F432');
  function tokMuscles(t) { if (!t) return []; if (t.indexOf('opt:') === 0) return t.slice(4).split(','); const p = S.program.find((x) => x.id === t); return p ? p.exos.filter((e) => e.type !== 'bloc').map((e) => e.muscle) : []; }
  function optExos(ms) {
    const out = []; const per = ms.length === 1 ? 3 : ms.length === 2 ? 2 : 1;
    ms.forEach((m) => (D.MUSCLES[m] ? D.MUSCLES[m].exos.slice(0, per) : []).forEach((e) => out.push({ name: e[0], muscle: m, sets: 3, reps: (e[1].split('×')[1] || '10').trim(), rir: '2', rest: 75, why: 'Séance facultative : volume modéré pour bien récupérer.', cues: '' })));
    return out.slice(0, 6);
  }
  function blockInfo() {
    const st = S.settings.start; if (!st) return null;
    const n = Math.floor((new Date(today() + 'T12:00:00') - new Date(st + 'T12:00:00')) / 864e5 / 7);
    if (n < 0) return { before: true, start: st };
    return { block: Math.floor(n / 5) + 1, week: (n % 5) + 1, deload: n % 5 === 4 };
  }
  const foods = () => Object.assign({}, D.FOODS, S.customFoods);

  /* ---------- photos (IndexedDB) ---------- */
  const idb = (function () {
    let dbp;
    function db() {
      if (!dbp) dbp = new Promise((res, rej) => { const r = indexedDB.open('transfo-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('p', { keyPath: 'id' }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
      return dbp;
    }
    const tx = (mode, fn) => db().then((d) => new Promise((res, rej) => { const t = d.transaction('p', mode); const st = t.objectStore('p'); const out = fn(st); t.oncomplete = () => res(out && out.result !== undefined ? out.result : out); t.onerror = () => rej(t.error); }));
    return { put: (o) => tx('readwrite', (s) => s.put(o)), all: () => tx('readonly', (s) => s.getAll()), del: (id) => tx('readwrite', (s) => s.delete(id)) };
  })();
  let PHOTOS = [];
  idb.all().then((a) => { PHOTOS = (a || []).sort((x, y) => (x.date < y.date ? 1 : -1)); if (route() === 'suivi') render(); }).catch(() => {});

  /* ---------- calculs ---------- */
  function dayScore(k) {
    const d = S.days[k]; if (!d) return { n: 0, xp: 0, parts: [false, false, false, false] };
    const w = wd(new Date(k + 'T12:00:00')); const done = d.done || {}; const nd = Object.values(done).filter(Boolean).length;
    const meals = S.meals[w] || [];
    const eaten = meals.filter((m) => d.eaten[m.id]).length;
    const mealsOk = meals.length ? eaten >= meals.length : Object.keys(d.eaten).length > 0;
    const items = planDay(w, monday(k + 'T12:00:00'));
    const seanceOk = d.seance === true || items.every((t) => done[t]);
    const stepsOk = d.steps >= S.settings.steps;
    const sleepOk = !!d.sleep;
    const parts = [mealsOk, seanceOk, stepsOk, sleepOk];
    const xp = eaten * 15 + (nd ? nd * 50 : d.seance === true ? 50 : 0) + (stepsOk ? 20 : 0) + (sleepOk ? 20 : 0) + (d.sets || 0) * 5;
    return { n: parts.filter(Boolean).length, xp, parts, eaten, mealsCount: meals.length };
  }
  function stats() {
    let xp = 0; Object.keys(S.days).forEach((k) => { xp += dayScore(k).xp; });
    xp += S.bilans.length * 50;
    const lvl = Math.floor(xp / 500) + 1;
    // série : jours consécutifs avec ≥ 3/4 objectifs (aujourd'hui compte s'il est déjà validé)
    let streak = 0, k = today();
    if (dayScore(k).n < 3) k = addDays(k, -1);
    while (dayScore(k).n >= 3) { streak++; k = addDays(k, -1); }
    let best = 0, cur = 0;
    Object.keys(S.days).sort().forEach((d, i, arr) => {
      const ok = dayScore(d).n >= 3;
      if (ok && i > 0 && addDays(arr[i - 1], 1) === d && dayScore(arr[i - 1]).n >= 3) cur++; else cur = ok ? 1 : 0;
      best = Math.max(best, cur);
    });
    let prs = 0; S.history.forEach((h) => { prs += h.prs || 0; });
    const ws = S.weights.slice().sort((a, b) => (a.date < b.date ? -1 : 1));
    const weightLoss = ws.length > 1 ? ws[0].kg - ws[ws.length - 1].kg : 0;
    return { xp, lvl, lvlName: D.LEVELS[Math.min(lvl - 1, D.LEVELS.length - 1)], inLvl: xp % 500, streak, bestStreak: Math.max(best, streak), prs, weightLoss, photos: PHOTOS.length };
  }
  function macros(items) {
    const F = foods(); const t = { kcal: 0, p: 0, g: 0, l: 0 };
    (items || []).forEach((it) => { const f = F[it.food]; if (!f) return; const q = it.g / 100; t.kcal += f.kcal * q; t.p += f.p * q; t.g += f.g * q; t.l += f.l * q; });
    return t;
  }
  function lastPerf(name) {
    for (let i = S.history.length - 1; i >= 0; i--) {
      const e = (S.history[i].exos || []).find((x) => x.name === name);
      if (e && e.sets.length) { const best = e.sets.reduce((a, b) => (b.kg * (1 + b.reps / 30) > a.kg * (1 + a.reps / 30) ? b : a)); return { date: S.history[i].date, best, sets: e.sets }; }
    }
    return null;
  }
  function target(ex) {
    const lp = lastPerf(ex.name); const top = parseInt(String(ex.reps).split('-').pop(), 10);
    if (!lp) return { kg: null, reps: ex.reps, txt: ex.sets + ' × ' + ex.reps + ' · choisis une charge à RIR 2' };
    if (!isNaN(top) && lp.best.reps >= top) return { kg: lp.best.kg + 2.5, reps: ex.reps, txt: fmt(lp.best.kg + 2.5, 1) + ' kg × ' + ex.reps };
    return { kg: lp.best.kg, reps: lp.best.reps + 1, txt: fmt(lp.best.kg, 1) + ' kg × ' + (lp.best.reps + 1) };
  }
  function bestEver(name) { let b = 0; S.history.forEach((h) => (h.exos || []).forEach((e) => { if (e.name === name) e.sets.forEach((s) => { b = Math.max(b, s.kg * (1 + s.reps / 30)); }); })); return b; }

  /* ---------- UI de base ---------- */
  let toastT;
  function toast(msg) { clearTimeout(toastT); let t = document.querySelector('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = msg; toastT = setTimeout(() => t.remove(), 2600); }
  function sheet(html) { closeSheet(); const bg = document.createElement('div'); bg.className = 'sheet-bg'; bg.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' + html + '</div>'; bg.addEventListener('click', (e) => { if (e.target === bg) closeSheet(); }); document.body.appendChild(bg); const f = bg.querySelector('input,select,textarea'); if (f) setTimeout(() => f.focus(), 50); }
  function closeSheet() { const s = document.querySelector('.sheet-bg'); if (s) s.remove(); }
  const route = () => (location.hash.replace('#/', '').split('/')[0] || 'today');

  function tabs() {
    const r = route();
    const t = [['today', 'home', 'Aujourd’hui'], ['corps', 'body', 'Corps'], ['seance', 'gym', 'Séance'], ['nutrition', 'food', 'Nutrition'], ['suivi', 'chart', 'Suivi']];
    return '<nav class="tabs" aria-label="Navigation principale">' + t.map(([id, ic, l]) => {
      const on = r === id || (id === 'corps' && r === 'muscles') || (id === 'nutrition' && (r === 'courses' || r === 'semaine')) || (id === 'today' && r === 'planning');
      if (id === 'seance') return '<a href="#/seance" class="center"' + (on ? ' aria-current="page"' : '') + '><span class="c">' + ico(ic, 28) + '</span>Séance</a>';
      return '<a href="#/' + id + '"' + (on ? ' class="on" aria-current="page"' : '') + '>' + ico(ic) + '<span>' + l + '</span></a>';
    }).join('') + '</nav>';
  }

  /* ---------- écran : Aujourd'hui ---------- */
  function vToday() {
    const k = today(), d = day(k), sc = dayScore(k), st = stats();
    const w = wd(new Date()), items = planDay(w), done = d.done || {};
    const next = items.find((t) => !done[t]);
    const pct = Math.round(sc.n / 4 * 100);
    const circ = 2 * Math.PI * 94;
    const seanceSub = !items.length ? 'Repos' : next ? tokName(next) + (items.length > 1 ? ' (+' + (items.length - 1) + ')' : '') : 'Fait · touche pour gérer';
    const tiles = [
      ['meals', 'food', 'Repas', sc.mealsCount ? sc.eaten + ' / ' + sc.mealsCount : 'Plan à créer', sc.parts[0]],
      ['seance', 'gym', items.length === 1 && items[0] === 'footing' ? 'Footing' : 'Séance', seanceSub, sc.parts[1]],
      ['steps', 'walk', 'Pas', fmt(d.steps) + ' / ' + fmt(S.settings.steps), sc.parts[2]],
      ['sleep', 'bed', 'Sommeil', d.sleep ? 'Couché à l’heure' : 'Au lit ' + S.settings.bed, sc.parts[3]]
    ];
    const toBuy = Object.values(S.shopping.out).filter(Boolean).length;
    const shopDue = wd(new Date()) === Number(S.shopping.day) && S.shopping.lastDone !== k;
    let cta = '';
    if (next === 'footing') cta = '<button class="btn main big fab" data-a="footingInfo">Voir mon footing du jour</button>';
    else if (next) cta = '<button class="btn main big fab" data-a="startTok" data-t="' + esc(next) + '">Go : ' + esc(tokName(next)) + '</button>';
    return '<main>' +
      '<div class="top"><div><div class="lab">' + DAYS_LONG[w] + ' ' + new Date().getDate() + '</div><h1>Aujourd’hui</h1></div>' +
      '<div class="row" style="gap:8px"><a href="#/planning" class="icon-btn" aria-label="Planning de la semaine">' + ico('cal', 22) + '</a><button class="icon-btn" data-a="settings" aria-label="Réglages">' + ico('gear', 22) + '</button></div></div>' +
      ((toBuy || shopDue) ? '<a href="#/courses" class="banner">' + ico('cart', 26) + '<span class="grow"><b style="display:block">' + (shopDue ? 'Jour de courses' : 'Courses') + '</b><span class="small">' + toBuy + ' article' + (toBuy > 1 ? 's' : '') + ' à racheter</span></span></a>' : '') +
      '<div class="ring"><svg width="220" height="220" viewBox="0 0 220 220" role="img" aria-label="Journée réussie à ' + pct + ' %"><circle cx="110" cy="110" r="94" stroke="#1B1E25" stroke-width="18" fill="none"/><circle cx="110" cy="110" r="94" stroke="#C6F432" stroke-width="18" fill="none" stroke-linecap="round" stroke-dasharray="' + (circ * sc.n / 4).toFixed(1) + ' ' + circ.toFixed(1) + '" transform="rotate(-90 110 110)" style="transition:stroke-dasharray .5s" opacity="' + (sc.n ? 1 : 0) + '"/><text x="110" y="112" text-anchor="middle" fill="#F2F3F5" font-size="54" font-weight="700" font-family="Space Grotesk, sans-serif">' + pct + '%</text><text x="110" y="142" text-anchor="middle" fill="#9AA0AA" font-size="15" font-family="Inter, sans-serif">+' + sc.xp + ' XP</text></svg>' +
      '<div class="row" style="gap:8px"><span class="pill lime">Niv. ' + st.lvl + '</span><span class="row" style="gap:4px;color:#FFB37A;font-weight:700">' + ico('flame', 20) + st.streak + ' jour' + (st.streak > 1 ? 's' : '') + '</span></div></div>' +
      '<div class="grid2"><a href="#/semaine" class="btn" style="color:var(--txt)">' + ico('food', 18) + 'Mes repas</a><a href="#/courses" class="btn" style="color:var(--txt)">' + ico('cart', 18) + 'Courses' + (toBuy ? ' (' + toBuy + ')' : '') + '</a></div>' + '<div class="tiles">' + tiles.map(([a, ic, n, sub, ok]) => '<button class="tile' + (ok ? ' done' : '') + '" data-a="tile" data-k="' + a + '"><span class="ic">' + ico(ok ? 'check' : ic, 26) + '</span><b>' + n + '</b><span>' + esc(sub) + '</span></button>').join('') + '</div>' +
      '</main>' + cta;
  }

  /* ---------- écran : Corps (mannequin) ---------- */
  function vCorps() {
    const view = S.ui.view || 'front';
    const sel = S.ui.muscle || null;
    const keys = view === 'back' ? B.BACK_KEYS : B.FRONT_KEYS;
    const m = sel ? D.MUSCLES[sel] : null;
    let card = '<div class="card empty">Touche un muscle sur le mannequin</div>';
    if (m) {
      card = '<div class="card col" style="border-color:#5A1E19;background:#1A1112"><div class="top"><h2 style="font-size:24px">' + m.name + '</h2><a href="#/muscles/' + sel + '" style="color:#FF8A7A;font-weight:600">Fiche</a></div>' +
        m.exos.map((e) => '<div class="row" style="background:#0F0A0A;border-radius:14px;padding:10px 12px"><span style="width:36px;height:36px;border-radius:10px;background:#2A1513;color:#FF8A7A;display:flex;align-items:center;justify-content:center">' + ico('gym', 20) + '</span><span class="grow" style="font-weight:600">' + e[0] + '</span><span class="mut small">' + e[1] + '</span><button class="icon-btn" style="background:#2A1513;color:#FF8A7A;width:40px;height:40px" data-a="addEx" data-n="' + esc(e[0]) + '" data-m="' + sel + '" data-s="' + esc(e[1]) + '" aria-label="Ajouter ' + esc(e[0]) + ' à une séance">+</button></div>').join('') + '</div>';
    }
    return '<main><div class="top"><h1>Mon corps</h1><a href="#/muscles" class="pill">Liste</a></div>' +
      '<div class="stage" id="stage"><div class="views"><button class="chip' + (view === 'front' ? ' on' : '') + '" data-a="view" data-v="front">Face</button><button class="chip' + (view === 'back' ? ' on' : '') + '" data-a="view" data-v="back">Dos</button></div>' + B.svg(view, sel) + '</div>' +
      '<div class="chips" aria-label="Muscles">' + keys.map((k) => '<button class="chip' + (k === sel ? ' red' : '') + '" data-a="muscle" data-m="' + k + '">' + D.MUSCLES[k].name + '</button>').join('') + '</div>' +
      card + '</main>';
  }

  /* ---------- écran : Muscles ---------- */
  function vMuscles() {
    const sel = location.hash.split('/')[2] || S.ui.muscle || 'pecs';
    const m = D.MUSCLES[sel] || D.MUSCLES.pecs;
    const inProg = [];
    S.program.forEach((p) => p.exos.forEach((e) => { if (e.muscle === sel && e.type !== 'bloc') inProg.push([e.name, p.name, e.sets + ' × ' + e.reps]); }));
    return '<main><div class="top"><h1>Muscles</h1><a href="#/corps" class="pill">Mannequin</a></div>' +
      '<div class="chips">' + Object.keys(D.MUSCLES).map((k) => '<a href="#/muscles/' + k + '" class="chip' + (k === sel ? ' on' : '') + '" style="display:inline-flex;align-items:center;color:inherit">' + D.MUSCLES[k].name + '</a>').join('') + '</div>' +
      '<div class="card col"><h2 style="font-size:24px">' + m.name + '</h2><div class="mut">' + m.role + '</div>' +
      m.portions.map((p, i) => '<div style="border-top:1px solid var(--line);padding-top:12px"><div class="row" style="gap:8px"><span style="width:12px;height:12px;border-radius:4px;background:' + ['#FF8A3D', '#C6F432', '#5AB0FF'][i % 3] + '"></span><b>' + p.name + '</b></div><div class="mut small" style="margin:4px 0 8px">' + p.role + '</div><div class="chips">' + p.exos.map((e) => '<button class="chip" data-a="addEx" data-n="' + esc(e) + '" data-m="' + sel + '" data-s="3×10">' + esc(e) + ' +</button>').join('') + '</div></div>').join('') + '</div>' +
      '<h2>Dans ton programme</h2>' +
      (inProg.length ? '<div class="card list" style="padding:4px 16px">' + inProg.map((e) => '<div class="item"><span class="grow"><b style="display:block">' + esc(e[0]) + '</b><span class="mut small">' + esc(e[1]) + '</span></span><span class="pill">' + esc(e[2]) + '</span></div>').join('') + '</div>' : '<div class="card empty">Aucun exercice pour ce muscle dans ton programme. Touche un exercice au-dessus pour l’ajouter.</div>') +
      '</main>';
  }

  /* ---------- écran : Planning ---------- */
  function vPlanning() {
    const t = wd(new Date()), bi = blockInfo(), mod = !!S.over[monday()];
    const rows = DAYS_LONG.map((n, i) => {
      const items = planDay(i), done = (i === t && S.days[today()] && S.days[today()].done) || {};
      const col = items.length ? tokColor(items[0]) : '#525866';
      return '<button class="card row" data-a="dayPlan" data-d="' + i + '" style="text-align:left;padding:12px 14px;' + (i === t ? 'border:2px solid var(--lime)' : '') + '"><span style="width:44px;display:flex;flex-direction:column;align-items:center;gap:4px"><span style="width:28px;height:28px;border-radius:50%;border:3px solid ' + col + (i === t ? ';background:' + col : '') + '"></span><span class="lab">' + DAYS[i] + '</span></span><span class="grow">' +
        (items.length ? items.map((x) => '<b style="display:block">' + (done[x] ? '✓ ' : '') + esc(tokName(x)) + '</b>').join('') : '<b style="display:block;color:var(--mut)">Repos</b><span class="mut small">Touche pour ajouter une séance</span>') + '</span>' + (i === t ? '<span class="pill lime">Auj.</span>' : '') + '</button>';
    }).join('');
    return '<main><div class="top"><h1>Ma semaine</h1><a href="#/today" class="pill">Retour</a></div>' +
      (bi && !bi.before ? '<div class="card row"' + (bi.deload ? ' style="border-color:#5AB0FF"' : '') + '><span class="grow"><span class="lab">Bloc ' + bi.block + '</span><b class="h" style="display:block;font-size:20px">Semaine ' + bi.week + ' / 5' + (bi.deload ? ' · allégée' : '') + '</b><span class="mut small">' + (bi.deload ? '1 série de moins par exercice, RIR 3. Tests : développé couché, tractions max, sprint, 3 km.' : 'Double progression : atteins le haut de la fourchette de reps, puis ajoute du poids.') + '</span></span></div>' : bi && bi.before ? '<div class="card mut small">Le programme démarre le ' + new Date(bi.start + 'T12:00:00').toLocaleDateString('fr-FR') + '.</div>' : '') +
      '<div class="mut small">Touche un jour pour démarrer, décaler, ajouter ou retirer une séance' + (mod ? ' (semaine modifiée)' : '') + '.</div>' +
      '<div class="col" style="gap:10px">' + rows + '</div>' +
      (mod ? '<button class="btn ghost full" data-a="resetWeek">Revenir à la semaine type</button>' : '') +
      '<div class="top"><h2>Mes séances</h2><button class="btn sm" data-a="newSession">' + ico('plus', 18) + 'Nouvelle</button></div>' +
      (S.program.length ? S.program.map((p) => '<button class="card row" data-a="viewSession" data-id="' + p.id + '" style="text-align:left"><span class="grow"><b style="display:block">' + esc(p.name) + '</b><span class="mut small">' + p.exos.length + ' exercices · ' + p.exos.map((e) => esc(e.name)).slice(0, 3).join(' · ') + '…</span></span></button>').join('') : '') +
      '<button class="btn ' + (S.program.length && S.progVersion === D.PROGRAM_VERSION ? 'ghost' : 'main') + ' full" data-a="loadTemplate">' + (!S.program.length ? 'Charger mon programme (4 séances)' : S.progVersion !== D.PROGRAM_VERSION ? 'Passer au ' + D.PROGRAM_LABEL : 'Recharger le ' + D.PROGRAM_LABEL) + '</button>' +
      '</main>';
  }

  /* ---------- écran : Séance ---------- */
  function vSeance() {
    const w = wd(new Date()), todays = planDay(w);
    if (!S.live) {
      if (!S.program.length) return '<main><h1>Séance</h1><div class="card col"><div class="mut">Aucune séance programmée. Crée ton programme dans le planning.</div><a href="#/planning" class="btn main">Ouvrir le planning</a></div></main>';
      const sug = todays.find((x) => x !== 'footing' && x.indexOf('opt:') !== 0) || null;
      return '<main><h1>Séance</h1><div class="lab">Choisis ta séance</div>' + S.program.map((p) => '<button class="card row" data-a="start" data-id="' + p.id + '" style="text-align:left;' + (p.id === sug ? 'border:2px solid var(--lime)' : '') + '"><span class="grow"><b style="display:block;font-size:18px">' + esc(p.name) + '</b><span class="mut small">' + p.exos.length + ' exercices</span></span>' + (p.id === sug ? '<span class="pill lime">Prévue</span>' : '') + '</button>').join('') + '</main>';
    }
    const L = S.live, ex = L.exos[L.i];
    if (ex.type === 'bloc') return '<main><div class="lab">' + esc(L.name) + ' · ' + (L.i + 1) + '/' + L.exos.length + '</div><h1 style="font-size:26px">' + esc(ex.name) + '</h1>' +
      '<div class="card col" style="border-color:#5AB0FF"><span class="pill" style="align-self:flex-start;color:#8EC8FF">' + esc(ex.reps) + '</span><div style="line-height:1.6;font-size:16px">' + esc(ex.cues) + '</div><div class="mut small">' + esc(ex.why || '') + '</div></div>' +
      '<button class="btn main big full" data-a="nextEx">' + (L.i < L.exos.length - 1 ? 'C’est fait · suivant' : 'Terminer la séance · +50 XP') + '</button>' +
      '<div class="grid2" style="gap:8px"><button class="btn sm ghost" data-a="prevEx"' + (L.i === 0 ? ' disabled' : '') + '>Préc.</button><button class="btn sm ghost" data-a="abort">Arrêter</button></div></main>';
    const tg = target(ex), lp = lastPerf(ex.name);
    const cur = ex.done.length;
    const kg = L.kg != null ? L.kg : (tg.kg != null ? tg.kg : (lp ? lp.best.kg : 20));
    const reps = L.reps != null ? L.reps : (parseInt(String(tg.reps).split('-')[0], 10) || 8);
    const rest = restLeft();
    const setsHtml = ex.done.map((s, i) => '<div class="set done"><b>' + (i + 1) + '</b><span>' + fmt(s.kg, 1) + ' kg × ' + s.reps + (s.pr ? ' <span class="pill or">Record</span>' : '') + '</span><span class="check on">' + ico('check', 16, 3) + '</span></div>').join('') +
      (cur < ex.sets ? '<div class="set now" style="grid-template-columns:1fr"><div class="top"><b>Série ' + (cur + 1) + ' / ' + ex.sets + '</b>' + (lp && lp.sets[cur] ? '<span class="mut small">préc. ' + fmt(lp.sets[cur].kg, 1) + ' × ' + lp.sets[cur].reps + '</span>' : '') + '</div>' +
        '<div class="grid2"><div class="col" style="align-items:center;gap:6px"><span class="lab">kg</span><div class="stepper"><button class="icon-btn" data-a="kg" data-d="-2.5" aria-label="Moins 2,5 kg">−</button><b>' + fmt(kg, 1) + '</b><button class="icon-btn" data-a="kg" data-d="2.5" aria-label="Plus 2,5 kg">+</button></div></div>' +
        '<div class="col" style="align-items:center;gap:6px"><span class="lab">Reps</span><div class="stepper"><button class="icon-btn" data-a="reps" data-d="-1" aria-label="Moins une répétition">−</button><b>' + reps + '</b><button class="icon-btn" data-a="reps" data-d="1" aria-label="Plus une répétition">+</button></div></div></div></div>' : '') +
      Array.from({ length: Math.max(0, ex.sets - cur - 1) }, (_, i) => '<div class="set" style="opacity:.5"><b>' + (cur + i + 2) + '</b><span class="mut">à faire</span><span class="check"></span></div>').join('');
    const circ = 2 * Math.PI * 44;
    return '<main><div class="top"><div><div class="lab">' + esc(L.name) + ' · ' + (L.i + 1) + '/' + L.exos.length + '</div><h1 style="font-size:26px">' + esc(ex.name) + '</h1></div>' + '<button class="pill" style="color:#FF8A7A;min-height:36px" data-a="exInfo">Consignes</button></div>' +
      '<div class="grid2"><div class="card" style="padding:12px"><div class="lab">Dernière fois</div><div class="h" style="font-size:20px;font-weight:700;margin-top:4px">' + (lp ? fmt(lp.best.kg, 1) + ' kg × ' + lp.best.reps : '—') + '</div></div>' +
      '<div class="card" style="padding:12px;background:var(--lime);color:#0B0C0F;border-color:var(--lime)"><div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em">Objectif</div><div class="h" style="font-size:20px;font-weight:700;margin-top:4px">' + esc(tg.kg != null ? tg.txt : ex.sets + ' × ' + ex.reps) + '</div>' + (ex.rir && ex.rir !== '-' ? '<div style="font-size:12px;font-weight:700">RIR ' + esc(ex.rir) + '</div>' : '') + '</div></div>' +
      '<div class="col" style="gap:8px">' + setsHtml + '</div>' +
      (rest > 0 ? '<div class="card row"><svg width="96" height="96" viewBox="0 0 104 104" role="timer" aria-label="Repos restant"><circle cx="52" cy="52" r="44" stroke="#23262E" stroke-width="10" fill="none"/><circle id="restArc" cx="52" cy="52" r="44" stroke="#FF8A3D" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="' + (circ * Math.min(1, rest / (L.restTotal || 90))).toFixed(1) + ' ' + circ.toFixed(1) + '" transform="rotate(-90 52 52)"/><text id="restTxt" x="52" y="60" text-anchor="middle" fill="#F2F3F5" font-size="24" font-weight="700" font-family="Space Grotesk, sans-serif">' + mmss(rest) + '</text></svg><div class="grow col" style="gap:8px"><span class="lab">Repos</span><div class="row" style="gap:6px"><button class="btn sm" data-a="restAdd" data-d="-15">−15 s</button><button class="btn sm" data-a="restAdd" data-d="15">+15 s</button><button class="btn sm" style="background:var(--orange);color:#0B0C0F" data-a="restSkip">Passer</button></div></div></div>' : '') +
      (cur < ex.sets ? '<button class="btn main big full" data-a="validateSet">Valider la série ' + (cur + 1) + ' · +5 XP</button>' : '<button class="btn main big full" data-a="nextEx">' + (L.i < L.exos.length - 1 ? 'Exercice suivant' : 'Terminer la séance · +50 XP') + '</button>') +
      '<div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px"><button class="btn sm ghost" data-a="prevEx"' + (L.i === 0 ? ' disabled' : '') + '>Préc.</button><button class="btn sm ghost" data-a="skipEx">Suivant</button><button class="btn sm ghost" data-a="abort">Arrêter</button></div>' +
      '</main>';
  }
  const mmss = (s) => Math.floor(s / 60) + ':' + pad(Math.floor(s % 60));
  const restLeft = () => (S.live && S.live.restEnd ? Math.max(0, Math.round((S.live.restEnd - Date.now()) / 1000)) : 0);

  /* ---------- écran : Nutrition ---------- */
  function vNutrition() {
    const sd = S.ui.nday != null ? S.ui.nday : wd(new Date());
    const isToday = sd === wd(new Date());
    const meals = S.meals[sd] || [];
    const d = day();
    const F = foods();
    let tot = { kcal: 0, p: 0, g: 0, l: 0 }, eat = { kcal: 0, p: 0, g: 0, l: 0 };
    meals.forEach((m) => { const t = macros(m.items); ['kcal', 'p', 'g', 'l'].forEach((k) => { tot[k] += t[k]; if (isToday && d.eaten[m.id]) eat[k] += t[k]; }); });
    const show = isToday ? eat : tot;
    const bar = (lab, k, col, unit) => '<div><div class="top small"><b>' + lab + '</b><span class="mut">' + fmt(show[k]) + ' / ' + fmt(S.settings[k]) + ' ' + unit + '</span></div><div class="bar" style="margin-top:6px"><i style="width:' + Math.min(100, show[k] / S.settings[k] * 100) + '%;background:' + col + '"></i></div></div>';
    return '<main><h1>Nutrition</h1>' + seg('nutrition') +
      '<div class="days">' + DAYS.map((n, i) => '<button class="' + (i === sd ? 'on ' : '') + (i === wd(new Date()) ? 'today' : '') + '" data-a="nday" data-d="' + i + '" aria-label="' + DAYS_LONG[i] + '">' + n[0] + '</button>').join('') + '</div>' +
      '<div class="card col"><div class="top"><span class="lab">' + (isToday ? 'Mangé aujourd’hui' : 'Prévu ' + DAYS_LONG[sd].toLowerCase()) + '</span><span><b class="h" style="font-size:22px">' + fmt(show.kcal) + '</b><span class="mut small"> / ' + fmt(S.settings.kcal) + ' kcal</span></span></div>' +
      bar('Protéines', 'p', '#C6F432', 'g') + bar('Glucides', 'g', '#5AB0FF', 'g') + bar('Lipides', 'l', '#FF8A3D', 'g') + '</div>' +
      (meals.length ? '' : '<div class="card col"><div class="mut">Aucun repas prévu ce jour.</div><button class="btn main full" data-a="loadMealPlan">Charger mon plan repas (semaine type)</button></div>') +
      meals.map((m) => {
        const t = macros(m.items); const done = isToday && d.eaten[m.id];
        return '<div class="card col" style="' + (done ? 'border-color:var(--lime);background:#141A0D' : '') + '"><div class="top"><button style="background:none;border:0;padding:0;text-align:left" data-a="editMeal" data-id="' + m.id + '"><h2>' + esc(m.name) + '</h2><span class="mut small">' + esc(m.time || '') + ' · ' + fmt(t.kcal) + ' kcal · ' + fmt(t.p) + ' g P</span></button>' +
          (isToday ? '<button class="check' + (done ? ' on' : '') + '" style="width:44px;height:44px" data-a="eat" data-id="' + m.id + '" aria-label="' + (done ? 'Mangé' : 'Marquer comme mangé') + '">' + (done ? ico('check', 20, 3) : '') + '</button>' : '') + '</div>' +
          (m.items.length ? '<div class="list">' + '<div class="row lab" style="padding-bottom:6px"><span class="grow">Aliment</span><span style="width:64px;text-align:right">Cru</span><span style="width:70px;text-align:right">Cuit</span></div>' + m.items.map((it) => { const f = F[it.food] || { name: '?', cook: 1 }; const u = f.unit ? ' (' + fmt(it.g / f.unit, 1) + ')' : ''; return '<button class="item" style="padding:10px 0;min-height:48px" data-a="foodInfo" data-f="' + esc(it.food) + '"><span class="grow" style="font-weight:600">' + esc(f.name) + u + '</span><span style="width:64px;text-align:right;font-weight:700">' + fmt(it.g) + ' g</span><span style="width:70px;text-align:right;font-weight:700;color:var(--lime)">' + (f.cook !== 1 ? '≈ ' + fmt(it.g * f.cook) + ' g' : '—') + '</span></button>'; }).join('') + '</div>' : '<div class="mut small">Aucun aliment. Touche le nom du repas pour en ajouter.</div>') +
          '</div>';
      }).join('') +
      '<div class="row"><button class="btn full" data-a="newMeal" data-d="' + sd + '">' + ico('plus', 18) + 'Ajouter un repas</button>' + (meals.length ? '<button class="btn" data-a="copyDay" data-d="' + sd + '">Copier vers…</button>' : '') + '</div>' +
      '</main>';
  }

  function seg(active) {
    const n = Object.values(S.shopping.out).filter(Boolean).length;
    return '<div class="seg" role="tablist">' + [['nutrition', 'Jour'], ['semaine', 'Semaine'], ['courses', 'Courses' + (n ? ' <span class="pill or" style="padding:2px 7px;font-size:11px">' + n + '</span>' : '')]].map(([r, l]) => '<a href="#/' + r + '" role="tab"' + (r === active ? ' class="on" aria-selected="true"' : '') + '>' + l + '</a>').join('') + '</div>';
  }

  /* ---------- écran : Semaine repas ---------- */
  function vSemaine() {
    const F = foods(), t = wd(new Date());
    let sum = 0, nd = 0;
    const cards = DAYS_LONG.map((n, i) => {
      const meals = S.meals[i] || [];
      const tot = meals.reduce((a, m) => { const x = macros(m.items); a.kcal += x.kcal; a.p += x.p; return a; }, { kcal: 0, p: 0 });
      if (meals.length) { sum += tot.kcal; nd++; }
      return '<div class="card col" style="gap:8px;' + (i === t ? 'border:2px solid var(--lime)' : '') + '"><button class="top" style="background:none;border:0;padding:0;text-align:left;width:100%" data-a="openDay" data-d="' + i + '"><span><b class="h" style="font-size:18px">' + n + '</b>' + (i === t ? ' <span class="pill lime" style="margin-left:6px">Aujourd’hui</span>' : '') + '</span><span class="mut small">' + (meals.length ? fmt(tot.kcal) + ' kcal · ' + fmt(tot.p) + ' g P' : '') + '</span></button>' +
        (meals.length ? meals.map((m) => '<div class="row" style="align-items:flex-start;gap:10px"><span class="mut small" style="width:44px;flex:none;padding-top:2px">' + esc(m.time || '') + '</span><span class="grow"><b style="display:block;font-size:15px">' + esc(m.name) + '</b><span class="mut small">' + m.items.map((it) => esc((F[it.food] || { name: '?' }).name) + ' ' + fmt(it.g) + ' g').join(' · ') + '</span></span></div>').join('') :
          '<button class="btn sm ghost" data-a="newMeal" data-d="' + i + '">' + ico('plus', 16) + 'Ajouter un repas</button>') + '</div>';
    }).join('');
    return '<main><h1>Nutrition</h1>' + seg('semaine') +
      '<div class="card row"><span class="grow"><span class="lab">Moyenne / jour planifié</span><b class="h" style="display:block;font-size:22px;margin-top:4px">' + (nd ? fmt(sum / nd) : '—') + ' <span class="mut small">/ ' + fmt(S.settings.kcal) + ' kcal</span></b></span><a href="#/courses" class="btn sm" style="color:var(--txt)">' + ico('cart', 18) + 'Courses</a></div>' +
      '<button class="btn ' + (nd ? 'ghost' : 'main') + ' full" data-a="loadMealPlan">' + (nd ? 'Recharger le plan repas type' : 'Charger mon plan repas (semaine type)') + '</button>' +
      cards + '</main>';
  }

  /* ---------- écran : Courses ---------- */
  function shoppingItems() {
    const F = foods(); const sum = {};
    for (let i = 0; i < 7; i++) (S.meals[i] || []).forEach((m) => m.items.forEach((it) => { sum[it.food] = (sum[it.food] || 0) + it.g; }));
    const plan = Object.keys(sum).map((k) => ({ key: 'f:' + k, name: (F[k] || { name: k }).name, qty: sum[k] >= 1000 ? fmt(sum[k] / 1000, 1) + ' kg' : fmt(sum[k]) + ' g' + (F[k] && F[k].unit ? ' (≈ ' + Math.ceil(sum[k] / F[k].unit) + ')' : '') }));
    const manual = S.shopping.manual.map((m) => ({ key: 'm:' + m.id, id: m.id, name: m.name, qty: m.qty || '' }));
    return { plan, manual };
  }
  function vCourses() {
    const { plan, manual } = shoppingItems();
    const out = S.shopping.out;
    const all = plan.concat(manual);
    const toBuy = all.filter((x) => out[x.key]);
    const row = (x, manualRow) => '<div class="item"><button class="row grow" style="background:none;border:0;padding:0;text-align:left;min-height:44px" data-a="toggleOut" data-k="' + esc(x.key) + '"><span class="check' + (out[x.key] ? ' out' : '') + '"></span><span class="grow"><b style="display:block">' + esc(x.name) + '</b><span class="mut small">' + esc(x.qty) + '</span></span><span class="pill' + (out[x.key] ? ' or' : '') + '">' + (out[x.key] ? 'À racheter' : 'En stock') + '</span></button>' + (manualRow ? '<button class="icon-btn" style="width:40px;height:40px" data-a="delManual" data-id="' + x.id + '" aria-label="Supprimer ' + esc(x.name) + '">' + ico('trash', 18) + '</button>' : '') + '</div>';
    return '<main><h1>Nutrition</h1>' + seg('courses') +
      '<div class="banner">' + ico('bell', 26) + '<span class="grow"><b style="display:block">' + toBuy.length + ' à racheter</b><span class="small">Rappel chaque ' + DAYS_LONG[S.shopping.day].toLowerCase() + ' à ' + esc(S.shopping.time) + '</span></span><button class="btn sm" data-a="shopSettings">Régler</button></div>' +
      '<form class="row" data-f="addManual" style="gap:8px"><label for="addItem" class="sr">Ajouter un article</label><input id="addItem" name="name" placeholder="Ajouter un article…" autocomplete="off"><button class="icon-btn" style="background:var(--lime);color:#0B0C0F;width:48px;height:46px" aria-label="Ajouter">' + ico('plus', 22, 3) + '</button></form>' +
      (toBuy.length ? '<button class="btn main full" data-a="shopDone">Courses faites · tout remettre en stock</button>' : '') +
      '<div class="lab">Depuis mon planning repas</div>' +
      (plan.length ? '<div class="card" style="padding:4px 16px">' + plan.map((x) => row(x)).join('') + '</div>' : '<div class="card empty">Ajoute des repas dans Nutrition : les quantités de la semaine arrivent ici.</div>') +
      '<div class="lab">Ajouté par moi</div>' +
      (manual.length ? '<div class="card" style="padding:4px 16px">' + manual.map((x) => row(x, true)).join('') + '</div>' : '<div class="card empty">Rien pour l’instant.</div>') +
      '</main>';
  }

  /* ---------- écran : Suivi ---------- */
  function weeklyAvg() {
    const ws = S.weights.slice().sort((a, b) => (a.date < b.date ? -1 : 1));
    const by = {};
    ws.forEach((w) => { const d = new Date(w.date + 'T12:00:00'); d.setDate(d.getDate() - wd(d)); const k = iso(d); (by[k] = by[k] || []).push(w); });
    return Object.keys(by).sort().map((k) => ({ wk: k, kg: by[k].reduce((s, x) => s + x.kg, 0) / by[k].length, waist: (by[k].filter((x) => x.waist).slice(-1)[0] || {}).waist }));
  }
  function vSuivi() {
    const st = stats(), avg = weeklyAvg().slice(-8);
    let chart = '<div class="empty">Ajoute ta première pesée pour voir ta courbe.</div>';
    if (avg.length) {
      const min = Math.min.apply(null, avg.map((a) => a.kg)) - 0.5, max = Math.max.apply(null, avg.map((a) => a.kg)) + 0.5;
      const x = (i) => avg.length === 1 ? 170 : 20 + i * (300 / (avg.length - 1)), y = (v) => 15 + (max - v) / (max - min) * 110;
      chart = '<svg viewBox="0 0 340 150" width="100%" role="img" aria-label="Poids moyen par semaine"><line x1="0" y1="130" x2="340" y2="130" stroke="#23262E"/>' + (avg.length > 1 ? '<polyline points="' + avg.map((a, i) => x(i) + ',' + y(a.kg).toFixed(1)).join(' ') + '" fill="none" stroke="#C6F432" stroke-width="3" stroke-linejoin="round"/>' : '') + avg.map((a, i) => '<circle cx="' + x(i) + '" cy="' + y(a.kg).toFixed(1) + '" r="5" fill="#C6F432"/><text x="' + x(i) + '" y="146" text-anchor="middle" fill="#9AA0AA" font-size="11">' + fmt(a.kg, 1) + '</text>').join('') + '</svg>';
    }
    const last = avg[avg.length - 1], prev = avg[avg.length - 2];
    const diff = last && prev ? last.kg - prev.kg : null;
    const badges = D.BADGES.map((b) => { const ok = b.test(S, st); return '<div class="badge' + (ok ? '' : ' off') + '"><i>' + (ok ? ico('check', 22, 3) : '?') + '</i>' + b.name + '</div>'; }).join('');
    const isSunday = wd(new Date()) === 6;
    const lastBilan = S.bilans[S.bilans.length - 1];
    return '<main><div class="top"><h1>Suivi</h1><span class="pill lime">' + fmt(st.xp) + ' XP</span></div>' +
      '<div class="card col"><div class="top"><span class="lab">Niveau ' + st.lvl + ' · ' + st.lvlName + '</span><span class="mut small">' + st.inLvl + ' / 500</span></div><div class="bar"><i style="width:' + (st.inLvl / 5) + '%"></i></div></div>' +
      '<div class="card col"><div class="top"><span class="lab">Poids moyen / semaine</span>' + (diff != null ? '<span class="pill" style="color:' + (diff <= 0 ? '#9FD08A' : '#FFB37A') + '">' + (diff > 0 ? '+' : '') + fmt(diff, 1) + ' kg</span>' : '') + '</div>' + chart + '<button class="btn main full" data-a="weigh">Ajouter une pesée</button></div>' +
      '<div class="card col" style="' + (isSunday ? 'border:2px solid var(--lime)' : '') + '"><div class="top"><h2>Bilan du dimanche</h2>' + (isSunday ? '<span class="pill lime">C’est le jour</span>' : '') + '</div>' +
      (lastBilan ? '<div class="mut small">Dernier bilan : ' + new Date(lastBilan.date + 'T12:00:00').toLocaleDateString('fr-FR') + '</div>' : '') +
      '<div class="grid2"><button class="btn" data-a="bilan">Faire le bilan · +50 XP</button><button class="btn" data-a="coach"' + (S.bilans.length ? '' : ' disabled') + '>Résumé coach</button></div></div>' +
      '<div class="card col"><div class="top"><span class="lab">Badges</span><span class="mut small">' + D.BADGES.filter((b) => b.test(S, st)).length + ' / ' + D.BADGES.length + '</span></div><div class="badges">' + badges + '</div></div>' +
      '<div class="card col"><div class="top"><span class="lab">Photos datées</span><label class="btn sm" style="cursor:pointer">+ Ajouter<input type="file" accept="image/*" data-f="photo" class="sr"></label></div>' +
      (PHOTOS.length ? '<div class="photos">' + PHOTOS.slice(0, 9).map((p) => '<button style="background:none;border:0;padding:0;position:relative" data-a="photo" data-id="' + p.id + '"><img src="' + p.data + '" alt="Photo du ' + esc(p.date) + '"><span class="pill" style="position:absolute;left:6px;bottom:6px;font-size:11px">' + esc(p.date.slice(8, 10) + '/' + p.date.slice(5, 7)) + '</span></button>').join('') + '</div>' : '<div class="mut small">Face, profil, dos. Même lumière, chaque dimanche.</div>') + '</div>' +
      '<div class="card col"><span class="lab">Mes données</span><div class="mut small">Tout est stocké sur ce téléphone. Exporte une sauvegarde de temps en temps (Fichiers / iCloud).</div><div class="grid2"><button class="btn" data-a="export">Exporter</button><label class="btn" style="cursor:pointer">Importer<input type="file" accept="application/json,.json" data-f="import" class="sr"></label></div></div>' +
      '</main>';
  }

  /* ---------- rendu ---------- */
  const VIEWS = { semaine: vSemaine, today: vToday, corps: vCorps, muscles: vMuscles, planning: vPlanning, seance: vSeance, nutrition: vNutrition, courses: vCourses, suivi: vSuivi };
  function render() {
    const v = VIEWS[route()] || vToday;
    $app.innerHTML = v() + tabs();
  }
  window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });

  /* minuteur de repos */
  let beeped = false;
  setInterval(() => {
    if (!S.live || !S.live.restEnd) return;
    const r = restLeft();
    const t = document.getElementById('restTxt'), a = document.getElementById('restArc');
    if (t) t.textContent = mmss(r);
    if (a) { const c = 2 * Math.PI * 44; a.setAttribute('stroke-dasharray', (c * Math.min(1, r / (S.live.restTotal || 90))).toFixed(1) + ' ' + c.toFixed(1)); }
    if (r <= 0 && !beeped) { beeped = true; beep(); S.live.restEnd = null; save(); if (route() === 'seance') render(); toast('Repos terminé, à toi !'); }
  }, 500);
  function beep() { try { const C = new (window.AudioContext || window.webkitAudioContext)(); [0, 0.25, 0.5].forEach((t) => { const o = C.createOscillator(), g = C.createGain(); o.frequency.value = 880; o.connect(g); g.connect(C.destination); g.gain.setValueAtTime(0.25, C.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, C.currentTime + t + 0.2); o.start(C.currentTime + t); o.stop(C.currentTime + t + 0.2); }); if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {} }

  /* ---------- formulaires (feuilles) ---------- */
  function sessionSheet(id) {
    const p = S.program.find((x) => x.id === id) || { id: '', name: '', exos: [] };
    sheet('<h2>' + (p.id ? 'Modifier la séance' : 'Nouvelle séance') + '</h2><form class="col" data-f="session" data-id="' + p.id + '">' +
      '<label class="lab" for="sn">Nom</label><input id="sn" name="name" value="' + esc(p.name) + '" required placeholder="Ex. Haut · Force">' +
      '<span class="lab">Exercices (un par ligne : nom ; séries ; reps ; RIR ; repos en s ; muscle)</span>' +
      '<textarea name="exos" style="height:200px" placeholder="Développé couché barre ; 4 ; 5 ; 180 ; pecs">' + esc(p.exos.map((e) => [e.name, e.sets, e.reps, e.rir || '2', e.rest, e.muscle].join(' ; ')).join('\n')) + '</textarea>' +
      '<div class="mut small">Muscles possibles : ' + Object.keys(D.MUSCLES).join(', ') + '</div>' +
      '<button class="btn main full">Enregistrer</button>' + (p.id ? '<button type="button" class="btn full ghost" data-a="delSession" data-id="' + p.id + '">Supprimer la séance</button>' : '') + '</form>');
  }
  function mealSheet(dayIdx, id) {
    const m = (S.meals[dayIdx] || []).find((x) => x.id === id) || { id: '', name: '', time: '', items: [] };
    const F = foods();
    const opts = Object.keys(F).sort((a, b) => F[a].name.localeCompare(F[b].name)).map((k) => '<option value="' + k + '">' + esc(F[k].name) + '</option>').join('');
    const line = (it) => '<div class="row" style="gap:8px"><select name="food" aria-label="Aliment">' + opts.replace('value="' + it.food + '"', 'value="' + it.food + '" selected') + '</select><input name="g" inputmode="decimal" aria-label="Grammes crus" style="width:96px" value="' + (it.g || '') + '" placeholder="g cru"></div>';
    sheet('<h2>' + (m.id ? 'Modifier le repas' : 'Nouveau repas') + ' · ' + DAYS_LONG[dayIdx] + '</h2><form class="col" data-f="meal" data-d="' + dayIdx + '" data-id="' + m.id + '">' +
      '<div class="grid2"><div><label class="lab" for="mn">Nom</label><input id="mn" name="name" value="' + esc(m.name) + '" required placeholder="Déjeuner"></div><div><label class="lab" for="mt">Heure</label><input id="mt" name="time" type="time" value="' + esc(m.time) + '"></div></div>' +
      '<span class="lab">Aliments (poids CRU)</span><div class="col" id="foodLines" style="gap:8px">' + (m.items.length ? m.items : [{ food: 'riz', g: '' }]).map(line).join('') + '</div>' +
      '<button type="button" class="btn sm ghost" data-a="addLine">+ Aliment</button>' +
      '<button type="button" class="btn sm ghost" data-a="customFood">Créer un aliment</button>' +
      '<button class="btn main full">Enregistrer</button>' + (m.id ? '<button type="button" class="btn full ghost" data-a="delMeal" data-d="' + dayIdx + '" data-id="' + m.id + '">Supprimer le repas</button>' : '') + '</form>');
    S.ui._lineTpl = line({ food: 'poulet', g: '' });
  }
  function settingsSheet() {
    const s = S.settings;
    const f = (k, l, t) => '<div><label class="lab" for="s_' + k + '">' + l + '</label><input id="s_' + k + '" name="' + k + '" ' + (t === 'time' ? 'type="time"' : 'inputmode="decimal"') + ' value="' + esc(s[k]) + '"></div>';
    sheet('<h2>Réglages</h2><form class="col" data-f="settings"><div class="grid2">' + f('kcal', 'Calories / jour') + f('p', 'Protéines (g)') + f('g', 'Glucides (g)') + f('l', 'Lipides (g)') + f('steps', 'Objectif pas') + f('bed', 'Heure de coucher', 'time') + '</div><button class="btn main full">Enregistrer</button></form>' +
      '<div class="mut small">Les objectifs sont modifiables à tout moment, selon ce qu’on valide ensemble.</div>');
  }

  function startLive(pid, name, exos) {
    const bi = blockInfo(), dl = !!(bi && bi.deload);
    S.live = { pid, name, i: 0, kg: null, reps: null, restEnd: null, started: Date.now(), deload: dl, exos: exos.map((e) => Object.assign({}, e, { sets: dl ? Math.max(1, e.sets - 1) : e.sets, rir: dl && e.rir && e.rir !== '-' ? '3' : e.rir, done: [] })) };
    save(); if (dl) toast('Semaine allégée : 1 série de moins, RIR 3');
  }
  function exSheet(e) {
    sheet('<h2>' + esc(e.name) + '</h2><div class="row" style="flex-wrap:wrap;gap:6px"><span class="pill lime">' + (e.type === 'bloc' ? esc(e.reps) : e.sets + ' × ' + esc(e.reps)) + '</span>' + (e.rir && e.rir !== '-' ? '<span class="pill">RIR ' + esc(e.rir) + '</span>' : '') + (e.rest ? '<span class="pill">Repos ' + mmss(e.rest) + '</span>' : '') + (D.MUSCLES[e.muscle] ? '<a href="#/muscles/' + e.muscle + '" class="pill" style="color:#FF8A7A">' + D.MUSCLES[e.muscle].name + '</a>' : '') + '</div>' +
      (e.target ? '<div><span class="lab">Cible</span><div>' + esc(e.target) + '</div></div>' : '') + (e.why ? '<div><span class="lab">Pourquoi</span><div>' + esc(e.why) + '</div></div>' : '') + (e.cues ? '<div><span class="lab">Consignes</span><div style="line-height:1.55">' + esc(e.cues) + '</div></div>' : '') +
      '<div class="mut small">RIR = répétitions en réserve. RIR 2 : tu t’arrêtes quand il t’en reste 2 propres.</div><button class="btn full" data-a="closeSheet">OK</button>');
  }
  function sessionView(id) {
    const p = S.program.find((x) => x.id === id); if (!p) return;
    sheet('<div class="top"><h2>' + esc(p.name) + '</h2><button class="btn sm" data-a="editSession" data-id="' + p.id + '">Modifier</button></div>' +
      p.exos.map((e, i) => '<div class="card col" style="gap:6px;padding:12px"><div class="top"><b>' + (i + 1) + '. ' + esc(e.name) + '</b><span class="pill lime">' + (e.type === 'bloc' ? esc(e.reps) : e.sets + ' × ' + esc(e.reps)) + '</span></div><div class="mut small">' + (e.rir && e.rir !== '-' ? 'RIR ' + esc(e.rir) + ' · ' : '') + (e.rest ? 'repos ' + mmss(e.rest) + ' · ' : '') + esc(e.target || (D.MUSCLES[e.muscle] || {}).name || '') + '</div>' + (e.why ? '<div class="small">' + esc(e.why) + '</div>' : '') + (e.cues ? '<div class="small mut" style="line-height:1.5">' + esc(e.cues) + '</div>' : '') + '</div>').join('') +
      '<button class="btn main full" data-a="startTok" data-t="' + p.id + '">Démarrer cette séance</button>');
  }
  function dayPlan(i) {
    const items = planDay(i), isT = i === wd(new Date()), d = day(), done = d.done || {};
    sheet('<h2>' + DAYS_LONG[i] + (isT ? ' · aujourd’hui' : '') + '</h2>' +
      (items.length ? items.map((t) => '<div class="card col" style="gap:10px;padding:12px;border-left:4px solid ' + tokColor(t) + '"><div class="top"><b>' + esc(tokName(t)) + '</b>' + (isT && done[t] ? '<span class="pill lime">Fait</span>' : '') + '</div>' +
        '<div class="grid2">' + (isT ? (done[t] ? '<button class="btn sm" style="background:var(--orange);color:#0B0C0F" data-a="undoTok" data-t="' + esc(t) + '">Annuler (pas fait)</button>' : t === 'footing' ? '<button class="btn sm main" data-a="footingInfo">Voir / valider</button>' : '<button class="btn sm main" data-a="startTok" data-t="' + esc(t) + '">Démarrer</button>') : (t === 'footing' ? '<button class="btn sm" data-a="footingInfo">Consignes</button>' : t.indexOf('opt:') !== 0 ? '<button class="btn sm" data-a="viewSession" data-id="' + esc(t) + '">Voir</button>' : '<span></span>')) +
        '<button class="btn sm" data-a="moveTok" data-d="' + i + '" data-t="' + esc(t) + '">Décaler</button></div>' +
        '<button class="btn sm ghost" data-a="removeTok" data-d="' + i + '" data-t="' + esc(t) + '">Retirer de cette semaine</button></div>').join('') : '<div class="mut">Repos.</div>') +
      '<button class="btn full" data-a="addPick" data-d="' + i + '">' + ico('plus', 18) + 'Ajouter une séance ce jour</button>');
  }
  function optSheet() {
    const i = S.ui.optDay, sel = S.ui.opt || [];
    const near = (j) => (j < 0 || j > 6 ? [] : planDay(j).reduce((a, t) => a.concat(tokMuscles(t)), []));
    const around = near(i - 1).concat(near(i + 1), near(i));
    const warn = sel.filter((m) => around.indexOf(m) >= 0).map((m) => D.MUSCLES[m].name);
    const ex = optExos(sel);
    sheet('<h2>Séance facultative · ' + DAYS_LONG[i] + '</h2><div class="mut small">Choisis 1 à 3 muscles. Séance courte (30-45 min), volume modéré pour bien récupérer pendant la sèche.</div>' +
      '<div class="chips">' + Object.keys(D.MUSCLES).map((m) => '<button class="chip' + (sel.indexOf(m) >= 0 ? ' on' : '') + '" data-a="optToggle" data-m="' + m + '">' + D.MUSCLES[m].name + '</button>').join('') + '</div>' +
      (warn.length ? '<div class="banner" style="font-size:14px">' + ico('bell', 22) + '<span>' + esc(warn.join(', ')) + ' : déjà travaillé la veille, le jour même ou le lendemain. Allège ou choisis un autre muscle.</span></div>' : '') +
      (ex.length ? '<div class="card list" style="padding:4px 14px">' + ex.map((e) => '<div class="item" style="min-height:44px"><span class="grow" style="font-weight:600">' + esc(e.name) + '</span><span class="pill">3 × ' + esc(e.reps) + '</span></div>').join('') + '</div>' : '') +
      '<button class="btn main full" data-a="optSave">Ajouter au ' + DAYS_LONG[i].toLowerCase() + '</button>');
  }

  /* ---------- actions ---------- */
  const A = {
    tile(el) {
      const k = el.dataset.k, d = day();
      if (k === 'meals') location.hash = '#/nutrition';
      else if (k === 'seance') {
        const its = planDay(wd(new Date()));
        if (its.length) dayPlan(wd(new Date()));
        else sheet('<h2>Jour de repos</h2><div class="col small" style="line-height:1.6"><div><b>Objectif :</b> récupérer pour progresser.</div><div><b>Bouge quand même :</b> vise tes ' + fmt(S.settings.steps) + ' pas (marche, escaliers).</div><div><b>Option :</b> 10 min de mobilité (hanches, épaules, chevilles).</div><div><b>Nutrition :</b> même plan repas, garde tes protéines.</div></div><button class="btn main full" data-a="optPick" data-d="' + wd(new Date()) + '">Ajouter une séance facultative</button><button class="btn full ghost" data-a="closeSheet">OK</button>');
      }
      else if (k === 'steps') sheet('<h2>Pas du jour</h2><form class="col" data-f="steps"><label class="lab" for="st">Nombre de pas (app Santé)</label><input id="st" name="steps" inputmode="numeric" value="' + (d.steps || '') + '"><button class="btn main full">Enregistrer</button></form>');
      else if (k === 'sleep') { d.sleep = !d.sleep; save(); render(); if (d.sleep) toast('+20 XP · bien joué'); }
    },
    footingDone() { const d = day(); d.done = d.done || {}; d.done.footing = true; save(); closeSheet(); render(); toast('Footing validé · +50 XP'); },
    undoTok(el) { const d = day(); d.done = d.done || {}; delete d.done[el.dataset.t]; d.seance = false; save(); closeSheet(); render(); toast('Annulé'); },
    dayPlan(el) { dayPlan(+el.dataset.d); },
    startTok(el) {
      const t = el.dataset.t; closeSheet();
      if (t === 'footing') { A.footingInfo(); return; }
      if (S.live && !confirm('Une séance est déjà en cours. La remplacer ?')) { location.hash = '#/seance'; return; }
      if (t.indexOf('opt:') === 0) startLive(t, tokName(t), optExos(t.slice(4).split(',')));
      else { const p = S.program.find((x) => x.id === t); if (!p) return; startLive(p.id, p.name, p.exos); }
      location.hash = '#/seance'; render();
    },
    moveTok(el) {
      const i = +el.dataset.d, t = el.dataset.t;
      sheet('<h2>Décaler « ' + esc(tokName(t)) + ' »</h2><div class="mut small">Choisis le nouveau jour (cette semaine). Tu peux la mettre sur un jour qui a déjà une séance.</div><div class="col" style="gap:8px">' + DAYS_LONG.map((n, j) => { const its = planDay(j); return '<button class="btn full" style="justify-content:space-between' + (j === i ? ';opacity:.4' : '') + '" data-a="moveTo" data-from="' + i + '" data-to="' + j + '" data-t="' + esc(t) + '"' + (j === i ? ' disabled' : '') + '><span>' + n + '</span><span class="mut small">' + (its.length ? esc(its.map(tokName).join(' + ')) : 'Repos') + '</span></button>'; }).join('') + '</div>');
    },
    moveTo(el) { const o = ensureOver(), f = +el.dataset.from, to = +el.dataset.to, t = el.dataset.t; const k = o[f].indexOf(t); if (k >= 0) o[f].splice(k, 1); o[to].push(t); save(); closeSheet(); render(); toast('Déplacée à ' + DAYS_LONG[to].toLowerCase()); },
    removeTok(el) { const o = ensureOver(), i = +el.dataset.d, k = o[i].indexOf(el.dataset.t); if (k >= 0) o[i].splice(k, 1); save(); closeSheet(); render(); toast('Retirée de cette semaine'); },
    addTok(el) { const o = ensureOver(); o[+el.dataset.d].push(el.dataset.t); save(); closeSheet(); render(); toast('Ajoutée'); },
    addPick(el) { const i = +el.dataset.d; sheet('<h2>Ajouter · ' + DAYS_LONG[i] + '</h2><div class="col" style="gap:8px">' + S.program.map((p) => '<button class="btn full" data-a="addTok" data-d="' + i + '" data-t="' + p.id + '">' + esc(p.name) + '</button>').join('') + '<button class="btn full" data-a="addTok" data-d="' + i + '" data-t="footing">Footing Z2</button><button class="btn main full" data-a="optPick" data-d="' + i + '">Séance facultative (je choisis les muscles)</button></div>'); },
    optPick(el) { S.ui.opt = []; S.ui.optDay = +el.dataset.d; optSheet(); },
    optToggle(el) { const m = el.dataset.m, a = S.ui.opt || []; const k = a.indexOf(m); if (k >= 0) a.splice(k, 1); else if (a.length < 3) a.push(m); else toast('3 muscles maximum'); S.ui.opt = a; optSheet(); },
    optSave() { if (!(S.ui.opt || []).length) { toast('Choisis au moins un muscle'); return; } const o = ensureOver(); o[S.ui.optDay].push('opt:' + S.ui.opt.join(',')); save(); closeSheet(); render(); toast('Séance facultative ajoutée'); },
    resetWeek() { if (!confirm('Revenir à la semaine type pour cette semaine ?')) return; delete S.over[monday()]; save(); render(); },
    viewSession(el) { sessionView(el.dataset.id); },
    exInfo() { exSheet(S.live.exos[S.live.i]); },
    closeSheet() { closeSheet(); },
    footingInfo() {
      const d = day();
      sheet('<h2>Footing de reprise</h2>' +
        '<div class="grid2"><div class="card" style="padding:12px"><div class="lab">Durée</div><b class="h" style="font-size:20px">30-40 min</b></div><div class="card" style="padding:12px"><div class="lab">Intensité</div><b class="h" style="font-size:20px">Facile (Z2)</b></div></div>' +
        '<div class="col small" style="gap:8px;line-height:1.55">' +
        '<div><b>Quand :</b> le dimanche. <b>Optionnel</b> selon ton énergie : si tu es fatigué, remplace par 45 min de marche.</div>' +
        '<div><b>Allure :</b> tu dois pouvoir parler en phrases complètes. Si tu es essoufflé, ralentis ou marche.</div>' +
        '<div><b>Déroulé :</b> 5 min de marche rapide, puis la course, puis 5 min de marche pour finir.</div>' +
        '<div><b>Semaines 1-2 :</b> 25-30 min en alternant 4 min de course / 1 min de marche si besoin.</div>' +
        '<div><b>Ensuite :</b> course continue 30 min, puis jusqu’à 40 min.</div>' +
        '<div><b>Stop si :</b> douleur au genou, au tibia ou au tendon d’Achille.</div></div>' +
        (d.done && d.done.footing ? '<button class="btn full" style="background:var(--orange);color:#0B0C0F" data-a="undoTok" data-t="footing">Annuler : pas encore fait</button>' : '<button class="btn main full" data-a="footingDone">J’ai fait mon footing · +50 XP</button>'));
    },
    settings: settingsSheet,
    view(el) { S.ui.view = el.dataset.v; if (S.ui.muscle && !(el.dataset.v === 'back' ? B.BACK_KEYS : B.FRONT_KEYS).includes(S.ui.muscle)) S.ui.muscle = null; save(); render(); },
    muscle(el) { S.ui.muscle = el.dataset.m; save(); render(); },
    addEx(el) {
      if (!S.program.length) { toast('Crée d’abord une séance dans le planning.'); return; }
      const n = el.dataset.n, m = el.dataset.m, sr = (el.dataset.s || '3×10').split('×');
      sheet('<h2>Ajouter « ' + esc(n) + ' »</h2><div class="col">' + S.program.map((p) => '<button class="btn full" data-a="addExTo" data-id="' + p.id + '" data-n="' + esc(n) + '" data-m="' + m + '" data-sets="' + (parseInt(sr[0], 10) || 3) + '" data-reps="' + esc((sr[1] || '10').trim()) + '">' + esc(p.name) + '</button>').join('') + '</div>');
    },
    addExTo(el) { const p = S.program.find((x) => x.id === el.dataset.id); p.exos.push({ name: el.dataset.n, muscle: el.dataset.m, sets: parseInt(el.dataset.sets, 10) || 3, reps: el.dataset.reps, rest: 90 }); save(); closeSheet(); toast('Ajouté à ' + p.name); render(); },
    newSession() { sessionSheet(); },
    editSession(el) { sessionSheet(el.dataset.id); },
    delSession(el) { if (!confirm('Supprimer cette séance ?')) return; const id = el.dataset.id; S.program = S.program.filter((p) => p.id !== id); const strip = (w) => { for (let i = 0; i < 7; i++) w[i] = (w[i] || []).filter((x) => x !== id); }; strip(S.week); Object.values(S.over).forEach(strip); save(); closeSheet(); render(); },
    loadTemplate() {
      if (S.program.length && !confirm('Remplacer ton programme actuel par le ' + D.PROGRAM_LABEL + ' ? Ton historique de séances est conservé.')) return;
      const ids = {};
      S.program = D.PROGRAM_TEMPLATE.map((p) => { const id = uid(); ids[p.key] = id; return { id, name: p.name, exos: p.exos.map((e) => ({ type: e.type, name: e.n, muscle: e.m, sets: e.s, reps: e.r, rir: e.rir, rest: e.rest, target: e.t, why: e.why, cues: e.cues })) }; });
      for (let i = 0; i < 7; i++) S.week[i] = (D.WEEK_TEMPLATE[i] || []).map((k) => ids[k] || k);
      S.over = {};
      S.settings.start = today() < '2026-12-07' ? '2026-12-07' : monday(); S.progVersion = D.PROGRAM_VERSION;
      save(); render(); toast('Programme chargé');
    },
    start(el) { const p = S.program.find((x) => x.id === el.dataset.id); startLive(p.id, p.name, p.exos); render(); },
    kg(el) { const L = S.live, ex = L.exos[L.i], tg = target(ex), lp = lastPerf(ex.name); const base = L.kg != null ? L.kg : (tg.kg != null ? tg.kg : (lp ? lp.best.kg : 20)); L.kg = Math.max(0, base + parseNum(el.dataset.d)); save(); render(); },
    reps(el) { const L = S.live, ex = L.exos[L.i], tg = target(ex); const base = L.reps != null ? L.reps : (parseInt(String(tg.reps).split('-')[0], 10) || 8); L.reps = Math.max(1, base + parseInt(el.dataset.d, 10)); save(); render(); },
    validateSet() {
      const L = S.live, ex = L.exos[L.i];
    if (ex.type === 'bloc') return '<main><div class="lab">' + esc(L.name) + ' · ' + (L.i + 1) + '/' + L.exos.length + '</div><h1 style="font-size:26px">' + esc(ex.name) + '</h1>' +
      '<div class="card col" style="border-color:#5AB0FF"><span class="pill" style="align-self:flex-start;color:#8EC8FF">' + esc(ex.reps) + '</span><div style="line-height:1.6;font-size:16px">' + esc(ex.cues) + '</div><div class="mut small">' + esc(ex.why || '') + '</div></div>' +
      '<button class="btn main big full" data-a="nextEx">' + (L.i < L.exos.length - 1 ? 'C’est fait · suivant' : 'Terminer la séance · +50 XP') + '</button>' +
      '<div class="grid2" style="gap:8px"><button class="btn sm ghost" data-a="prevEx"' + (L.i === 0 ? ' disabled' : '') + '>Préc.</button><button class="btn sm ghost" data-a="abort">Arrêter</button></div></main>';
    const tg = target(ex), lp = lastPerf(ex.name);
      const kg = L.kg != null ? L.kg : (tg.kg != null ? tg.kg : (lp ? lp.best.kg : 20));
      const reps = L.reps != null ? L.reps : (parseInt(String(tg.reps).split('-')[0], 10) || 8);
      const best = Math.max(bestEver(ex.name), ...ex.done.map((s) => s.kg * (1 + s.reps / 30)));
      const pr = best > 0 && kg * (1 + reps / 30) > best;
      ex.done.push({ kg, reps, pr });
      day().sets = (day().sets || 0) + 1;
      if (ex.done.length < ex.sets) { L.restTotal = ex.rest || 90; L.restEnd = Date.now() + L.restTotal * 1000; beeped = false; }
      save(); render(); toast(pr ? 'Nouveau record !' : '+5 XP');
    },
    restAdd(el) { if (S.live.restEnd) { S.live.restEnd += parseInt(el.dataset.d, 10) * 1000; save(); render(); } },
    restSkip() { S.live.restEnd = null; save(); render(); },
    prevEx() { S.live.i = Math.max(0, S.live.i - 1); S.live.kg = S.live.reps = null; save(); render(); },
    skipEx() { A.nextEx(); },
    nextEx() {
      const L = S.live; L.kg = L.reps = null; L.restEnd = null;
      if (L.i < L.exos.length - 1) { L.i++; save(); render(); window.scrollTo(0, 0); return; }
      const exos = L.exos.filter((e) => e.done.length && e.type !== 'bloc').map((e) => ({ name: e.name, muscle: e.muscle, sets: e.done.map((s) => ({ kg: s.kg, reps: s.reps })) }));
      const prs = L.exos.reduce((s, e) => s + e.done.filter((x) => x.pr).length, 0);
      if (exos.length) { S.history.push({ date: today(), pid: L.pid, name: L.name, exos, prs, min: Math.round((Date.now() - L.started) / 60000) }); const dd = day(); dd.done = dd.done || {}; dd.done[L.pid] = true; }
      S.live = null; save(); location.hash = '#/today'; render(); toast(exos.length ? 'Séance terminée · +50 XP' : 'Séance vide, rien enregistré');
    },
    abort() { if (confirm('Abandonner la séance en cours ? Les séries ne seront pas enregistrées.')) { S.live = null; save(); render(); } },
    loadMealPlan() {
      const has = Object.values(S.meals).some((a) => a && a.length);
      if (has && !confirm('Remplacer tous tes repas actuels par le plan type ?')) return;
      S.meals = {}; D.MEAL_PLAN.forEach((d, i) => { S.meals[i] = d.map((m) => ({ id: uid(), name: m.name, time: m.time, items: m.items.map((x) => ({ food: x.food, g: x.g })) })); });
      Object.assign(S.settings, { kcal: 2100, p: 170, g: 230, l: 60 });
      save(); render(); toast('Plan repas chargé · courses prêtes');
    },
    stockOut(el) { const k = 'f:' + el.dataset.f; S.shopping.out[k] = !S.shopping.out[k]; save(); closeSheet(); render(); toast(S.shopping.out[k] ? 'Ajouté aux courses à racheter' : 'Remis en stock'); },
    openDay(el) { S.ui.nday = +el.dataset.d; save(); location.hash = '#/nutrition'; },
    nday(el) { S.ui.nday = +el.dataset.d; save(); render(); },
    eat(el) { const d = day(); d.eaten[el.dataset.id] = !d.eaten[el.dataset.id]; save(); render(); if (d.eaten[el.dataset.id]) toast('+15 XP'); },
    newMeal(el) { mealSheet(+el.dataset.d); },
    editMeal(el) { mealSheet(S.ui.nday != null ? S.ui.nday : wd(new Date()), el.dataset.id); },
    addLine() { const c = document.getElementById('foodLines'); c.insertAdjacentHTML('beforeend', S.ui._lineTpl); },
    delMeal(el) { S.meals[el.dataset.d] = S.meals[el.dataset.d].filter((m) => m.id !== el.dataset.id); save(); closeSheet(); render(); },
    copyDay(el) { const from = +el.dataset.d; sheet('<h2>Copier ' + DAYS_LONG[from].toLowerCase() + ' vers…</h2><form class="col" data-f="copyDay" data-d="' + from + '"><div class="chips">' + DAYS_LONG.map((n, i) => i === from ? '' : '<label class="chip" style="display:inline-flex;align-items:center;gap:6px"><input type="checkbox" name="d" value="' + i + '" style="width:18px;height:18px">' + n + '</label>').join('') + '</div><div class="mut small">Remplace les repas des jours cochés.</div><button class="btn main full">Copier</button></form>'); },
    customFood() { sheet('<h2>Nouvel aliment</h2><form class="col" data-f="food"><label class="lab" for="fn">Nom</label><input id="fn" name="name" required><span class="lab">Pour 100 g cru</span><div class="grid2"><input name="kcal" inputmode="decimal" placeholder="kcal" aria-label="kcal"><input name="p" inputmode="decimal" placeholder="Protéines g" aria-label="Protéines"><input name="g" inputmode="decimal" placeholder="Glucides g" aria-label="Glucides"><input name="l" inputmode="decimal" placeholder="Lipides g" aria-label="Lipides"></div><label class="lab" for="fc">Poids cuit / cru (1 si pas de cuisson)</label><input id="fc" name="cook" inputmode="decimal" value="1"><button class="btn main full">Créer</button></form>'); },
    foodInfo(el) { const f = foods()[el.dataset.f]; if (!f) return; sheet('<h2>' + esc(f.name) + '</h2><div class="mut">' + esc(f.ben || '') + '</div><div class="grid2"><div class="card"><div class="lab">Pour 100 g cru</div><b class="h" style="font-size:22px">' + fmt(f.kcal) + ' kcal</b><div class="small mut">P ' + fmt(f.p, 1) + ' · G ' + fmt(f.g, 1) + ' · L ' + fmt(f.l, 1) + '</div></div><div class="card"><div class="lab">Cuisson</div><b class="h" style="font-size:22px">' + (f.cook === 1 ? '—' : '×' + fmt(f.cook, 2)) + '</b><div class="small mut">' + (f.cook > 1 ? 'absorbe de l’eau' : f.cook < 1 ? 'perd de l’eau' : 'pas de cuisson') + '</div></div></div><div class="mut small">Valeurs moyennes indicatives (tables nutritionnelles). Pèse de préférence cru.</div>' + (S.shopping.out['f:' + el.dataset.f] ? '<button class="btn full" data-a="stockOut" data-f="' + esc(el.dataset.f) + '">Remettre en stock</button>' : '<button class="btn full" style="background:var(--orange);color:#0B0C0F" data-a="stockOut" data-f="' + esc(el.dataset.f) + '">' + ico('cart', 18) + 'Il n’y en a plus · à racheter</button>')); },
    toggleOut(el) { const k = el.dataset.k; S.shopping.out[k] = !S.shopping.out[k]; save(); render(); },
    delManual(el) { S.shopping.manual = S.shopping.manual.filter((m) => m.id !== el.dataset.id); delete S.shopping.out['m:' + el.dataset.id]; save(); render(); },
    shopDone() { S.shopping.out = {}; S.shopping.lastDone = today(); save(); render(); toast('Courses faites · +20 XP'); const d = day(); d.sets = (d.sets || 0) + 4; save(); },
    shopSettings() { sheet('<h2>Rappel courses</h2><form class="col" data-f="shop"><label class="lab" for="sd">Jour</label><select id="sd" name="day">' + DAYS_LONG.map((n, i) => '<option value="' + i + '"' + (i === +S.shopping.day ? ' selected' : '') + '>' + n + '</option>').join('') + '</select><label class="lab" for="stt">Heure</label><input id="stt" name="time" type="time" value="' + esc(S.shopping.time) + '"><button class="btn main full">Enregistrer</button></form><div class="card col"><b>Notifications push</b><div class="mut small">Le rappel s’affiche déjà dans l’app (bandeau sur l’accueil le jour J). Les vraies notifications iPhone arrivent dans une prochaine mise à jour : elles demandent un petit service d’envoi.</div></div>'); },
    weigh() { sheet('<h2>Pesée</h2><form class="col" data-f="weigh"><label class="lab" for="wd">Date</label><input id="wd" name="date" type="date" value="' + today() + '"><div class="grid2"><div><label class="lab" for="wk">Poids (kg)</label><input id="wk" name="kg" inputmode="decimal" required></div><div><label class="lab" for="ww">Tour de taille (cm)</label><input id="ww" name="waist" inputmode="decimal" placeholder="optionnel"></div></div><div class="mut small">Le matin, à jeun, après les toilettes.</div><button class="btn main full">Enregistrer</button></form>'); },
    bilan() {
      const sc = (n, l) => '<div class="top"><b>' + l + '</b><div class="scale" data-scale="' + n + '">' + [1, 2, 3, 4, 5].map((i) => '<button type="button" data-a="scale" data-n="' + n + '" data-v="' + i + '">' + i + '</button>').join('') + '</div></div><input type="hidden" name="' + n + '" value="">';
      sheet('<h2>Bilan du dimanche</h2><form class="col" data-f="bilan">' + sc('energie', 'Énergie') + sc('faim', 'Faim') + sc('motivation', 'Motivation') + sc('sommeil', 'Sommeil') + '<label class="lab" for="bn">Remarques</label><textarea id="bn" name="note" placeholder="Douleurs, envies, difficultés…"></textarea><button class="btn main full">Valider · +50 XP</button></form>');
    },
    scale(el) { const f = el.closest('form'); f.querySelector('input[name="' + el.dataset.n + '"]').value = el.dataset.v; el.parentNode.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === el)); },
    coach() {
      const b = S.bilans[S.bilans.length - 1]; const avg = weeklyAvg(); const last = avg[avg.length - 1], prev = avg[avg.length - 2];
      const end = b.date, start = addDays(end, -6);
      const ds = Object.keys(S.days).filter((k) => k >= start && k <= end);
      const steps = ds.length ? Math.round(ds.reduce((s, k) => s + (S.days[k].steps || 0), 0) / ds.length) : 0;
      const sessions = S.history.filter((h) => h.date >= start && h.date <= end).length;
      const txt = 'Bilan semaine du ' + start + ' au ' + end + '\n' +
        'Poids moyen : ' + (last ? fmt(last.kg, 1) + ' kg' + (prev ? ' (' + (last.kg - prev.kg > 0 ? '+' : '') + fmt(last.kg - prev.kg, 1) + ')' : '') : '—') + '\n' +
        'Tour de taille : ' + (last && last.waist ? last.waist + ' cm' : '—') + '\n' +
        'Séances : ' + sessions + ' · Pas moyens : ' + fmt(steps) + '\n' +
        'Énergie ' + (b.energie || '-') + '/5 · Faim ' + (b.faim || '-') + '/5 · Motivation ' + (b.motivation || '-') + '/5 · Sommeil ' + (b.sommeil || '-') + '/5\n' +
        (b.note ? 'Note : ' + b.note : '');
      sheet('<h2>Résumé pour le coach</h2><textarea id="coachTxt" style="height:200px;font:500 14px/1.5 ui-monospace,Menlo,monospace" readonly>' + esc(txt) + '</textarea><button class="btn main full" data-a="copyCoach">Copier</button>');
    },
    copyCoach() { const t = document.getElementById('coachTxt'); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => toast('Copié : colle-le dans la conversation'), () => { t.select(); document.execCommand('copy'); toast('Copié'); }); },
    photo(el) { const p = PHOTOS.find((x) => x.id === el.dataset.id); sheet('<img src="' + p.data + '" alt="" style="width:100%;border-radius:16px"><div class="top"><span class="mut">' + esc(p.date) + '</span><button class="btn sm ghost" data-a="delPhoto" data-id="' + p.id + '">Supprimer</button></div>'); },
    delPhoto(el) { if (!confirm('Supprimer cette photo ?')) return; idb.del(el.dataset.id).then(() => { PHOTOS = PHOTOS.filter((x) => x.id !== el.dataset.id); closeSheet(); render(); }); },
    export() {
      const go = (photos) => { const blob = new Blob([JSON.stringify({ app: 'transfo', exported: new Date().toISOString(), state: Object.assign({}, S, { ui: {} }), photos })], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'transfo-sauvegarde-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000); toast('Sauvegarde exportée'); };
      go(PHOTOS);
    }
  };

  /* ---------- formulaires ---------- */
  const FORMS = {
    steps(f) { day().steps = parseInt(f.steps.value, 10) || 0; save(); closeSheet(); render(); if (day().steps >= S.settings.steps) toast('Objectif pas atteint · +20 XP'); },
    settings(f) { ['kcal', 'p', 'g', 'l', 'steps'].forEach((k) => { const v = parseNum(f[k].value); if (!isNaN(v)) S.settings[k] = v; }); S.settings.bed = f.bed.value || S.settings.bed; save(); closeSheet(); render(); },
    session(f) {
      const id = f.dataset.id, old = (S.program.find((x) => x.id === id) || { exos: [] }).exos;
      const exos = f.exos.value.split('\n').map((l) => l.split(';').map((x) => x.trim())).filter((x) => x[0]).map((x) => Object.assign({}, old.find((o) => o.name === x[0]) || {}, { name: x[0], sets: parseInt(x[1], 10) || 3, reps: x[2] || '10', rir: x[3] || '2', rest: parseInt(x[4], 10) || 90, muscle: D.MUSCLES[x[5]] ? x[5] : '' }));
      if (id) { const p = S.program.find((x) => x.id === id); p.name = f.name.value.trim(); p.exos = exos; } else S.program.push({ id: uid(), name: f.name.value.trim(), exos });
      save(); closeSheet(); render();
    },
    meal(f) {
      const di = +f.dataset.d, id = f.dataset.id;
      const foodsSel = f.querySelectorAll('select[name="food"]'), gs = f.querySelectorAll('input[name="g"]');
      const items = []; foodsSel.forEach((s, i) => { const g = parseNum(gs[i].value); if (g > 0) items.push({ food: s.value, g }); });
      const m = { id: id || uid(), name: f.name.value.trim() || 'Repas', time: f.time.value, items };
      const arr = S.meals[di] = S.meals[di] || [];
      const i = arr.findIndex((x) => x.id === m.id); if (i >= 0) arr[i] = m; else arr.push(m);
      arr.sort((a, b) => (a.time || '99') < (b.time || '99') ? -1 : 1);
      save(); closeSheet(); render();
    },
    copyDay(f) { const from = +f.dataset.d; f.querySelectorAll('input[name="d"]:checked').forEach((c) => { S.meals[c.value] = S.meals[from].map((m) => Object.assign({}, m, { id: uid(), items: m.items.map((x) => Object.assign({}, x)) })); }); save(); closeSheet(); render(); toast('Repas copiés'); },
    food(f) { const k = 'c_' + uid(); S.customFoods[k] = { name: f.name.value.trim(), kcal: parseNum(f.kcal.value) || 0, p: parseNum(f.p.value) || 0, g: parseNum(f.g.value) || 0, l: parseNum(f.l.value) || 0, cook: parseNum(f.cook.value) || 1, ben: '' }; save(); closeSheet(); toast('Aliment créé'); render(); },
    addManual(f) { const v = f.name.value.trim(); if (!v) return; S.shopping.manual.push({ id: uid(), name: v }); save(); render(); const i = document.getElementById('addItem'); if (i) i.focus(); },
    shop(f) { S.shopping.day = +f.day.value; S.shopping.time = f.time.value || '10:00'; save(); closeSheet(); render(); },
    weigh(f) { const kg = parseNum(f.kg.value); if (!(kg > 0)) return; const w = parseNum(f.waist.value); S.weights = S.weights.filter((x) => x.date !== f.date.value); S.weights.push({ date: f.date.value, kg, waist: w > 0 ? w : null }); save(); closeSheet(); render(); toast('Pesée enregistrée'); },
    bilan(f) { const b = { date: today(), note: f.note.value.trim() }; ['energie', 'faim', 'motivation', 'sommeil'].forEach((k) => { b[k] = parseInt(f[k].value, 10) || null; }); S.bilans = S.bilans.filter((x) => x.date !== b.date); S.bilans.push(b); save(); closeSheet(); render(); toast('Bilan enregistré · +50 XP'); A.coach(); }
  };

  document.addEventListener('click', (e) => {
    const m = e.target.closest('[data-m].mz');
    if (m) { S.ui.muscle = m.getAttribute('data-m'); save(); render(); return; }
    const el = e.target.closest('[data-a]');
    if (el && A[el.dataset.a]) { e.preventDefault(); A[el.dataset.a](el); }
  });
  document.addEventListener('submit', (e) => { const f = e.target; if (f.dataset.f && FORMS[f.dataset.f]) { e.preventDefault(); FORMS[f.dataset.f](f); } });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.f === 'photo' && t.files[0]) {
      const r = new FileReader();
      r.onload = () => { const img = new Image(); img.onload = () => { const max = 900, sc = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = img.width * sc; c.height = img.height * sc; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); const p = { id: uid(), date: today(), data: c.toDataURL('image/jpeg', 0.75) }; idb.put(p).then(() => { PHOTOS.unshift(p); render(); toast('Photo ajoutée'); }); }; img.src = r.result; };
      r.readAsDataURL(t.files[0]);
    }
    if (t.dataset.f === 'import' && t.files[0]) {
      const r = new FileReader();
      r.onload = () => {
        try {
          const j = JSON.parse(r.result); if (j.app !== 'transfo' || !j.state) throw new Error();
          if (!confirm('Remplacer toutes les données actuelles par cette sauvegarde ?')) return;
          S = Object.assign(blank(), j.state); save();
          Promise.all((j.photos || []).map((p) => idb.put(p))).then(() => idb.all()).then((a) => { PHOTOS = (a || []).sort((x, y) => (x.date < y.date ? 1 : -1)); render(); toast('Sauvegarde importée'); });
        } catch (err) { toast('Fichier de sauvegarde invalide'); }
      };
      r.readAsText(t.files[0]);
    }
  });

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
  render();
})();

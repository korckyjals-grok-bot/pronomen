/* Ich, du, wir – Pronomen — lógica pura (sin DOM): puntaje, marca verde, selección sin repetir, cola del Desafío sin tiempo. v1.0.1
   Mismas convenciones que Mein Tag in der Stadt 1.1.x / Fahrzeuge 1.1.x / der·die·das Orte 1.1.x. */
(function (g) {
  'use strict';
  var CK = 'aleman_check_pronomen', BK = 'pronomen_best', TOPICS = ['nomakk', 'dat', 'ersiees'];
  var BK_UNTIMED = 'pronomen_best_untimed', UNTIMED_N = 10;
  function qualifies(score, done) { return score >= 13 && done === score; }
  function getChecks(st) { try { var v = JSON.parse(st.getItem(CK) || '[]'); return Array.isArray(v) ? v.filter(function (t) { return TOPICS.indexOf(t) >= 0; }) : []; } catch (e) { return []; } }
  /* Guarda récord y marcas. Devuelve {record, granted, checks} */
  function applyChallenge(st, topics, score, done) {
    var out = { record: false, granted: false, checks: getChecks(st) };
    var best = +(st.getItem(BK) || 0);
    if (score > best) { st.setItem(BK, String(score)); out.record = true; }
    if (qualifies(score, done)) {
      (topics || []).forEach(function (t) { if (TOPICS.indexOf(t) >= 0 && out.checks.indexOf(t) < 0) out.checks.push(t); });
      st.setItem(CK, JSON.stringify(out.checks));
      out.granted = true;
    }
    return out;
  }
  /* Desafío: SIEMPRE las preguntas rápidas de los 3 temas. Practicar: solo los temas marcados. */
  function pool(items, topics, chal) {
    if (chal) return items.filter(function (it) { return it.kind === 'mc' && it.fast === true; });
    return items.filter(function (it) { return topics.indexOf(it.topic) >= 0; });
  }
  function rightOf(it) { return it.a; }
  function isRight(it, given) { return given === it.a; }
  /* Al azar evitando los últimos N ids y el mismo grupo dos veces seguidas */
  function makePicker(list, rng, recentN) {
    rng = rng || Math.random;
    var recent = [], lastG = null;
    var N = Math.min(recentN == null ? 12 : recentN, Math.max(0, list.length - 1));
    return function () {
      var cand = list.filter(function (x) { return recent.indexOf(x.id) < 0 && x.grp !== lastG; });
      if (!cand.length) cand = list.filter(function (x) { return x.grp !== lastG; });
      if (!cand.length) cand = list.slice();
      var pick = cand[Math.floor(rng() * cand.length)];
      recent.push(pick.id); if (recent.length > N) recent.shift();
      lastG = pick.grp;
      return pick;
    };
  }
  function shuffle(a, rng) { rng = rng || Math.random; a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function optionsFor(it, rng) { return shuffle(it.o, rng); }
  /* ---------- Desafío sin tiempo ---------- */
  function clampUntimedBest(v, max) {
    max = max == null ? UNTIMED_N : max;
    var s = v == null ? '' : String(v);
    if (!/^(0|[1-9]\d*)$/.test(s)) return 0;
    var n = Number(s);
    return Number.isInteger(n) && n >= 0 && n <= max ? n : 0;
  }
  function getUntimedBest(st) { try { return clampUntimedBest(st.getItem(BK_UNTIMED)); } catch (e) { return 0; } }
  /* Solo BK_UNTIMED, solo si la ronda se completó y supera la mejor marca. Nunca toca CK ni BK. */
  function applyUntimed(st, score, goal, completed) {
    var best = getUntimedBest(st), out = { record: false, best: best, saved: false };
    if (!completed) return out;
    if (clampUntimedBest(score, goal) !== score) return out;
    if (score > best) { st.setItem(BK_UNTIMED, String(score)); out.record = true; out.best = score; out.saved = true; }
    return out;
  }
  /* ---- Regla «ninguna pregunta muestra la respuesta de otra» (en la misma ronda sin tiempo, en cualquier orden) ----
     Lo visible de A: consigna, frase completa, pista entre paréntesis, CADA opción, explicación ℹ️ y Ayuda.
     A revela B si:
     - frase: muestra la frase completa de B o la respuesta de B junto a la palabra vecina del hueco («sehe dich», «mit uns»);
     - regla: A y B usan la misma palabra que decide el caso (helfen, mit, für…) y la misma respuesta
       (la ℹ️ de A dice «helfen + Dativ → mir»);
     Además nunca dos del mismo grupo («Wie geht es …?») ni del mismo sustantivo. */
  function norm(x) { return ' ' + String(x || '').replace(/<[^>]+>/g, ' ').replace(/[^\p{L}\p{N}-]+/gu, ' ').toLowerCase().trim() + ' '; }
  function filled(it) { return it.de.replace('___', it.a); }
  var MEMO = {};
  function allText(it) { if (MEMO[it.id]) return MEMO[it.id]; return MEMO[it.id] = norm([it.q, filled(it), it.cue, it.e, it.ees, it.help].concat(it.o || []).join(' | ')); }
  function hasW(t, w) { return t.indexOf(' ' + norm(w).trim() + ' ') >= 0; }
  function gapCtx(b) {
    var p = b.de.split('___'), l = norm(p[0]).trim().split(' ').filter(Boolean), r = norm(p[1]).trim().split(' ').filter(Boolean), a = norm(b.a).trim(), out = [];
    if (l.length) out.push(l[l.length - 1] + ' ' + a); if (r.length) out.push(a + ' ' + r[0]);
    return out;
  }
  function reveals(a, b) {
    if (a === b) return false;
    var t = allText(a), gc = gapCtx(b);
    if (hasW(t, filled(b))) return 'frase';
    for (var i = 0; i < gc.length; i++) if (hasW(t, gc[i])) return 'frase';
    if (a.tr === b.tr && a.case === b.case && a.a.toLowerCase() === b.a.toLowerCase() && a.case !== 'N') return 'regla';
    return false;
  }
  function gk(it) { return it.grp || it.id; }
  function clash(a, b) {
    if (a === b || a.id === b.id || gk(a) === gk(b)) return true;
    if (a.noun && a.noun === b.noun) return true;
    return !!(reveals(a, b) || reveals(b, a));
  }
  function clashMap(items) {
    MEMO = {};
    var m = {}; items.forEach(function (x) { m[x.id] = {}; });
    for (var i = 0; i < items.length; i++) for (var j = i + 1; j < items.length; j++) if (clash(items[i], items[j])) { m[items[i].id][items[j].id] = 1; m[items[j].id][items[i].id] = 1; }
    return m;
  }
  /* Pesos por pregunta (solo el sin tiempo): una pregunta que choca con muchas saldría menos que en el 60 s; su peso lo compensa.
     Calculados con tests/calibrate_weights.mjs. Una pregunta sin peso cuenta como 1. */
  var UW = {"nomakk-0":0.9483,"nomakk-1":1.261,"nomakk-2":0.9711,"nomakk-3":0.9742,"nomakk-4":0.961,"nomakk-5":1.153,"nomakk-6":1.006,"nomakk-7":0.9666,"nomakk-8":0.9935,"nomakk-9":0.953,"nomakk-10":1.187,"nomakk-11":0.9596,"nomakk-12":0.9527,"nomakk-13":0.9714,"nomakk-14":1.031,"nomakk-15":0.9667,"nomakk-16":1.34,"nomakk-17":1.083,"nomakk-18":0.9534,"nomakk-19":1.023,"nomakk-20":0.9569,"nomakk-21":1.024,"nomakk-22":0.9486,"nomakk-23":0.9446,"nomakk-24":0.9489,"nomakk-25":1.211,"nomakk-26":0.9483,"dat-0":1.026,"dat-1":0.9734,"dat-2":0.9653,"dat-3":0.9728,"dat-4":0.9323,"dat-5":1.003,"dat-6":0.9443,"dat-7":0.9377,"dat-8":0.9447,"dat-9":0.9494,"dat-10":1.006,"dat-11":0.9518,"dat-12":0.9463,"dat-13":0.9953,"dat-14":1.122,"dat-15":1.177,"dat-16":0.9951,"dat-17":0.9391,"dat-18":1.292,"dat-19":0.9447,"dat-20":0.925,"dat-21":0.9354,"dat-22":0.9416,"dat-23":0.9512,"dat-24":0.9659,"dat-25":0.9386,"dat-26":1.151,"dat-27":1.367,"dat-28":0.9489,"dat-29":1.278,"dat-30":1.006,"dat-31":0.9337,"dat-32":0.9552,"dat-33":0.9767,"ersiees-0":0.9997,"ersiees-1":1.063,"ersiees-2":1.219,"ersiees-3":0.957,"ersiees-4":1.081,"ersiees-5":1.011,"ersiees-6":1.04,"ersiees-7":0.9354,"ersiees-8":0.9734,"ersiees-9":1.138,"ersiees-10":0.9313,"ersiees-11":0.9406,"ersiees-12":0.9469,"ersiees-13":0.9447,"ersiees-14":0.9434,"ersiees-15":0.9487,"ersiees-16":0.9485,"ersiees-17":1.123,"ersiees-18":0.9598,"ersiees-19":1.01,"ersiees-20":1.063,"ersiees-21":0.9204,"ersiees-22":0.9906,"ersiees-23":1.159,"ersiees-24":0.9818,"ersiees-25":0.9348,"ersiees-26":1.059,"ersiees-27":0.9325,"ersiees-28":1.005,"ersiees-29":0.9432,"ersiees-30":0.9534};
  function setWeights(w) { UW = w || {}; }
  function wshuffle(list, rng) {
    return list.map(function (it) { var w = UW[it.id] || 1; return [Math.max(1e-12, -Math.log(1 - rng())) / w, it]; })
      .sort(function (x, y) { return x[0] - y[0]; }).map(function (x) { return x[1]; });
  }
  var CMAP = { list: null, map: null }, STATS = { rounds: 0, attempts: 0, fallback: 0 };
  /* n preguntas ÚNICAS del mismo pozo que el Desafío 60 s, sin dos que choquen. */
  function buildUntimedQueue(items, n, rng) {
    rng = rng || Math.random; n = n == null ? UNTIMED_N : n;
    var goal = Math.min(n, items.length);
    if (!goal) return [];
    if (CMAP.list !== items) { CMAP.list = items; CMAP.map = clashMap(items); }
    var M = CMAP.map;
    function free(it, chosen) { for (var i = 0; i < chosen.length; i++) if (M[it.id][chosen[i].id]) return false; return true; }
    for (var attempt = 0; attempt < 400; attempt++) {
      var out = [], cand = wshuffle(items, rng); STATS.attempts++;
      for (var i = 0; i < cand.length && out.length < goal; i++) if (free(cand[i], out)) out.push(cand[i]);
      if (out.length === goal) { STATS.rounds++; return shuffle(out, rng); }
    }
    STATS.fallback++;
    var res = [], rest = [];
    shuffle(items, rng).forEach(function (it) { if (res.length < goal && free(it, res)) res.push(it); else rest.push(it); });
    while (res.length < goal && rest.length) res.push(rest.shift());
    return res;
  }
  g.PRON_ENGINE = { CK: CK, BK: BK, TOPICS: TOPICS, qualifies: qualifies, getChecks: getChecks, applyChallenge: applyChallenge, pool: pool, isRight: isRight, rightOf: rightOf,
    makePicker: makePicker, shuffle: shuffle, optionsFor: optionsFor, BK_UNTIMED: BK_UNTIMED, UNTIMED_N: UNTIMED_N, clampUntimedBest: clampUntimedBest,
    getUntimedBest: getUntimedBest, applyUntimed: applyUntimed, buildUntimedQueue: buildUntimedQueue, clash: clash, reveals: reveals, clashMap: clashMap, setWeights: setWeights, UW: function () { return UW; }, STATS: STATS };
})(typeof window !== 'undefined' ? window : globalThis);

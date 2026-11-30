/* Ich, du, wir – Pronomen — interfaz. v1.0.1 (v1.0.1: wer/wen oder was?, letra de la tabla en móvil) (Estudiar · Practicar · Desafío 60 s · Desafío sin tiempo; mismas reglas que las demás apps de alemán) */
(function () {
  'use strict';
  var D = window.PRON_DATA, B = window.PRON_BANK, E = window.PRON_ENGINE, SP = window.RelatoSpeech;
  var $ = function (id) { return document.getElementById(id); };
  /* La etiqueta solo dice el tema: nunca la respuesta */
  var TYPE = { nomakk: '🔴🟢 ich oder mich?', dat: '🟢🔵 mich oder mir?', ersiees: '🐶 er · sie · es' };
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function show(id) { ['home', 'study', 'play', 'sum'].forEach(function (x) { $(x).classList.toggle('hid', x !== id); }); window.scrollTo(0, 0); }
  function store() { try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return localStorage; } catch (e) { var m = {}; return { getItem: function (k) { return k in m ? m[k] : null; }, setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; } }; } }
  var ST = store();
  function toast(t) { var d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2600); }
  var NOVOICE = '🔇 Este navegador no tiene voz en alemán.';
  function speak(text, rate) {
    try {
      if (!SP) { toast(NOVOICE); return; }
      SP.speak(String(text), { rate: rate || 0.85, onNoVoice: function () { toast(NOVOICE); },
        onError: function (e) { var c = e && (e.error || e.message); if (c === 'interrupted' || c === 'canceled') return; toast('🔇 No se pudo reproducir el audio.'); } });
    } catch (e) { toast('🔇 No se pudo reproducir el audio.'); }
  }
  function stopSpeak() { try { SP && SP.cancel(); } catch (e) {} }
  function revealAbove(el, bar) {
    try {
      if (!el || el.classList.contains('hid')) return;
      var h = bar && bar.classList.contains('stick') ? bar.offsetHeight : 0;
      var r = el.getBoundingClientRect(), limit = window.innerHeight - h - 12;
      if (r.bottom > limit) { var dy = r.bottom - limit, top = $('msg').getBoundingClientRect().top; if (el.id === 'exp' && top - dy < 8) dy = Math.max(0, top - 8); window.scrollBy(0, dy); }
    } catch (e) {}
  }
  function drawCk() { var c = E.getChecks(ST); document.querySelectorAll('.chk').forEach(function (e) { e.classList.toggle('no', c.indexOf(e.dataset.t) < 0); }); }
  function home() { stopTimer(); stopSpeak(); chal = false; untimed = false; drawCk(); $('best').textContent = ST.getItem(E.BK) || 0; drawBestU();
    $('stBody').innerHTML = ''; document.querySelectorAll('.nm').forEach(function (e) { e.textContent = window.NM(); }); show('home'); }
  document.querySelectorAll('[data-home]').forEach(function (b) { b.onclick = home; });

  /* ---------------- ESTUDIAR ---------------- */
  var STABS = [['tabla', '📋 Tabelle'], ['pista', '🧭 wer? wen? wem?'], ['saetze', '💬 Sätze'], ['ersiees', '🐶 er · sie · es']];
  var TITLES = { tabla: '📋 Die Tabelle', pista: '🧭 wer oder was? · wen oder was? · wem?', saetze: '💬 Wichtige Sätze', ersiees: '🐶 er · sie · es' };
  var stTab = 'tabla', stHelp = false;
  function hl(sent, word, col) {
    var re = new RegExp('(^|[^\\p{L}])(' + '[' + word[0].toLowerCase() + word[0].toUpperCase() + ']' + word.slice(1) + ')(?![\\p{L}])', 'u');
    return esc(sent).replace(re, '$1<b style="color:' + col + '">$2</b>');
  }
  function drawStudy() {
    $('stTabs').innerHTML = STABS.map(function (t) { return '<button class="btn ' + (t[0] === stTab ? 'g' : 'gray') + '" data-tab="' + t[0] + '">' + t[1] + '</button>'; }).join('');
    $('stTabs').querySelectorAll('button').forEach(function (b) { b.onclick = function () { stTab = b.dataset.tab; stopSpeak(); drawStudy(); }; });
    $('stTitle').textContent = TITLES[stTab];
    var C = D.CASE, html = '', K = ['N', 'A', 'D'];
    if (stTab === 'tabla') {
      html = '<div class="ptab"><div class="ph0"></div>' + K.map(function (k) { return '<div class="phd" style="background:' + C[k].col + '">' + C[k].dot + ' ' + C[k].de + '<small>' + C[k].q + (stHelp ? ' · ' + esc(C[k].es) : '') + '</small></div>'; }).join('');
      D.ROWS.forEach(function (r, ri) {
        html += '<div class="pp"><b lang="de">' + esc(r.label) + '</b>' + (stHelp ? '<small>' + esc(r.es) + '</small>' : '') + '</div>';
        K.forEach(function (k, ci) {
          var x = r.ex[ci];
          html += '<div class="pc" style="background:' + C[k].bg + '"><span class="pf" style="color:' + C[k].col + '" lang="de">' + esc(r.forms[ci]) + '</span>' +
            (x.ctx ? '<span class="ctx" lang="de">= ' + esc(x.ctx) + '</span>' : '') +
            '<span class="px" lang="de">' + hl(x.de, r.forms[ci], C[k].col) + '</span>' +
            (stHelp ? '<span class="es" lang="es">' + esc(x.es) + '</span>' : '') + '<button class="say sm" data-say="' + esc(x.de) + '" aria-label="Escuchar">🔊</button></div>';
        });
      });
      html += '</div><p class="hint">' + (stHelp ? 'Los colores son <b>colores de caso</b> (no los colores de der/die/das).' : '🎨 rot = Nominativ · grün = Akkusativ · blau = Dativ') + '</p>';
    } else if (stTab === 'pista') {
      html = D.PISTA.map(function (p) {
        return '<div class="tipc" style="border-left:8px solid ' + C[p.c].col + '"><h3 lang="de" style="color:' + C[p.c].col + '">' + C[p.c].dot + ' ' + C[p.c].de + ' · ' + p.de + '</h3><div class="de" lang="de">' + p.words + '</div>' +
          (stHelp ? '<p class="es">' + esc(p.es) + '</p>' : '') + '<button class="say" data-say="' + esc(p.say) + '" aria-label="Escuchar">🔊 Escuchar</button></div>';
      }).join('') + (stHelp ? '<div class="write">💡 En español «te» sirve para las dos cosas; en alemán <b>el verbo decide</b>: <span lang="de">Ich sehe <b>dich</b> · Ich helfe <b>dir</b></span>.</div>' : '<div class="write" lang="de">💡 Ich sehe <b>dich</b>. · Ich helfe <b>dir</b>.</div>');
    } else if (stTab === 'saetze') {
      html = D.SAETZE.map(function (s, i) {
        return '<div class="storyl"><span class="n" style="color:' + C[s.c].col + '">' + C[s.c].dot + '</span><span class="tx" lang="de">' + esc(s.de) +
          (stHelp ? '<span class="es" lang="es">' + esc(s.es) + '</span>' : '') + '</span><button class="say" data-say="' + esc(s.de) + '" aria-label="Escuchar">🔊</button></div>';
      }).join('');
    } else {
      html = D.NOUNS.map(function (n) {
        return '<div class="tipc"><h3 lang="de">' + esc(n.ex) + ' → ' + n.forms.map(function (f, i) { return '<b style="color:' + C[K[i]].col + '">' + esc(f) + '</b>'; }).join(' · ') + '</h3>' +
          '<div class="de" lang="de">' + n.say.map(function (s, i) { return hl(s, n.forms[i], C[K[i]].col); }).join(' ') + '</div>' +
          (stHelp ? '<p class="es">' + esc(n.es) + '</p>' : '') + '<button class="say" data-say="' + esc(n.say.join(' ')) + '" aria-label="Escuchar">🔊 Escuchar</button></div>';
      }).join('') + (stHelp ? '<div class="write">💡 En alemán se usa el género de la palabra alemana: <span lang="de"><b>der</b> Ball</span> → <span lang="de">ihn</span> (aunque en español sea «la pelota»).</div>' : '');
    }
    $('stBody').innerHTML = html;
    $('stBody').querySelectorAll('[data-say]').forEach(function (b) { b.onclick = function () { speak(b.dataset.say); }; });
    $('stHelp').textContent = stHelp ? '🙈 Ocultar ayuda' : '🆘 Ayuda';
  }
  $('stHelp').onclick = function () { stHelp = !stHelp; drawStudy(); };
  $('stSayAll').onclick = function () {
    var t = stTab === 'tabla' ? D.ROWS.map(function (r) { return r.ex.map(function (x) { return x.de; }).join(' '); }) :
      stTab === 'pista' ? D.PISTA.map(function (p) { return p.say; }) : stTab === 'saetze' ? D.SAETZE.map(function (s) { return s.de; }) : D.NOUNS.map(function (n) { return n.say.join(' '); });
    speak(t.join(' '));
  };
  $('bStudy').onclick = function () { drawStudy(); show('study'); };

  /* ---------------- PRACTICAR / DESAFÍO ---------------- */
  var cur = null, score = 0, streak = 0, done = 0, missed = [], answered = false, chal = false, timer = null, left = 0, chalT = [], repeatQ = [], picker = null;
  var untimed = false, uQueue = [], uGoal = 0, uIdx = 0, errors = 0, lastFb = null, finished = true;
  function drawBestU() { var b = E.getUntimedBest(ST); $('bestU').innerHTML = b ? '🧩 Mejor sin tiempo: <b>' + b + '</b> de ' + E.UNTIMED_N : '🧩 Aún no tienes mejor marca en el Desafío sin tiempo.'; }
  function progress() { $('cnt').textContent = untimed ? '📋 Pregunta ' + Math.max(1, Math.min(uIdx, uGoal)) + ' / ' + uGoal : 'Preguntas: ' + done; }
  function sel() { var s = [].slice.call(document.querySelectorAll('#topics input:checked')).map(function (i) { return i.value; }); return s.length ? s : E.TOPICS.slice(); }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function begin(topics, isChal, isUntimed, forcedPool) {
    score = 0; streak = 0; done = 0; errors = 0; missed = []; finished = false; lastFb = null;
    untimed = !!isUntimed; chal = !!isChal && !untimed;
    if (untimed) { uQueue = E.buildUntimedQueue(forcedPool || E.pool(B.items, E.TOPICS, true), E.UNTIMED_N); uGoal = uQueue.length; uIdx = 0; picker = null; }
    else { uQueue = []; uGoal = 0; uIdx = 0; picker = E.makePicker(E.pool(B.items, topics, chal)); }
    $('sc').textContent = 0; $('st').textContent = 0; $('er').textContent = 0; show('play'); stopTimer();
    $('erBox').classList.toggle('hid', !untimed); $('scLab').textContent = untimed ? 'Aciertos: ' : '';
    $('modeU').classList.toggle('hid', !untimed);
    $('bHelp').classList.toggle('hid', chal || untimed);
    if (chal) {
      left = 60; $('tm').classList.remove('hid'); $('tm').textContent = '⏱️ 60';
      timer = setInterval(function () { left--; $('tm').textContent = '⏱️ ' + left; if (left <= 0) finish(); }, 1000);
    } else $('tm').classList.add('hid');
    next();
  }
  /* Hueco vacío (sin letras ni colores de la respuesta) + la persona entre paréntesis */
  function drawSen(filled) {
    var parts = String(cur.de).split('___');
    $('sen').innerHTML = esc(parts[0]) + (filled ? '<span class="gap ok">' + esc(cur.a) + '</span>' : '<span class="gap" aria-label="hueco">&nbsp;</span>') + esc(parts[1] || '') +
      ' <span class="cue">' + esc(cur.cue) + '</span>';
  }
  function next() {
    stopSpeak();
    if (untimed) { if (uIdx >= uGoal) { finish(); return; } cur = uQueue[uIdx++]; }
    else cur = repeatQ.length ? repeatQ.shift() : picker();
    answered = false;
    $('tg').textContent = TYPE[cur.type];
    $('qt').textContent = cur.q;
    drawSen(false); $('sen').classList.remove('hid'); progress();
    $('opts').innerHTML = ''; $('msg').textContent = ''; $('exp').classList.add('hid'); $('exp').innerHTML = ''; $('nx').classList.add('hid'); $('pAct').classList.remove('stick');
    $('pHelp').classList.add('hid'); $('pHelp').innerHTML = '';
    $('bHelp').textContent = '🆘 Ayuda'; $('bHelp').classList.toggle('hid', chal || untimed);
    var shown = E.optionsFor(cur);
    $('opts').className = shown.length === 2 ? 'two' : 'three';
    shown.forEach(function (o) {
      var b = document.createElement('button'); b.className = 'btn opt'; b.textContent = o; b.lang = 'de'; b.dataset.v = o;
      b.onclick = function () { answer(o, b); }; $('opts').appendChild(b);
    });
  }
  var GOOD = ['Sehr gut! 🎉', 'Super! ⭐', 'Richtig! 👏', 'Toll! 🚀', 'Prima! 💪', 'Klasse! 🇩🇪'];
  function answer(given, el) {
    if (answered) return; answered = true; done++;
    var ok = E.isRight(cur, given), right = E.rightOf(cur);
    [].forEach.call($('opts').children, function (x) { x.disabled = true; if (x.dataset.v === right) x.classList.add('ok'); else if (x !== el) x.classList.add('dim'); });
    drawSen(true);
    if (ok) { score++; streak++; $('msg').textContent = rnd(GOOD) + (streak >= 3 ? ' 🔥 ' + streak : ''); }
    else { if (el) el.classList.add('bad'); streak = 0; errors++; missed.push(cur); $('msg').textContent = 'Fast! 💡 ✔️ ' + right; }
    $('sc').textContent = score; $('st').textContent = streak; $('er').textContent = errors; progress();
    if (untimed && done >= uGoal) { lastFb = { ok: ok, q: cur, n: done }; finish(); return; }
    if (chal) { setTimeout(function () { if (chal && left > 0) next(); }, ok ? 600 : 1800); return; }
    $('exp').innerHTML = 'ℹ️ <span lang="de">' + cur.e + '</span> <button class="say" id="expSay" aria-label="Escuchar">🔊</button>';
    $('expSay').onclick = function () { speak(cur.say); };
    /* si la Ayuda estaba abierta, ahora muestra el español */
    if (!$('pHelp').classList.contains('hid')) $('pHelp').textContent = '🆘 ' + cur.ees;
    $('exp').classList.remove('hid'); $('nx').classList.remove('hid'); $('pAct').classList.add('stick');
    revealAbove($('exp'), $('pAct'));
  }
  var lock = 0;
  $('nx').onclick = function () { if (Date.now() - lock < 400) return; lock = Date.now(); next(); };
  /* Ayuda (solo en español y solo si se pide): antes de contestar, una pista sin la respuesta; después, la traducción y el porqué */
  $('bHelp').onclick = function () {
    var h = $('pHelp'), open = h.classList.contains('hid');
    if (open && cur) h.textContent = '🆘 ' + (answered ? cur.ees : cur.help); else h.innerHTML = '';
    h.classList.toggle('hid', !open);
    $('bHelp').textContent = open ? '🙈 Ocultar ayuda' : '🆘 Ayuda'; revealAbove(h, $('pAct'));
  };
  function rightText(q) { return '<span lang="de">' + esc(q.de.replace('___', q.a)) + '</span>'; }
  function finish() {
    if (finished) return; finished = true;
    stopTimer(); stopSpeak(); var wasChal = chal; chal = false; var wasU = untimed; untimed = false; var t = '¡Buen trabajo, ' + window.NM() + '! 🌟';
    $('again').classList.toggle('hid', !wasU); $('sumLast').classList.add('hid'); $('sumT').className = '';
    if (wasU) return finishUntimed();
    if (wasChal) {
      var res = E.applyChallenge(ST, chalT, score, done);
      if (res.record) t = '🏆 ¡Nuevo récord: ' + score + '!';
      if (res.granted) { drawCk(); t = '✅ ¡Marca verde! ' + score + ' sin errores. ¡Bravo, ' + window.NM() + '!'; }
    }
    $('sumT').textContent = t; $('sumP').textContent = 'Respondiste bien ' + score + ' de ' + done + ' preguntas.' + (wasChal && !E.qualifies(score, done) ? ' Para la marca verde: 13 o más y sin errores.' : '');
    $('sumL').innerHTML = missed.length ? '<h3>Para repasar:</h3><ul>' + missed.map(function (q) { return '<li>✔️ ' + rightText(q) + '</li>'; }).join('') + '</ul>' : (done ? '<p>¡No tuviste errores! 🎉</p>' : '');
    $('rep').classList.toggle('hid', !missed.length); show('sum');
  }
  function finishUntimed() {
    var completed = done >= uGoal && uGoal > 0, res = E.applyUntimed(ST, score, uGoal, completed);
    $('sumT').className = 'neutral';
    $('sumT').textContent = completed ? '🏁 ¡Terminaste, ' + window.NM() + '!' : '🏁 Saliste en la pregunta ' + Math.max(1, Math.min(uIdx, uGoal)) + ' de ' + uGoal + '.';
    var p = (completed ? '' : 'Contestaste ' + done + ' de ' + uGoal + ' preguntas. ') + 'Aciertos: ' + score + ' · Errores: ' + errors + '.';
    if (res.record) p += ' 🏆 ¡Nueva mejor marca sin tiempo!';
    else if (!completed) p += ' La mejor marca sin tiempo solo cuenta si contestas las ' + uGoal + '.';
    $('sumP').textContent = p + ' El Desafío sin tiempo no cambia el récord ni la marca verde.';
    var L = $('sumLast');
    if (completed && lastFb) {
      L.className = 'lastfb ' + (lastFb.ok ? 'ok' : 'bad');
      L.innerHTML = (lastFb.ok ? '✅ Pregunta ' + lastFb.n + ': Richtig!' : '❌ Pregunta ' + lastFb.n + ': ✔️ <span class="ans">' + rightText(lastFb.q) + '</span>') + '<br><span class="lx" lang="de">ℹ️ ' + lastFb.q.e + '</span>';
    } else L.className = 'lastfb hid';
    $('sumL').innerHTML = missed.length ? '<h3>Para repasar:</h3><ul>' + missed.map(function (q) { return '<li>✔️ ' + rightText(q) + '</li>'; }).join('') + '</ul>' : (done ? '<p>¡No tuviste errores! 🎉</p>' : '');
    $('rep').classList.toggle('hid', !missed.length); show('sum');
  }
  $('bFinish').onclick = finish;
  $('bPractice').onclick = function () { repeatQ = []; begin(sel(), false); };
  $('bChal').onclick = function () { repeatQ = []; chalT = E.TOPICS.slice(); begin(chalT, true); };
  $('bUntimed').onclick = function () { repeatQ = []; begin(E.TOPICS.slice(), false, true); };
  $('again').onclick = function () { repeatQ = []; begin(E.TOPICS.slice(), false, true); };
  $('rep').onclick = function () { repeatQ = missed.slice(); begin(E.TOPICS.slice(), false); };

  /* ---------------- INICIO ---------------- */
  drawCk(); $('best').textContent = ST.getItem(E.BK) || 0; drawBestU();
  var TEST = false;
  try { var tv = new URLSearchParams(location.search).getAll('test'); TEST = tv.length === 1 && tv[0] === '1'; } catch (e) { TEST = false; }
  if (TEST) window.__TEST__ = function () {
    return { cur: cur, score: score, done: done, errors: errors, chal: chal, untimed: untimed, finished: finished, left: left, uQueue: uQueue.slice(), uGoal: uGoal, uIdx: uIdx, missed: missed, finish: finish,
      CK: E.CK, BK: E.BK, BK_UNTIMED: E.BK_UNTIMED, getCk: function () { return E.getChecks(ST); },
      setScore: function (s, d) { score = s; done = d; $('sc').textContent = s; },
      items: B.items, force: function (id) { var it = B.items.filter(function (x) { return x.id === id; })[0]; if (it) { repeatQ = [it]; next(); } return !!it; } };
  };
})();

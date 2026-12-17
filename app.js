'use strict';
/* ===== Operación Polo Norte · La tarjeta de Nicolás ===== */

const CONFIG = {
  para: 'Nicolás',
  mensaje: 'Con cariño desde el Polo Norte 🎅',
  imagen: 'portada-navidad.png',
  archivo: 'TARJETA_NAVIDAD_NICOLAS.pdf'
};

const $ = (s, el = document) => el.querySelector(s);
const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
const stage = $('#stage');

/* ---------- utilidades ---------- */
let cleanups = [];
const onLeave = f => cleanups.push(f);
function show(node) {
  cleanups.forEach(f => { try { f(); } catch (e) {} });
  cleanups = [];
  stage.replaceChildren(node);
  window.scrollTo(0, 0);
}
function toast(msg) {
  const t = h(`<div class="toast">${msg}</div>`);
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('out'), 2800);
  setTimeout(() => t.remove(), 3300);
}
function burst(x = innerWidth / 2, y = innerHeight / 2, n = 36) {
  const cols = ['#e63946', '#ffd166', '#2ec27e', '#4cc9f0', '#fff', '#ff85c0'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i');
    c.className = 'confetti';
    const a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 220;
    c.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % cols.length]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + 90}px;--r:${Math.random() * 720 - 360}deg`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1500);
  }
}

/* ---------- sonido ---------- */
let muted = false, ac;
function tone(f = 440, d = .12, type = 'sine', vol = .07, when = 0) {
  if (muted) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + when;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(.0001, t0 + d);
    o.connect(g); g.connect(ac.destination);
    o.start(t0); o.stop(t0 + d + .02);
  } catch (e) {}
}
const sfx = {
  pop: () => tone(500 + Math.random() * 400, .1, 'triangle'),
  tick: () => tone(1200, .04, 'square', .03),
  zap: () => { tone(900, .1, 'sawtooth'); tone(300, .25, 'sawtooth', .06, .08); },
  bad: () => tone(170, .2, 'square', .05),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .25, 'triangle', .09, i * .12))
};
$('#mute').onclick = e => { muted = !muted; e.target.textContent = muted ? '🔇' : '🔊'; };

/* ---------- nieve ---------- */
(function () {
  const c = $('#snow'), x = c.getContext('2d'); let w, hh;
  const rs = () => { w = c.width = innerWidth; hh = c.height = innerHeight; };
  rs(); addEventListener('resize', rs);
  const fl = Array.from({ length: 110 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: 1 + Math.random() * 3, s: .4 + Math.random() * 1.2, d: Math.random() * 6 }));
  (function tick() {
    x.clearRect(0, 0, w, hh); x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath();
    for (const f of fl) {
      f.y += f.s; f.d += .01; f.x += Math.sin(f.d) * .5;
      if (f.y > hh) { f.y = -5; f.x = Math.random() * w; }
      x.moveTo(f.x + f.r, f.y); x.arc(f.x, f.y, f.r, 0, 7);
    }
    x.fill(); requestAnimationFrame(tick);
  })();
})();

/* =========================================================
   ESCENA 0 · INTRO
   ========================================================= */
function sceneIntro() {
  show(h(`<section class="scene intro">
    <div class="intro-card">
      <span class="penguin">🐧</span>
      <p class="tag">🔒 ARCHIVO ULTRA SECRETO</p>
      <h1>Operación<br><span>Polo Norte</span></h1>
      <p>En la computadora de Santa vive el documento más importante de toda la Navidad:
      <b>la tarjeta de ${CONFIG.para}</b>.<br><br>
      Pero el archivo cobró vida… y <b>se escapa cada vez que alguien intenta abrirlo</b>.
      Persíguelo por las carpetas, atrápalo y abre el regalo más grande del mundo.</p>
      <button class="btn" id="go">Entrar a la computadora de Santa 💻</button>
    </div></section>`));
  $('#go').onclick = () => { sfx.pop(); sceneDesktop(); };
}

/* =========================================================
   ESCENA 1 · LA COMPUTADORA DE SANTA
   ========================================================= */
const FS = {
  'Escritorio': { f: [
    ['lista_buenos.txt', '📝', 'Nicolás aparece en la lista de los BUENOS. (Con asterisco.)'],
    ['receta_galletas.docx', '📄', 'Ingrediente secreto: 3 kg de azúcar. Y amor.'],
    ['captura_polo_norte.png', '🖼️', 'Es una foto de nieve. Muy nevada.']
  ] },
  'Documentos': { f: [
    ['cartas_a_santa.pdf', '📄', '87% de las cartas piden una consola.'],
    ['presupuesto_renos.xlsx', '📊', 'Zanahorias: +9000% este año.']
  ], d: { 'Viejos': { f: [['tarea_2019.doc', '📄', 'Solo hay polvo de duende.']] } } },
  'Descargas': { f: [
    ['trineo_v2_FINAL_final.zip', '🗜️', 'Este es el "final" número 14.'],
    ['nieve.exe', '⚙️', 'No lo ejecutes. Es nieve.']
  ] },
  'Renos': { f: [['horario_vuelo.pdf', '📄', 'Despegue: 24/12, 23:59. Sin retrasos (esperamos).']], d: {
    'Rodolfo': { f: [['nariz_roja.png', '🔴', 'Brilla. Mucho. Demasiado.'], ['selfie_con_santa.jpg', '🤳', 'Santa salió con los ojos cerrados.']] },
    'Cometa': { f: [['playlist_vuelo.mp3', '🎵', 'Suena a campanitas. Otra vez.']] },
    'Trueno': { f: [['quejas_rodolfo.txt', '📝', '"Rodolfo se cree muy especial." — Trueno']] },
    'Cupido': { f: [['poemas.docx', '📄', 'Rosas son rojas… renos son marrones.']] }
  } },
  'Taller de Elfos': { f: [['plano_robot.dwg', '📐', 'Un robot que envuelve regalos. Se envolvió a sí mismo.']], d: {
    'Juguetes': { f: [['inventario.csv', '📊', '4.000.000 de peluches. Faltan 3.']], d: {
      'Peluches': { f: [['oso_parlante.wav', '🧸', '"Abrázame." Eso es todo lo que dice.']] },
      'Ultra Secreto': { f: [['plan_B.txt', '📝', 'Plan B: nadie debe saber el Plan A.']] }
    } },
    'Planos': { f: [['trineo_turbo.dwg', '📐', 'Alcanza Mach 3. Los renos pidieron cinturón.']] }
  } },
  'Galletas': { f: [['galleta_01.jpg', '🍪', 'Mordisco de Santa detectado.'], ['galleta_02.jpg', '🍪', 'Otro mordisco. Santa, por favor.']] },
  'Papelera': { f: [['calcetin_perdido.sock', '🧦', 'Perdido desde 2011.']] }
};
const HOPS = [
  { path: ['Escritorio'], next: '¡ZAS! Se escapó a la carpeta <b>RENOS</b>… ¡y se escondió con uno!', clue: '👀 Ahí está el archivo, en el <b>Escritorio</b>. ¡Ábrelo!' },
  { path: ['Renos', 'Rodolfo'], next: '¡ZAS! Ahora huele a aserrín: se fue al <b>TALLER DE ELFOS › Juguetes</b>, a la carpeta más secreta.', clue: '🦌 Se metió entre los <b>RENOS</b>. Busca al de la nariz roja.' },
  { path: ['Taller de Elfos', 'Juguetes', 'Ultra Secreto'], next: '¡ZAS! ¡Cayó a la <b>PAPELERA</b>! Corre antes de que la vacíen.', clue: '🔨 Está en el <b>Taller de Elfos › Juguetes</b>, en lo más secreto.' },
  { path: ['Papelera'], final: true, clue: '🗑️ ¡Cayó a la <b>PAPELERA</b>! Corre antes de que la vacíen.' }
];

function getNode(path) {
  let n = { d: FS, f: [] };
  for (const p of path) n = n.d[p];
  return n;
}
const samePath = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

function sceneDesktop() {
  let cwd = ['Escritorio'], hop = 0, busy = false;
  const node = h(`<section class="scene">
    <div class="clue" id="clue"></div>
    <div class="win" id="win">
      <div class="titlebar"><span>📁 Santa-OS 🎄</span><span class="wb"><i></i><i></i><i></i></span></div>
      <div class="toolbar"><button id="up">⬆ Atrás</button><button id="home">🏠 Inicio</button><span id="crumb"></span></div>
      <div class="cols"><nav class="side" id="side"></nav><div class="files" id="files"></div></div>
    </div></section>`);
  show(node);
  const files = $('#files'), win = $('#win');

  function render() {
    $('#clue').innerHTML = HOPS[hop].clue;
    $('#crumb').textContent = ['Santa-PC', ...cwd].join(' › ');
    $('#up').disabled = cwd.length === 0;
    $('#side').innerHTML = Object.keys(FS).map(k => `<button data-root="${k}" class="${cwd[0] === k ? 'cur' : ''}">📁 ${k}</button>`).join('');
    const n = getNode(cwd);
    let html = Object.keys(n.d || {}).map(k => `<button class="item" data-dir="${k}"><span class="ico">📁</span><span>${k}</span></button>`).join('');
    const items = (n.f || []).map((f, i) => `<button class="item" data-file="${i}"><span class="ico">${f[1]}</span><span>${f[0]}</span></button>`);
    if (samePath(cwd, HOPS[hop].path)) {
      const t = `<button class="item target" id="target"><span class="ico">📄</span><span>${CONFIG.archivo}</span></button>`;
      items.splice(Math.min(1, items.length), 0, t);
    }
    html += items.join('');
    files.innerHTML = html || '<div class="empty">Carpeta vacía 🕸️</div>';
  }

  function tryOpen(el) {
    if (busy) return;
    busy = true;
    const final = !!HOPS[hop].final;
    const m = h(`<div class="modal"><div class="mbox"><div class="mt">Abriendo ${CONFIG.archivo}…</div><div class="pbar"><i></i></div><div class="msg"></div></div></div>`);
    win.appendChild(m);
    requestAnimationFrame(() => requestAnimationFrame(() => { $('.pbar i', m).style.width = '70%'; }));
    sfx.tick();
    setTimeout(() => {
      m.classList.add('err');
      $('.mt', m).textContent = final ? '¡Se está moviendo!' : 'ERROR 404: archivo en fuga';
      $('.msg', m).textContent = final ? '🏃💨 ¡¡CORRE TRAS ÉL!!' : '⚠️ El archivo salió corriendo 🏃💨';
      el.classList.add('escape');
      sfx.zap();
    }, 950);
    setTimeout(() => {
      m.remove(); busy = false;
      if (final) { sceneChase(); return; }
      toast(HOPS[hop].next);
      hop++;
      render();
    }, 2150);
  }

  files.onclick = e => {
    const b = e.target.closest('.item'); if (!b || busy) return;
    if (b.dataset.dir) { cwd = [...cwd, b.dataset.dir]; sfx.tick(); render(); }
    else if (b.id === 'target') tryOpen(b);
    else { const f = getNode(cwd).f[+b.dataset.file]; sfx.pop(); toast(`<b>${f[0]}</b><br>${f[2]}<br><small>(No es el archivo que buscas)</small>`); }
  };
  $('#side').onclick = e => { const b = e.target.closest('[data-root]'); if (b && !busy) { cwd = [b.dataset.root]; sfx.tick(); render(); } };
  $('#up').onclick = () => { if (!busy && cwd.length) { cwd = cwd.slice(0, -1); sfx.tick(); render(); } };
  $('#home').onclick = () => { if (!busy) { cwd = []; sfx.tick(); render(); } };
  render();
  setTimeout(() => toast('🎄 Haz clic en las carpetas para entrar. Sigue la pista amarilla.'), 400);
}

/* =========================================================
   ESCENA 2 · PERSECUCIÓN
   ========================================================= */
function sceneChase() {
  const NEED = 3;
  const node = h(`<section class="scene">
    <div class="hud"><div class="count" id="ccount">Atrapado 0 / ${NEED}</div></div>
    <h2>¡ATRÁPALO!</h2>
    <p class="hint" id="chint">Huye de tu cursor (o de tu dedo). Acórralo contra una esquina y haz clic cuando se canse 😮‍💨</p>
    <div class="arena" id="arena"><div class="doc run" id="doc"><div class="lines"></div><div class="eyes"><i></i><i></i></div><div class="stampd">URGENTE</div><b class="leg l"></b><b class="leg r"></b><span class="sweat">💦</span></div></div>
    <div class="meter"><i id="cbar"></i></div></section>`);
  show(node);
  const arena = $('#arena'), doc = $('#doc'), hint = $('#chint');
  const dw = 84, dh = 108;
  let W = 0, Hh = 0;
  const meas = () => { const r = arena.getBoundingClientRect(); W = r.width - dw - 8; Hh = r.height - dh - 30; };
  meas(); addEventListener('resize', meas); onLeave(() => removeEventListener('resize', meas));
  let x = W / 2, y = Hh / 2, vx = 0, vy = 0, ptr = null, caught = 0, tired = false, tiredUntil = 0;
  let nextTire = performance.now() + 4500, wx = 0, wy = 0, wt = 0, last = performance.now(), raf, finished = false;
  const say = t => { hint.textContent = t; };

  const setPtr = e => { const r = arena.getBoundingClientRect(); ptr = { x: e.clientX - r.left - 4, y: e.clientY - r.top - 4, t: performance.now(), touch: e.pointerType === 'touch' }; };
  arena.addEventListener('pointermove', setPtr);
  arena.addEventListener('pointerdown', setPtr);
  arena.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') ptr = null; });

  function loop(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    const cx = x + dw / 2, cy = y + dh / 2, sp = 340 + caught * 90;
    let tx = 0, ty = 0;
    if (tired) {
      if (t > tiredUntil) { tired = false; doc.classList.remove('tired'); nextTire = t + 4200 - caught * 500; say('¡Se recuperó! Vuelve a acorralarlo…'); }
    } else if (t > nextTire) {
      tired = true; tiredUntil = t + 2400; doc.classList.add('tired'); say('😮‍💨 ¡Está agotado! ¡HAZ CLIC EN ÉL!'); sfx.pop();
    } else {
      if (ptr && ptr.touch && t - ptr.t > 1500) ptr = null;
      let fled = false;
      if (ptr) {
        const dx = cx - ptr.x, dy = cy - ptr.y, d = Math.hypot(dx, dy) || 1;
        if (d < 190) {
          let ax = dx / d, ay = dy / d;
          const wallX = (x <= 3 && ax < 0) || (x >= W - 3 && ax > 0);
          const wallY = (y <= 3 && ay < 0) || (y >= Hh - 3 && ay > 0);
          if (wallX && wallY) { ax = 0; ay = 0; }
          else if (wallX) { ay = ay >= 0 ? 1 : -1; ax = 0; }
          else if (wallY) { ax = ax >= 0 ? 1 : -1; ay = 0; }
          const f = Math.min(1, (190 - d) / 90 + .35);
          tx = ax * sp * f; ty = ay * sp * f; fled = true;
        }
      }
      if (!fled) {
        wt -= dt;
        if (wt <= 0) { wt = .4 + Math.random() * .8; wx = (Math.random() * 2 - 1) * 90; wy = (Math.random() * 2 - 1) * 90; }
        tx = wx; ty = wy;
      }
    }
    const k = Math.min(1, dt * 8);
    vx += (tx - vx) * k; vy += (ty - vy) * k;
    x = Math.max(0, Math.min(W, x + vx * dt));
    y = Math.max(0, Math.min(Hh, y + vy * dt));
    doc.style.transform = `translate(${x + 4}px,${y + 4}px)`;
    doc.classList.toggle('run', !tired && Math.hypot(vx, vy) > 40);
    if (!finished) raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  onLeave(() => { finished = true; cancelAnimationFrame(raf); });

  doc.addEventListener('pointerdown', e => {
    if (finished) return;
    if (!tired) { say('¡Muy lento! 🐌 Espera a que se canse…'); sfx.bad(); return; }
    caught++; sfx.win(); burst(e.clientX, e.clientY, 18);
    $('#ccount').textContent = `Atrapado ${caught} / ${NEED}`;
    $('#cbar').style.width = (caught / NEED * 100) + '%';
    tired = false; doc.classList.remove('tired');
    if (caught >= NEED) {
      finished = true; cancelAnimationFrame(raf);
      doc.classList.add('caught'); say('¡¡LO ATRAPASTE!! 🎉');
      setTimeout(sceneCaught, 1100);
    } else {
      vx = (Math.random() < .5 ? -1 : 1) * 700; vy = -500; nextTire = performance.now() + 3600;
      say('¡Se soltó! Ahora corre más rápido…');
    }
  });
}

/* ---------- el archivo queda atrapado en un regalo ---------- */
function sceneCaught() {
  show(h(`<section class="scene">
    <div class="big">📦</div>
    <h2>¡Atrapado!</h2>
    <p class="hint">Para que no vuelva a escapar, los elfos lo encerraron dentro de un regalo <b>GIGANTE</b>…
    y dentro de ese regalo hay otro regalo, y dentro de ese, otro… y otro.<br>Vas a tener que rascar, sacudir, derretir y girar.</p>
    <button class="btn" id="open">¡A abrir regalos! 🎁</button></section>`));
  $('#open').onclick = () => { sfx.pop(); sceneGifts(0); };
}

/* =========================================================
   ESCENA 3 · REGALOS DENTRO DE REGALOS
   ========================================================= */
function giftSVG(c1, c2) {
  const st = 'stroke="#1b1b2f" stroke-width="5" stroke-linejoin="round"';
  return `<svg viewBox="0 0 200 200" aria-hidden="true">
    <rect x="25" y="88" width="150" height="100" rx="6" fill="${c1}" ${st}/>
    <rect x="88" y="88" width="24" height="100" fill="${c2}" ${st}/>
    <g class="lid">
      <rect x="15" y="62" width="170" height="36" rx="6" fill="${c1}" ${st}/>
      <rect x="88" y="62" width="24" height="36" fill="${c2}" ${st}/>
      <g class="bow">
        <ellipse cx="76" cy="42" rx="30" ry="17" transform="rotate(-22 76 42)" fill="${c2}" ${st}/>
        <ellipse cx="124" cy="42" rx="30" ry="17" transform="rotate(22 124 42)" fill="${c2}" ${st}/>
        <circle cx="100" cy="54" r="11" fill="${c2}" ${st}/>
      </g>
    </g></svg>`;
}

const LEVELS = [
  { type: 'tap', n: 12, title: '¡Regalo GIGANTE!', hint: 'Toca el moño muy rápido para desatarlo.', c: ['#e63946', '#ffd166'] },
  { type: 'scratch', title: 'Papel mágico plateado', hint: 'Rasca con el dedo o el mouse hasta descubrir qué hay debajo.', c: ['#2ec27e', '#fff'] },
  { type: 'shake', title: '¡Suena algo adentro!', hint: 'Sacúdelo: arrastra el regalo de lado a lado (o agita el celular).', c: ['#4cc9f0', '#ff85c0'] },
  { type: 'hold', title: 'Candado de hielo', hint: 'Mantén presionado el secador para derretirlo. Si sueltas, se vuelve a congelar.', c: ['#9b5de5', '#ffd166'] },
  { type: 'tape', title: 'Cinta ultra pegajosa', hint: 'Arrastra las tijeras de izquierda a derecha para cortar la cinta.', c: ['#ff9f1c', '#2b6cb0'] },
  { type: 'crank', title: 'Caja sorpresa', hint: 'Gira la manivela con el dedo, dos vueltas completas.', c: ['#ff85c0', '#2ec27e'] },
  { type: 'tap', n: 3, title: '¡El último!', hint: 'Es pequeñito… ¡tócalo 3 veces!', c: ['#ffd166', '#e63946'] }
];

function sceneGifts(i) {
  const L = LEVELS[i];
  const dots = LEVELS.map((_, k) => `<i class="${k < i ? 'on' : k === i ? 'cur' : ''}"></i>`).join('');
  const node = h(`<section class="scene gifts">
    <div class="hud"><div class="count">🎁 Regalo ${i + 1} de ${LEVELS.length}</div><div class="dots">${dots}</div></div>
    <h2>${L.title}</h2><p class="hint">${L.hint}</p>
    <div class="play" id="play" style="--s:${(1 - i * .09).toFixed(2)}"></div>
    <div class="meter"><i id="meter"></i></div></section>`);
  show(node);
  const meter = $('#meter');
  let over = false;
  const done = () => {
    if (over) return; over = true;
    meter.style.width = '100%'; sfx.win(); burst(); node.classList.add('opened');
    setTimeout(() => i + 1 < LEVELS.length ? sceneGifts(i + 1) : sceneCard(), 1200);
  };
  GAMES[L.type]({ play: $('#play'), L, i, done, setP: p => { if (!over) meter.style.width = Math.max(0, Math.min(1, p)) * 100 + '%'; } });
}

const GAMES = {
  /* toca N veces */
  tap({ play, L, setP, done }) {
    let c = 0;
    play.innerHTML = `<button class="giftbtn" aria-label="regalo">${giftSVG(...L.c)}</button>`;
    const b = $('.giftbtn', play);
    b.onclick = () => {
      c++; sfx.pop(); setP(c / L.n);
      b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit');
      if (c >= L.n) { b.onclick = null; done(); }
    };
  },

  /* rascar */
  scratch({ play, setP, done }) {
    play.innerHTML = `<div class="paper"><div class="under"><div class="mini">🎁</div><b>¡Hay otro regalo aquí abajo!</b></div><canvas width="360" height="240"></canvas></div>`;
    const cv = $('canvas', play), ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 360, 240);
    g.addColorStop(0, '#cfd8e3'); g.addColorStop(.5, '#f4f7fb'); g.addColorStop(1, '#aab6c6');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 360, 240);
    ctx.fillStyle = '#8c9aad'; ctx.font = '800 26px Nunito, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('✨ RASCA AQUÍ ✨', 180, 128);
    for (let k = 0; k < 40; k++) { ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(Math.random() * 360, Math.random() * 240, 3, 3); }
    ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    let drawing = false, lp = null, moves = 0, fin = false;
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height }; };
    function check() {
      const d = ctx.getImageData(0, 0, 360, 240).data; let clear = 0, tot = 0;
      for (let k = 3; k < d.length; k += 4 * 37) { tot++; if (d[k] < 40) clear++; }
      const p = clear / tot; setP(p / .6);
      if (p >= .6 && !fin) { fin = true; cv.style.transition = 'opacity .5s'; cv.style.opacity = 0; done(); }
    }
    cv.onpointerdown = e => { drawing = true; cv.setPointerCapture(e.pointerId); lp = pos(e); ctx.beginPath(); ctx.moveTo(lp.x, lp.y); ctx.lineTo(lp.x + .1, lp.y); ctx.stroke(); };
    cv.onpointermove = e => {
      if (!drawing || fin) return;
      const p = pos(e); ctx.beginPath(); ctx.moveTo(lp.x, lp.y); ctx.lineTo(p.x, p.y); ctx.stroke(); lp = p;
      if (++moves % 3 === 0) sfx.tick();
      if (moves % 8 === 0) check();
    };
    cv.onpointerup = cv.onpointercancel = () => { drawing = false; if (!fin) check(); };
  },

  /* sacudir */
  shake({ play, L, setP, done }) {
    play.innerHTML = `<div class="giftbtn shakebox">${giftSVG(...L.c)}</div>`;
    const b = $('.shakebox', play), N = 14;
    let count = 0, dragging = false, sx = 0, lx = 0, dir = 0, acc = 0, fin = false;
    function bump() { count++; sfx.pop(); setP(count / N); if (count >= N && !fin) { fin = true; done(); } }
    b.onpointerdown = e => { dragging = true; b.setPointerCapture(e.pointerId); sx = lx = e.clientX; b.style.transition = 'none'; };
    b.onpointermove = e => {
      if (!dragging || fin) return;
      const dx = e.clientX - lx; lx = e.clientX;
      const off = Math.max(-70, Math.min(70, e.clientX - sx));
      b.style.transform = `translateX(${off}px) rotate(${off / 4}deg)`;
      if (Math.abs(dx) < 2) return;
      const d = Math.sign(dx);
      if (d !== dir) { if (acc > 28) bump(); dir = d; acc = 0; }
      acc += Math.abs(dx);
    };
    b.onpointerup = b.onpointercancel = () => { dragging = false; b.style.transition = 'transform .3s'; b.style.transform = ''; };
    let lastM = 0;
    const dm = e => {
      const a = e.accelerationIncludingGravity; if (!a || fin) return;
      const m = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0), now = Date.now();
      if (m > 32 && now - lastM > 260) { lastM = now; b.classList.add('rattle'); setTimeout(() => b.classList.remove('rattle'), 200); bump(); }
    };
    addEventListener('devicemotion', dm); onLeave(() => removeEventListener('devicemotion', dm));
  },

  /* derretir hielo (mantener) */
  hold({ play, L, setP, done }) {
    play.innerHTML = `<div class="giftbtn iced">${giftSVG(...L.c)}<div class="ice"><span>🔒</span></div></div><button class="btn hot" id="dryer">🔥 Mantén presionado</button>`;
    const ice = $('.ice', play), btn = $('#dryer', play);
    let p = 0, holding = false, last = performance.now(), fin = false, raf;
    const on = e => { e.preventDefault(); holding = true; btn.classList.add('on'); };
    const off = () => { holding = false; btn.classList.remove('on'); };
    btn.onpointerdown = on; btn.onpointerup = btn.onpointerleave = btn.onpointercancel = off;
    btn.oncontextmenu = e => e.preventDefault();
    btn.style.touchAction = 'none';
    let tk = 0;
    (function loop(t) {
      const dt = Math.min(.05, (t - last) / 1000); last = t;
      p = Math.max(0, Math.min(1, p + (holding ? dt / 3 : -dt / 7)));
      ice.style.opacity = 1 - p * .95; ice.style.transform = `scale(${1 - p * .12})`;
      setP(p);
      if (holding && (tk += dt) > .18) { tk = 0; sfx.tick(); }
      if (p >= 1 && !fin) { fin = true; ice.classList.add('melt'); btn.disabled = true; done(); return; }
      raf = requestAnimationFrame(loop);
    })(last);
    onLeave(() => cancelAnimationFrame(raf));
  },

  /* cortar cinta (arrastrar) */
  tape({ play, L, setP, done }) {
    play.innerHTML = `<div class="giftbtn taped">${giftSVG(...L.c)}<div class="tape" id="tape"></div></div>
      <div class="track" id="track"><span class="tl">Arrastra →</span><div class="handle" id="handle">✂️</div></div>`;
    const track = $('#track', play), handle = $('#handle', play), tape = $('#tape', play);
    let drag = false, fin = false, ticks = 0;
    const move = e => {
      if (!drag || fin) return;
      const r = track.getBoundingClientRect(), hw = handle.offsetWidth;
      const p = Math.max(0, Math.min(1, (e.clientX - r.left - hw / 2) / (r.width - hw)));
      handle.style.left = p * (r.width - hw) + 'px';
      tape.style.clipPath = `inset(0 0 0 ${p * 100}%)`;
      setP(p);
      const t = Math.floor(p * 14); if (t !== ticks) { ticks = t; sfx.tick(); }
      if (p >= .98) { fin = true; drag = false; tape.style.clipPath = 'inset(0 0 0 100%)'; done(); }
    };
    handle.onpointerdown = e => { drag = true; handle.setPointerCapture(e.pointerId); };
    handle.onpointermove = move;
    handle.onpointerup = handle.onpointercancel = () => { drag = false; };
  },

  /* manivela (girar) */
  crank({ play, L, setP, done }) {
    play.innerHTML = `<div class="giftbtn jack">${giftSVG(...L.c)}</div><div class="dial" id="dial"><div class="arm" id="arm"><i></i></div>↻</div>`;
    const dial = $('#dial', play), arm = $('#arm', play), jack = $('.jack', play);
    let drag = false, lastA = 0, rot = 0, total = 0, fin = false, cx = 0, cy = 0, tk = 0;
    const ang = e => Math.atan2(e.clientY - cy, e.clientX - cx);
    dial.onpointerdown = e => {
      const r = dial.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2;
      drag = true; dial.setPointerCapture(e.pointerId); lastA = ang(e);
    };
    dial.onpointermove = e => {
      if (!drag || fin) return;
      const a = ang(e); let d = a - lastA; lastA = a;
      if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2;
      rot += d; total += Math.abs(d);
      arm.style.transform = `rotate(${rot}rad)`;
      const p = total / (4 * Math.PI); setP(p);
      jack.style.transform = `rotate(${Math.sin(total * 3) * Math.min(8, p * 10)}deg) scale(${1 + p * .08})`;
      if (Math.floor(total / .6) !== tk) { tk = Math.floor(total / .6); sfx.tick(); }
      if (p >= 1) { fin = true; drag = false; jack.style.transform = ''; done(); }
    };
    dial.onpointerup = dial.onpointercancel = () => { drag = false; };
  }
};

/* =========================================================
   ESCENA 4 · LA TARJETA
   ========================================================= */
function sceneCard() {
  show(h(`<section class="scene card">
    <div class="stamp">DESCLASIFICADO</div>
    <h2>¡Misión cumplida, ${CONFIG.para}!</h2>
    <p class="hint" style="min-height:0">${CONFIG.mensaje}</p>
    <div class="cardwrap"><img src="${CONFIG.imagen}" alt="Felices fiestas (o lo que sea esto)"></div>
    <div class="btns">
      <a class="btn alt" href="${CONFIG.imagen}" download="tarjeta-navidad-${CONFIG.para.toLowerCase()}.png">⬇ Guardar tarjeta</a>
      <button class="btn" id="again">🔁 Jugar otra vez</button>
    </div></section>`));
  sfx.win();
  [0, 350, 800, 1400, 2200].forEach(t => setTimeout(() => burst(innerWidth * (.2 + Math.random() * .6), innerHeight * (.2 + Math.random() * .3), 40), t));
  $('#again').onclick = () => sceneIntro();
}

/* ---------- arranque (el hash sirve para saltar a una escena al probar) ---------- */
(function boot() {
  const r = location.hash.slice(1);
  if (r === 'desktop') return sceneDesktop();
  if (r === 'chase') return sceneChase();
  if (r === 'caught') return sceneCaught();
  if (r.startsWith('gifts')) return sceneGifts(Math.min(LEVELS.length - 1, +r.slice(5) || 0));
  if (r === 'card') return sceneCard();
  sceneIntro();
})();

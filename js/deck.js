/* Sobre mim: pacote fechado com as cartas dentro → rasga → as cartas saem do pacote → pilha → grimório
   Movimento: o arrasto segue o dedo direto no transform; ao soltar, a carta segue
   com a velocidade real do gesto (física em requestAnimationFrame) ou volta com mola.
   As mudanças de estado (dar as cartas, grimório, fechar o pacote) são transições
   CSS com curva de mola, que podem ser interrompidas no meio. */
window.Deck = (function () {
  // Pilha bagunçada: [x px, y px, giro graus]
  const JIT = [[0, 0, 0], [-14, 10, -7], [16, -6, 6], [-8, 14, -4], [12, -12, 9], [-18, 4, -10]];
  // Grimório: [x em larguras de carta, y em alturas de carta, giro, escala]
  const FAN = [[-0.84, -0.3, -14, 0.44], [-0.98, 0, -4, 0.44], [-0.84, 0.3, 10, 0.44], [0.84, -0.3, 14, 0.44], [0.98, 0, 4, 0.44], [0.84, 0.3, -10, 0.44]];
  const FAN_M = [[-0.4, -0.43, -6, 0.34], [0, -0.45, 0, 0.34], [0.4, -0.43, 6, 0.34], [-0.4, 0.43, 6, 0.34], [0, 0.45, 0, 0.34], [0.4, 0.43, -6, 0.34]];
  // Verso das cartas: Diana, a deusa da lua. Lua crescente com halos e estrelinhas na metade de cima.
  const MOON = `<svg class="back-moon" viewBox="0 0 200 200" fill="none">
    <circle cx="100" cy="100" r="92" stroke="currentColor" stroke-opacity=".22" stroke-dasharray="2 5"/>
    <circle cx="100" cy="100" r="74" stroke="currentColor" stroke-opacity=".35"/>
    <path d="M122 46a56 56 0 1 0 0 108a46 46 0 1 1 0-108z" fill="currentColor"/>
    <circle cx="100" cy="100" r="56" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="1 3"/>
    <g fill="currentColor">
      <path d="M156 52l2.4 6.6 6.6 2.4-6.6 2.4-2.4 6.6-2.4-6.6-6.6-2.4 6.6-2.4z"/>
      <path d="M40 150l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z"/>
      <circle cx="150" cy="140" r="1.8"/><circle cx="48" cy="58" r="1.4"/><circle cx="170" cy="104" r="1.2"/><circle cx="28" cy="104" r="1.2"/>
    </g>
  </svg>`;
  const EASE_OUT = 'cubic-bezier(.22,1,.36,1)';
  const IDLE_HINT = 7000; // a dica de gesto só se repete se a pessoa ficar parada

  /* ---------- Sons: rasgo, "plim" das cartas saindo e a carta jogada ----------
     Gerados com Web Audio (ruído filtrado e senos curtos). Só tocam depois de um
     gesto da pessoa, e o botão de som desliga tudo (fica lembrado no navegador). */
  const Sound = (() => {
    let ctx = null, out = null, buf = null, on = true;
    try { on = localStorage.getItem('deck-sound') !== 'off'; } catch (_) {}
    function ac() {
      if (!on) return null;
      if (!ctx) {
        const A = window.AudioContext || window.webkitAudioContext;
        if (!A) return null;
        ctx = new A(); out = ctx.createGain(); out.gain.value = 0.8; out.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    function noise(c) {
      if (!buf) { buf = c.createBuffer(1, c.sampleRate, c.sampleRate); const ch = buf.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1; }
      const s = c.createBufferSource(); s.buffer = buf; return s;
    }
    // papel rasgando: ruído granulado, com a amplitude pulando como fibras rompendo
    function tear() {
      const c = ac(); if (!c) return;
      const t0 = c.currentTime + 0.01, dur = 0.5;
      const s = noise(c), bp = c.createBiquadFilter(), hp = c.createBiquadFilter(), g = c.createGain();
      bp.type = 'bandpass'; bp.Q.value = 0.8; bp.frequency.setValueAtTime(1600, t0); bp.frequency.linearRampToValueAtTime(3400, t0 + dur);
      hp.type = 'highpass'; hp.frequency.value = 600;
      g.gain.setValueAtTime(0, t0);
      for (let k = 0; k < 28; k++) g.gain.setValueAtTime((0.12 + Math.random() * 0.4) * (1 - k / 34), t0 + k * dur / 28);
      g.gain.linearRampToValueAtTime(0, t0 + dur + 0.05);
      s.connect(bp).connect(hp).connect(g).connect(out);
      s.start(t0, Math.random() * 0.4); s.stop(t0 + dur + 0.08);
    }
    // "plim": sininho curto, subindo de nota a cada carta que sai
    const NOTES = [0, 2, 4, 7, 9, 12];
    function plim(i, when) {
      const c = ac(); if (!c) return;
      const t0 = c.currentTime + (when || 0), f = 1046.5 * Math.pow(2, NOTES[i % NOTES.length] / 12);
      [[f, 0.12], [f * 2.01, 0.035], [f * 3.02, 0.015]].forEach(([fr, a]) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = fr;
        g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(a, t0 + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.45);
        o.connect(g).connect(out); o.start(t0); o.stop(t0 + 0.5);
      });
    }
    // carta jogada: estalo do papel saindo dos dedos + o vento do arremesso (mais forte quanto mais rápido)
    function whoosh(speed) {
      const c = ac(); if (!c) return;
      const t0 = c.currentTime, v = Math.min(3, speed || 1), dur = 0.3 - v * 0.04, amp = 0.16 + v * 0.07;
      const s = noise(c), bp = c.createBiquadFilter(), g = c.createGain();
      bp.type = 'bandpass'; bp.Q.value = 1.1;
      bp.frequency.setValueAtTime(450, t0); bp.frequency.exponentialRampToValueAtTime(2400 + v * 300, t0 + dur * 0.55); bp.frequency.exponentialRampToValueAtTime(800, t0 + dur);
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(amp, t0 + dur * 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      s.connect(bp).connect(g).connect(out); s.start(t0, Math.random() * 0.5); s.stop(t0 + dur + 0.02);
      const k = noise(c), hp = c.createBiquadFilter(), g2 = c.createGain();
      hp.type = 'highpass'; hp.frequency.value = 2800;
      g2.gain.setValueAtTime(0.22, t0); g2.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.035);
      k.connect(hp).connect(g2).connect(out); k.start(t0, Math.random() * 0.5); k.stop(t0 + 0.05);
    }
    // embaralhar: as cartas batendo umas nas outras (estalinhos acelerando) e um toque abafado no fim
    function shuffle() {
    Sound.shuffle();
      const c = ac(); if (!c) return;
      const t0 = c.currentTime + 0.02;
      let t = 0;
      for (let k = 0; k < 18; k++) {
        const s = noise(c), hp = c.createBiquadFilter(), g = c.createGain(), at = t0 + t;
        hp.type = 'bandpass'; hp.Q.value = 0.7; hp.frequency.value = 2200 + Math.random() * 1800;
        g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.1 + Math.random() * 0.12, at + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.03);
        s.connect(hp).connect(g).connect(out); s.start(at, Math.random() * 0.8); s.stop(at + 0.04);
        t += 0.045 - k * 0.0015 + Math.random() * 0.01;
      }
      const at = t0 + t + 0.08, s = noise(c), lp = c.createBiquadFilter(), g = c.createGain();
      lp.type = 'lowpass'; lp.frequency.value = 700;
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.35, at + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.09);
      s.connect(lp).connect(g).connect(out); s.start(at, Math.random() * 0.5); s.stop(at + 0.1);
    }
    return { tear, plim, whoosh, shuffle, warm: ac, get on() { return on; }, set(v) { on = v; try { localStorage.setItem('deck-sound', v ? 'on' : 'off'); } catch (_) {} } };
  })();

  let el, btn, hint, snd, C, t = k => k, reduce = false;
  let state = 'closed', order = [], timer = null, visible = false, thrown = false, drag = null, idle = null, peeked = false;
  const cards = () => [...el.querySelectorAll('.card')];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = (x, y, r, s) => `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`;

  function init(stage, button, content, reduced) {
    el = stage; btn = button; C = content; reduce = reduced;
    order = C.about.cards.map((_, i) => i);
    el.innerHTML = `
      <div class="pack">
        <div class="pack-strip" role="button" tabindex="0"><span class="pack-hint"></span></div>
        <div class="pack-body">
          <span class="pack-name">DIANA<br>ALCALDE</span>
          <span class="pack-sticker"></span>
        </div>
      </div>
      ${C.about.cards.map((c, i) => `
      <article class="card${c.joker ? ' joker' : ''}" data-i="${i}">
        <div class="card-inner">
          <div class="card-face">
            <div class="card-photos">${c.photos.map((p, k) => `<img src="${esc(p)}" alt="" loading="lazy" decoding="async" draggable="false"${k === 0 ? ' class="on"' : ''}>`).join('')}</div>
            <div class="card-dots">${c.photos.map((_, k) => `<button type="button" data-k="${k}"${k === 0 ? ' aria-current="true"' : ''}></button>`).join('')}</div>
            <p class="card-label"></p>
            <h3 class="card-title"></h3>
            <p class="card-desc"></p>${c.joker ? '' : `<span class="card-num" aria-hidden="true">0${i + 1}/0${C.about.cards.length}</span>`}
          </div>
          <div class="card-back" aria-hidden="true">${MOON}<span>DA</span><small>Diana Alcalde</small></div>
        </div>
      </article>`).join('')}
      <article class="grim-card">
        <div class="card-face">
          <div class="card-photos"><img class="on" src="${esc(C.about.photo)}" alt="Diana Alcalde" loading="lazy" decoding="async" draggable="false"></div>
          <h3 class="card-title">Diana Alcalde</h3>
          <p class="grim-sub"></p>
        </div>
      </article>`;

    hint = document.createElement('p');
    hint.className = 'deck-hint';
    hint.setAttribute('aria-live', 'polite');
    btn.before(hint);
    snd = document.createElement('button');
    snd.type = 'button';
    snd.className = 'deck-sound';
    btn.after(snd);
    snd.addEventListener('click', () => { Sound.set(!Sound.on); ui(true); if (Sound.on) Sound.plim(0); });

    if (reduce) state = 'static';
    bindPack(); bindCards();
    btn.addEventListener('click', () => { if (state === 'grimoire') shuffle(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(e => {
        visible = e[0].isIntersecting;
        if (visible && state === 'closed' && !peeked) { peeked = true; setTimeout(peekStrip, 900); }
      }, { threshold: 0.4 }).observe(el);
    } else visible = true;
    addEventListener('resize', layout);
    layout();
  }

  function setLang(lang) {
    const pick = o => (o && (o[lang] || o.pt)) || '';
    el.querySelector('.pack-hint').textContent = t('deck.drag');
    el.querySelector('.pack-strip').setAttribute('aria-label', t('deck.tearAria'));
    el.querySelector('.pack-sticker').textContent = t('sobre.title');
    el.querySelector('.grim-sub').textContent = t('deck.centerSub');
    cards().forEach(card => {
      const c = C.about.cards[+card.dataset.i];
      card.querySelector('.card-label').textContent = pick(c.label);
      card.querySelector('.card-label').hidden = !pick(c.label);
      card.querySelector('.card-title').textContent = pick(c.title);
      const d = pick(c.desc);
      card.querySelector('.card-desc').textContent = d;
      card.querySelector('.card-desc').hidden = !d;
      card.querySelectorAll('.card-photos img').forEach(im => { im.alt = pick(c.title); });
      card.querySelectorAll('.card-dots button').forEach((b, k) => b.setAttribute('aria-label', `${t('deck.photo')} ${k + 1}`));
    });
    ui(true);
  }

  /* ---------- Posições (transições CSS com mola) ---------- */
  function place(card, x, y, r, s, z, delay) {
    card.style.setProperty('--x', x + 'px');
    card.style.setProperty('--y', y + 'px');
    card.style.setProperty('--r', r + 'deg');
    card.style.setProperty('--s', s);
    card.style.setProperty('--d', (delay || 0) + 'ms');
    card.style.zIndex = z;
    card._home = { x, y, r, s };
  }

  // Lê onde a carta está de fato na tela (mesmo no meio de uma transição)
  function readPos(card) {
    const m = new DOMMatrixReadOnly(getComputedStyle(card).transform);
    return { x: m.e + card.offsetWidth / 2, y: m.f + card.offsetHeight / 2, r: Math.atan2(m.b, m.a) * 180 / Math.PI, s: Math.hypot(m.a, m.b) };
  }

  function layout() {
    el.dataset.state = state;
    const all = cards(), cw = all[0].offsetWidth, ch = all[0].offsetHeight;
    all.forEach(c => {
      if (c._flying) return;
      c.classList.remove('top', 'up', 'gone');
      c.removeAttribute('tabindex'); c.removeAttribute('aria-label');
    });
    if (state === 'static') { all.forEach(c => c.classList.add('up')); ui(); return; }
    if (state === 'grimoire') {
      const fan = matchMedia('(max-width: 640px)').matches ? FAN_M : FAN;
      all.forEach(c => { const i = +c.dataset.i, p = fan[i]; c.classList.add('up'); place(c, p[0] * cw, p[1] * ch, p[2], p[3], 5, i * 70); });
      ui(); return;
    }
    all.forEach(c => {
      if (c._flying) return;
      const i = +c.dataset.i, k = order.indexOf(i);
      if (k < 0) { c.classList.add('gone'); return; }
      if (state === 'closed' || state === 'tearing') {
        // guardadas dentro do pacote (ele cobre as cartas inteiras)
        place(c, 0, 0, 0, 1, 10 - k, k * 30);
      } else if (state === 'rising') {
        // uma a uma, as cartas sobem e aparecem pela boca do pacote rasgado, em leque
        const m = (k - (order.length - 1) / 2);
        place(c, m * cw * 0.1, -ch * 0.32 + Math.abs(m) * 6, m * 5, 1, 10 - k, k * 110);
      } else {
        const j = JIT[Math.min(k, JIT.length - 1)];
        place(c, j[0], j[1], j[2], 1, 10 - k, k * 40);
        if (k === 0) { c.classList.add('top', 'up'); c.tabIndex = 0; c.setAttribute('aria-label', t('deck.next')); }
      }
    });
    ui();
  }

  // A dica troca com um fade curto e desfoque, sem piscar em loop
  function ui(force) {
    const tip = state === 'closed' ? 'deck.tearHint' : state === 'stack' && !thrown ? 'deck.throwHint' : '';
    const text = tip ? t(tip) : '';
    if (force || hint.textContent !== text) {
      hint.textContent = text;
      if (text && !reduce) hint.animate([{ opacity: 0, filter: 'blur(4px)', transform: 'translateY(4px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 350, easing: EASE_OUT });
    }
    btn.hidden = state !== 'grimoire';
    btn.textContent = t('deck.shuffle');
    snd.hidden = state === 'static';
    snd.textContent = t(Sound.on ? 'deck.soundOn' : 'deck.soundOff');
    snd.setAttribute('aria-pressed', String(Sound.on));
  }

  /* ---------- Dicas de gesto: uma vez, e de novo só se a pessoa ficar parada ---------- */
  function armIdle(fn) { clearTimeout(idle); idle = setTimeout(fn, IDLE_HINT); }

  function peekStrip() {
    if (reduce || state !== 'closed' || !visible) return;
    const strip = el.querySelector('.pack-strip');
    strip.style.transformOrigin = '100% 100%';
    strip.animate([{ transform: 'none' }, { transform: 'rotate(5deg) translateX(4px)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.34,1.4,.64,1)' });
    armIdle(peekStrip);
  }

  function nudgeCard() {
    if (reduce || state !== 'stack' || thrown || drag) return;
    const top = el.querySelector('.card.top .card-inner');
    if (!top) return;
    top.animate([
      { transform: 'none' },
      { transform: 'translate(0, -18px) rotate(-3deg)', offset: 0.35 },
      { transform: 'none' }
    ], { duration: 800, easing: 'cubic-bezier(.34,1.3,.64,1)' });
    armIdle(nudgeCard);
  }

  /* ---------- Rasgar o pacote ---------- */
  function bindPack() {
    const strip = el.querySelector('.pack-strip'), pack = el.querySelector('.pack');
    let sx = null, dir = 0, p = 0, vx = 0, lx = 0, lt = 0;
    strip.addEventListener('pointerdown', e => {
      if (state !== 'closed') return;
      clearTimeout(idle);
      strip.getAnimations().forEach(a => a.cancel());
      sx = lx = e.clientX; lt = performance.now(); dir = 0; p = 0; vx = 0;
      Sound.warm();
      try { strip.setPointerCapture(e.pointerId); } catch (_) {}
      strip.classList.add('drag'); pack.classList.add('drag');
    });
    strip.addEventListener('pointermove', e => {
      if (sx === null) return;
      const now = performance.now();
      vx = vx * 0.6 + ((e.clientX - lx) / Math.max(1, now - lt)) * 0.4; lx = e.clientX; lt = now;
      const dx = e.clientX - sx;
      if (!dir && Math.abs(dx) > 4) dir = Math.sign(dx);
      if (!dir) return;
      p = Math.max(0, Math.min(1, dx * dir / (pack.offsetWidth * 0.8)));
      // a ponta puxada levanta e o pacote cede um pouco para o lado, como papel resistindo
      strip.style.transformOrigin = dir > 0 ? '100% 100%' : '0 100%';
      strip.style.transform = `translateX(${dir * p * 14}px) rotate(${dir * p * 16}deg)`;
      pack.style.transform = `translate(-50%, -50%) rotate(${-2 + dir * p * 2.5}deg)`;
    });
    const end = () => {
      if (sx === null) return;
      sx = null;
      strip.classList.remove('drag'); pack.classList.remove('drag');
      pack.style.transition = 'transform .5s var(--spring)';
      pack.style.transform = '';
      setTimeout(() => { pack.style.transition = ''; }, 500);
      if (p > 0.5 || (Math.abs(vx) > 0.8 && p > 0.2)) tear(dir || Math.sign(vx) || 1, vx);
      else { strip.style.transform = ''; armIdle(peekStrip); }
    };
    strip.addEventListener('pointerup', end);
    strip.addEventListener('pointercancel', end);
    strip.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && state === 'closed') { e.preventDefault(); Sound.warm(); tear(1, 0, true); }
    });
  }

  function tear(dir, vx, keyboard) {
    if (state !== 'closed') return;
    clearTimeout(idle);
    const strip = el.querySelector('.pack-strip'), pack = el.querySelector('.pack');
    state = 'tearing';
    ui();
    if (keyboard) strip.style.visibility = 'hidden';
    else {
      // a faixa sai com a velocidade do puxão, cai com gravidade e gira
      const r0 = strip.getBoundingClientRect(), m = new DOMMatrixReadOnly(getComputedStyle(strip).transform);
      let x = m.e, y = m.f, r = Math.atan2(m.b, m.a) * 180 / Math.PI;
      let vX = Math.sign(dir) * Math.max(Math.abs(vx), 0.9), vY = -0.55, last = performance.now(), op = 1;
      strip.style.transition = 'none';
      const step = now => {
        const dt = Math.min(32, now - last); last = now;
        vY += 0.0028 * dt; x += vX * dt; y += vY * dt; r += vX * 0.09 * dt; op -= dt / 700;
        strip.style.transform = `translate(${x}px, ${y}px) rotate(${r}deg)`;
        strip.style.opacity = Math.max(0, op);
        if (op > 0 && r0.top + y < innerHeight + 200) requestAnimationFrame(step);
        else strip.style.visibility = 'hidden';
      };
      requestAnimationFrame(step);
      setTimeout(() => { if (state !== 'closed') strip.style.visibility = 'hidden'; }, 1500);
    }
    // o pacote dá um tranco curto para baixo e volta, como quem acabou de abrir
    pack.animate([
      { transform: 'translate(-50%, -50%) rotate(-2deg)' },
      { transform: 'translate(-50%, calc(-50% + 7px)) rotate(-1deg)', offset: 0.3 },
      { transform: 'translate(-50%, -50%) rotate(-2deg)' }
    ], { duration: 420, easing: EASE_OUT });
    Sound.tear();
    // as cartas saem do pacote, cada uma com um "plim" no momento em que aparece
    setTimeout(() => {
      state = 'rising'; layout();
      order.forEach((_, k) => Sound.plim(k, k * 0.11 + 0.12));
    }, 300);
    // o pacote vazio cai e as cartas descem pra pilha
    setTimeout(() => { state = 'stack'; layout(); startPhotos(); setTimeout(nudgeCard, 1400); }, 300 + order.length * 110 + 650);
  }

  /* ---------- Jogar a carta pra qualquer lado ---------- */
  function bindCards() {
    el.addEventListener('pointerdown', e => {
      const card = e.target.closest('.card.top');
      if (!card || state !== 'stack' || e.target.closest('.card-dots')) return;
      e.preventDefault();
      clearTimeout(idle);
      card.querySelector('.card-inner').getAnimations().forEach(a => a.cancel());
      cancelAnimationFrame(card._raf); clearTimeout(card._safe);
      const p = readPos(card), r = card.getBoundingClientRect(), now = performance.now();
      drag = {
        card, id: e.pointerId, base: p, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0, samples: [[e.clientX, e.clientY, now]],
        // pegar mais perto da borda gira mais, como uma alavanca
        lever: (e.clientY - (r.top + r.height / 2)) / r.height
      };
      try { card.setPointerCapture(e.pointerId); } catch (_) {}
      card.classList.add('drag');
      // levanta um pouco ao pegar
      card.style.transition = 'transform .15s ' + EASE_OUT;
      card.style.transform = T(p.x, p.y, p.r, 1.04);
    });
    el.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const now = performance.now();
      drag.samples.push([e.clientX, e.clientY, now]);
      while (drag.samples.length > 2 && now - drag.samples[0][2] > 90) drag.samples.shift();
      drag.dx = e.clientX - drag.x0; drag.dy = e.clientY - drag.y0;
      const b = drag.base;
      drag.card.style.transition = 'none';
      drag.card.style.transform = T(b.x + drag.dx, b.y + drag.dy, b.r + drag.dx * 0.05 * (1 - drag.lever), 1.04);
    });
    const end = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null;
      d.card.classList.remove('drag');
      // velocidade medida nos últimos ~90ms do gesto
      const a = d.samples[0], z = d.samples[d.samples.length - 1], dt = Math.max(1, z[2] - a[2]);
      const vx = (z[0] - a[0]) / dt, vy = (z[1] - a[1]) / dt, speed = Math.hypot(vx, vy), dist = Math.hypot(d.dx, d.dy);
      const b = d.base, from = { x: b.x + d.dx, y: b.y + d.dy, r: b.r + d.dx * 0.05 * (1 - d.lever), s: 1.04 };
      if (dist > d.card.offsetWidth * 0.45 || (speed > 0.45 && dist > 20)) {
        const fx = speed > 0.3 ? vx : d.dx, fy = speed > 0.3 ? vy : d.dy, n = Math.hypot(fx, fy) || 1;
        fly(d.card, from, fx / n, fy / n, Math.max(speed, 1.4));
      } else springBack(d.card, from, vx, vy);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    const keys = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], Enter: [0, -1] };
    el.addEventListener('keydown', e => {
      const card = e.target.closest('.card.top');
      if (card && keys[e.key] && state === 'stack') { e.preventDefault(); quickOut(card, ...keys[e.key]); }
    });
    el.addEventListener('click', e => {
      const b = e.target.closest('.card-dots button');
      if (!b) return;
      showPhoto(b.closest('.card'), +b.dataset.k);
      startPhotos();
    });
  }

  // Volta para o lugar com mola, partindo da velocidade em que foi solta
  function springBack(card, from, vx, vy) {
    const to = card._home, k = 0.0009, c = 0.052;
    let x = from.x, y = from.y, r = from.r, s = from.s, ux = vx, uy = vy, ur = 0, us = 0, last = performance.now();
    card.style.transition = 'none';
    const step = now => {
      const dt = Math.min(32, now - last); last = now;
      for (let i = 0; i < dt; i += 4) {
        ux += (-k * (x - to.x) - c * ux) * 4; x += ux * 4;
        uy += (-k * (y - to.y) - c * uy) * 4; y += uy * 4;
        ur += (-k * (r - to.r) - c * ur) * 4; r += ur * 4;
        us += (-k * (s - to.s) - c * us) * 4; s += us * 4;
      }
      card.style.transform = T(x, y, r, s);
      const still = Math.abs(x - to.x) + Math.abs(y - to.y) + Math.abs(r - to.r) < 0.3 && Math.hypot(ux, uy) < 0.01;
      if (!still) card._raf = requestAnimationFrame(step);
      else settle();
    };
    const settle = () => { cancelAnimationFrame(card._raf); clearTimeout(card._safe); card.style.transform = ''; card.style.transition = ''; armIdle(nudgeCard); };
    // se o navegador pausar os quadros (aba em segundo plano), a carta volta direto
    card._safe = setTimeout(settle, 1200);
    card._raf = requestAnimationFrame(step);
  }

  // Sai voando com a velocidade do gesto; a próxima carta já vem para a frente
  function fly(card, from, nx, ny, speed) {
    card._flying = true;
    card.classList.remove('top');
    card.style.transition = 'none';
    let x = from.x, y = from.y, r = from.r, op = 1, last = performance.now();
    const vr = (nx || 0.3) * speed * 0.12, rect = el.getBoundingClientRect(), far = Math.max(innerWidth, innerHeight);
    const step = now => {
      const dt = Math.min(32, now - last); last = now;
      x += nx * speed * dt; y += ny * speed * dt; r += vr * dt;
      if (Math.hypot(x, y) > far * 0.35) op -= dt / 260;
      card.style.transform = T(x, y, r, 1.04);
      card.style.opacity = Math.max(0, op);
      if (op > 0 && Math.hypot(x, y) < far * 1.2) card._raf = requestAnimationFrame(step);
      else { clearTimeout(card._safe); land(card, x, y, r); }
    };
    card._safe = setTimeout(() => { cancelAnimationFrame(card._raf); if (card._flying) land(card, x + nx * far, y + ny * far, r); }, 1500);
    card._raf = requestAnimationFrame(step);
    Sound.whoosh(speed);
    advance();
  }

  // Teclado: sem show, só um deslize curto e rápido (ações de teclado não pedem animação)
  function quickOut(card, nx, ny) {
    card._flying = true;
    card.classList.remove('top');
    const p = card._home;
    card.style.transition = `transform .16s ${EASE_OUT}, opacity .16s linear`;
    card.style.transform = T(p.x + nx * 40, p.y + ny * 40, p.r, 1);
    card.style.opacity = 0;
    setTimeout(() => land(card, p.x + nx * 40, p.y + ny * 40, p.r), 170);
    Sound.whoosh(1);
    advance(true);
  }

  // Deixa a carta guardada fora da tela, invisível, no ponto onde ela sumiu
  function land(card, x, y, r) {
    card.style.transition = 'none';
    place(card, x, y, r, 1, 40);
    card.style.transform = ''; card.style.opacity = '';
    card.classList.add('gone');
    card._flying = false;
    void card.offsetWidth;
    card.style.transition = '';
  }

  function advance(focus) {
    order.shift();
    thrown = true;
    clearTimeout(idle);
    if (order.length) {
      layout(); startPhotos();
      if (focus) el.querySelector('.card.top')?.focus({ preventScroll: true });
    } else {
      stopPhotos(); ui();
      setTimeout(() => { state = 'grimoire'; cards().forEach(c => showPhoto(c, 0)); layout(); setTimeout(startPhotos, 1200); }, 520);
    }
  }

  // Recolhe as cartas e fecha o pacote de novo, com a faixa inteira
  function shuffle() {
    const strip = el.querySelector('.pack-strip');
    strip.getAnimations().forEach(a => a.cancel());
    strip.removeAttribute('style');
    stopPhotos();
    order = C.about.cards.map((_, i) => i);
    cards().forEach(c => showPhoto(c, 0));
    thrown = false;
    state = 'closed';
    layout();
    if (document.activeElement === btn || document.activeElement === document.body) strip.focus({ preventScroll: true });
    armIdle(peekStrip);
  }

  /* ---------- Carrossel de fotos (só a carta da frente) ---------- */
  function showPhoto(card, k) {
    card.querySelectorAll('.card-photos img').forEach((im, j) => im.classList.toggle('on', j === k));
    card.querySelectorAll('.card-dots button').forEach((b, j) => { if (j === k) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    card.dataset.k = k;
  }
  function startPhotos() {
    stopPhotos();
    if (reduce) return;
    if (state === 'grimoire') {
      // grimório aberto: todas as cartas seguem trocando de foto, cada uma a cada 3s,
      // uma de cada vez em sequência, pra não piscar tudo junto
      const all = cards(), step = 3000 / all.length;
      let n = 0;
      timer = setInterval(() => {
        if (!visible || document.hidden) return;
        const c = all[n++ % all.length];
        showPhoto(c, ((+c.dataset.k || 0) + 1) % c.querySelectorAll('.card-photos img').length);
      }, step);
      return;
    }
    if (state !== 'stack') return;
    timer = setInterval(() => {
      if (!visible || document.hidden || drag) return;
      const top = el.querySelector('.card.top');
      if (top) showPhoto(top, ((+top.dataset.k || 0) + 1) % top.querySelectorAll('.card-photos img').length);
    }, 3000);
  }
  function stopPhotos() { clearInterval(timer); timer = null; }

  return { init, setLang, setT: fn => { t = fn; } };
})();

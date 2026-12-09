(function () {
  const C = window.CONTENT;
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const reduce = root.classList.contains('rm');
  const fine = matchMedia('(pointer: fine)').matches;
  let lang = root.dataset.lang || 'pt';

  const t = key => (C.ui[lang] && C.ui[lang][key]) || C.ui.pt[key] || '';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Conteúdo ---------- */
  function renderProjects() {
    $('projects').innerHTML = C.projects.map((p, i) => {
      const [cover, ...rest] = p.images;
      const id = 'proj-more-' + i;
      const more = rest.map((src, k) =>
        `<img src="${esc(src)}" alt="${esc(p.name)}, ${k + 2}" loading="lazy" decoding="async"${rest.length % 2 && k === rest.length - 1 ? ' class="wide"' : ''}>`).join('');
      return `<article class="proj" data-i="${i}">
        <button type="button" class="proj-cover" aria-controls="${id}" aria-expanded="false" aria-label="${esc(p.name)}: ${esc(t('proj.more'))}">
          <img src="${esc(cover)}" alt="${esc(p.name)}" loading="${i < 1 ? 'eager' : 'lazy'}" decoding="async">
        </button>
        <div class="proj-meta wrap">
          <h3 class="proj-name fade">${esc(p.name)}</h3>
          <div class="fade">
            <p class="proj-info">${esc(p.client)} · ${esc(p.year)}</p>
            <p class="proj-desc">${esc(p.desc[lang] || p.desc.pt)}</p>
            ${rest.length ? `<button type="button" class="proj-toggle" aria-controls="${id}" aria-expanded="false">${esc(t('proj.more'))}</button>` : ''}
          </div>
        </div>
        <div class="proj-more" id="${id}" inert><div class="inner"><div class="grid wrap">${more}</div></div></div>
      </article>`;
    }).join('');
  }

  function renderContacts() {
    $('contacts').innerHTML = C.contacts.map(c => {
      const ext = /^https?:/.test(c.href) ? ' target="_blank" rel="noopener"' : '';
      return `<li class="fade"><span class="label">${esc(c.label)}</span><a href="${esc(c.href)}"${ext}>${esc(c.text)}</a></li>`;
    }).join('');
    $('cv').innerHTML = C.cv ? `<a href="${esc(C.cv)}" download>${esc(C.cvLabel[lang] || C.cvLabel.pt)}</a>` : '';
  }

  function splitTitles() {
    document.querySelectorAll('[data-split]').forEach(el => {
      el.setAttribute('aria-label', el.textContent);
      el.innerHTML = [...el.textContent].map((ch, i) => `<span class="ch" aria-hidden="true" style="--i:${i}">${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`).join('');
    });
  }

  function applyLang() {
    root.lang = lang === 'pt' ? 'pt-BR' : 'en';
    root.dataset.lang = lang;
    document.title = t('meta.title');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    document.querySelectorAll('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
    const open = [...document.querySelectorAll('.proj.open')].map(p => p.dataset.i);
    renderProjects(); renderContacts(); splitTitles(); Deck.setLang(lang);
    open.forEach(i => toggleProject(document.querySelector(`.proj[data-i="${i}"]`), true));
    observe();
    fit();
  }

  document.querySelectorAll('[data-set-lang]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.setLang === lang) return;
    lang = b.dataset.setLang;
    try { localStorage.setItem('lang', lang); } catch (e) {}
    applyLang();
  }));

  /* ---------- Projetos: abrir mais imagens ---------- */
  function toggleProject(proj, force) {
    if (!proj) return;
    const open = force !== undefined ? force : !proj.classList.contains('open');
    proj.classList.toggle('open', open);
    const more = proj.querySelector('.proj-more');
    if (open) more.removeAttribute('inert'); else more.setAttribute('inert', '');
    proj.querySelectorAll('[aria-expanded]').forEach(b => b.setAttribute('aria-expanded', String(open)));
    const btn = proj.querySelector('.proj-toggle');
    if (btn) btn.textContent = t(open ? 'proj.less' : 'proj.more');
  }
  $('projects').addEventListener('click', e => {
    const b = e.target.closest('.proj-cover, .proj-toggle');
    if (b) toggleProject(b.closest('.proj'));
  });

  /* ---------- Revelar ao rolar (uma vez só) ---------- */
  let io;
  function observe() {
    if (reduce || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.sec-title, .fade').forEach(el => el.classList.add('in'));
      return;
    }
    if (!io) io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
    document.querySelectorAll('.sec-title:not(.in), .fade:not(.in)').forEach(el => io.observe(el));
  }

  /* ---------- Início: bloco retangular + entrada ---------- */
  const blk = $('blk'), stk = $('stk'), sw = $('sw');
  function fit() {
    blk.style.width = 'auto';
    const gap = parseFloat(getComputedStyle($('r1')).columnGap) || 20;
    let w = 0;
    [$('r1'), $('r2')].forEach(r => { let s = 0; [...r.children].forEach(c => s += c.getBoundingClientRect().width); w = Math.max(w, s + gap * 2); });
    blk.style.width = w + 'px';
  }

  function intro() {
    if (reduce) return;
    const ease = 'cubic-bezier(.22,1,.36,1)', d = Math.max(innerWidth * .5, 500);
    const slide = (el, dx, delay) => el.animate([{ transform: `translateX(${dx}px)`, opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }], { duration: 950, delay, easing: ease, fill: 'backwards' });
    sw.animate([{ transform: 'translateY(-160px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 800, delay: 100, easing: 'cubic-bezier(.34,1.45,.64,1)', fill: 'backwards' });
    slide($('aDiana'), -d, 650);
    slide($('aAlc'), d, 800);
    slide($('aCont'), d, 1300);
    slide($('aSobre'), -d, 1450);
    slide($('aTrab'), d, 1700);
    $('lang').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 2200, fill: 'backwards' });
  }

  function spin() { if (reduce) return; stk.classList.remove('flip'); void stk.offsetWidth; stk.classList.add('flip', 'big'); }
  stk.addEventListener('pointerenter', spin);
  stk.addEventListener('click', spin);
  stk.addEventListener('animationend', () => stk.classList.remove('flip'));
  stk.addEventListener('pointerleave', () => stk.classList.remove('big'));

  /* ---------- Fundo: cursor + rolagem ---------- */
  // Tom de cada seção: [matiz, saturação, luminosidade]
  const tones = [['inicio', 14, 92, 52], ['trabalhos', 7, 90, 48], ['sobre', 18, 92, 57], ['contatos', 20, 97, 52]];
  const bg = $('bg'), dot = $('dot');
  let tx = .5, ty = .45, x = .5, y = .45;
  let cur = tones[0].slice(1), tgt = cur.slice();

  function scrollTone() {
    const mid = scrollY + innerHeight / 2;
    const tops = tones.map(s => { const el = $(s[0]); return el.offsetTop + el.offsetHeight / 2; });
    if (mid <= tops[0]) return tones[0].slice(1);
    for (let i = 0; i < tones.length - 1; i++) {
      if (mid <= tops[i + 1]) {
        const k = (mid - tops[i]) / (tops[i + 1] - tops[i]);
        return [1, 2, 3].map(j => tones[i][j] + (tones[i + 1][j] - tones[i][j]) * k);
      }
    }
    return tones[tones.length - 1].slice(1);
  }

  function paintOnce() {
    const [h0, s0, l0] = cur;
    const hue = h0 + (x - .5) * 14, light = l0 + (y - .5) * 10;
    bg.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, hsl(${hue},${s0}%,${light - 4}%) 0%, hsl(${hue + 6},${s0}%,${light}%) 35%, hsl(${hue + 16},${s0 + 3}%,${light + 12}%) 75%, hsl(32,95%,78%) 120%)`;
  }
  function paint() {
    x += (tx - x) * .08; y += (ty - y) * .08;
    cur = cur.map((v, j) => v + (tgt[j] - v) * .06);
    paintOnce();
    requestAnimationFrame(paint);
  }
  addEventListener('scroll', () => { tgt = scrollTone(); }, { passive: true });
  addEventListener('resize', () => { fit(); tgt = scrollTone(); });

  if (fine) {
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      tx = e.clientX / innerWidth; ty = e.clientY / innerHeight;
      dot.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; dot.style.opacity = 1;
      document.documentElement.classList.add('dot-on');
      dot.classList.toggle('grab', !!(e.target.closest && e.target.closest('.pack-strip, .card.top')));
    });
    document.addEventListener('pointerleave', () => { tx = .5; ty = .45; dot.style.opacity = 0; });
    // saindo da janela ou mudando de aba, a seta normal volta
    document.documentElement.addEventListener('mouseleave', () => document.documentElement.classList.remove('dot-on'));
    addEventListener('blur', () => document.documentElement.classList.remove('dot-on'));
  }

  /* ---------- Começo ---------- */
  $('year').textContent = new Date().getFullYear();
  Deck.setT(t);
  Deck.init($('deck'), $('deckBtn'), C, reduce);
  applyLang();
  tgt = scrollTone(); cur = tgt.slice();
  if (reduce) { paintOnce(); addEventListener('scroll', () => { cur = scrollTone(); paintOnce(); }, { passive: true }); }
  else paint();
  document.fonts.ready.then(() => { fit(); intro(); });
})();

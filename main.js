gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width: 820px)');
const OUT = 'expo.out';
const FLIP = 'power3.inOut';

/* ---------- Line drawings ---------- */
const line = (x1, y1, x2, y2) => `<path pathLength="1" d="M${x1} ${y1}L${x2} ${y2}"/>`;
const circle = (cx, cy, r) => `<circle pathLength="1" cx="${cx}" cy="${cy}" r="${r}"/>`;
const path = (d, cls = '') => `<path pathLength="1" class="${cls}" d="${d}"/>`;
const box = (x, y, w, h) => path(`M${x} ${y}h${w}v${h}h${-w}z`);
const dot = (cx, cy, r) => `<circle class="solid" cx="${cx}" cy="${cy}" r="${r}"/>`;
const text = (x, y, s, cls = '') => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;
const DRAWINGS = {
  inquiry: () => circle(262, 265, 165) + circle(438, 265, 165) + circle(350, 415, 165) + dot(350, 318, 66)
    + text(182, 238, 'Key') + text(182, 266, 'concept') + text(518, 238, 'Related') + text(518, 266, 'concepts')
    + text(350, 500, 'Global') + text(350, 528, 'context') + text(350, 313, 'Statement', 'on-solid') + text(350, 339, 'of inquiry', 'on-solid'),
  differentiation: () => dot(80, 350, 15)
    + path('M98 340H160V285H230V230H300V180H400C510 180 520 322 584 338') + path('M102 350H578')
    + path('M92 362C150 520 240 600 330 560C420 520 330 440 400 420C470 400 520 440 588 368')
    + circle(615, 350, 34) + dot(615, 350, 15)
    + text(300, 150, 'More support') + text(330, 336, 'On track') + text(425, 552, 'More challenge', 'start') + text(56, 357, 'Start', 'end') + text(632, 418, 'Same') + text(632, 446, 'criterion'),
  atl: () => path('M70 570H630') + path('M70 570V480H205V380H340V280H485V180H630V570', 'bold')
    + text(137, 455, 'Novice') + text(272, 355, 'Learner') + text(412, 255, 'Practitioner') + text(557, 155, 'Expert'),
  assessment() {
    let s = text(250, 145, 'What I know') + text(490, 145, 'What I learned') + line(140, 120, 140, 570) + line(375, 120, 375, 570);
    'ABCD'.split('').forEach((l, i) => {
      const y = 170 + i * 100;
      s += line(80, y, 620, y) + text(110, y + 58, l) + path(`M170 ${y + 50}h${[90, 60, 110, 70][i]}`, 'bold');
      [[200, 150], [190, 170], [205, 120], [180, 195]][i].forEach((w, k) => { s += path(`M405 ${y + 36 + k * 28}h${w}`, 'bold'); });
    });
    return s + line(80, 570, 620, 570);
  },
  management() {
    let s = path('M200 590H90V110H610V590H280') + path('M200 590A80 80 0 0 1 280 510V590') + path('M250 110H450', 'bold') + box(535, 230, 50, 250);
    [[165, 235, 4], [355, 235, 3], [165, 400, 3], [355, 400, 4]].forEach(([x, y, n]) => {
      s += box(x, y, 100, 62);
      [[30, -18], [70, -18], [30, 80], [70, 80]].slice(0, n).forEach(([dx, dy]) => { s += dot(x + dx, y + dy, 9); });
    });
    return s + text(350, 152, 'Class chart') + text(310, 365, 'Teams of 3 or 4') + text(560, 515, 'Tools') + text(240, 628, 'Entry');
  },
  profile() {
    const named = { 1: ['Thinkers', 'start'], 4: ['Open-minded', 'start'], 6: ['Reflective', 'end'], 9: ['Inquirers', 'end'] };
    let s = '';
    for (let i = 0; i < 10; i++) {
      const a = (i * 36 - 90) * Math.PI / 180, x = 350 + 215 * Math.cos(a), y = 350 + 215 * Math.sin(a);
      if (!named[i]) { s += circle(x, y, 11); continue; }
      const [label, anchor] = named[i], out = anchor === 'start' ? 1 : -1;
      s += line(350 + 82 * Math.cos(a), 350 + 82 * Math.sin(a), x, y) + dot(x, y, 17) + text(x + out * 28, y + (y > 350 ? 24 : -8), label, anchor);
    }
    return s + dot(350, 350, 82) + text(350, 357, 'Student', 'on-solid');
  },
  solar() {
    let s = circle(430, 140, 74);
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI / 12, far = i % 2 ? 108 : 122;
      s += line(430 + 92 * Math.cos(a), 140 + 92 * Math.sin(a), 430 + far * Math.cos(a), 140 + far * Math.sin(a));
    }
    s += line(0, 290, 600, 290);
    for (let i = 0; i < 9; i++) s += line(200 + i * 25, 290, -60 + i * 90, 400);
    return s;
  },
  wave() {
    let s = line(300, 0, 300, 74) + circle(300, 120, 46) + line(300, 166, 300, 216);
    for (let k = 0; k < 8; k++) {
      let d = '';
      for (let x = 0; x <= 600; x += 10) d += (x ? 'L' : 'M') + x + ' ' + (200 + k * 24 + Math.sin(x / 70 + k * .55) * (34 - k * 3.2)).toFixed(1);
      s += `<path pathLength="1" d="${d}"/>`;
    }
    return s;
  },
  mould() {
    let s = [160, 148, 66, 34].map(r => circle(300, 200, r)).join('');
    for (let i = 0; i < 6; i++) s += circle(300 + 112 * Math.cos(i * Math.PI / 3), 200 + 112 * Math.sin(i * Math.PI / 3), 18);
    return s + line(110, 200, 490, 200) + line(300, 10, 300, 390);
  }
};
$$('[data-drawing]').forEach(svg => { svg.innerHTML = DRAWINGS[svg.dataset.drawing](); });

// Pedagogy: one set of lines and dots reshapes itself from one drawing into the next.
// Each strand takes the matching shape in the next drawing; spare strands fold onto a shape and fade out.
const toD = el => {
  if (el.tagName !== 'circle') return el.getAttribute('d');
  const [x, y, r] = ['cx', 'cy', 'r'].map(a => +el.getAttribute(a));
  return `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
};
let morph = null, area = -1;
if (!reduced) {
  const art = $('.ped-art'), NS = 'http://www.w3.org/2000/svg';
  const shapes = $$('svg', art).map(s => {
    const all = $$('path, circle', s);
    return { lines: all.filter(e => !e.classList.contains('solid')), dots: all.filter(e => e.classList.contains('solid')) };
  });
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 700 700'); svg.setAttribute('class', 'draw morph'); svg.setAttribute('aria-hidden', 'true');
  const strands = (n, cls) => Array.from({ length: n }, () => {
    const p = document.createElementNS(NS, 'path');
    if (cls) p.setAttribute('class', cls); else p.setAttribute('pathLength', '1');
    return svg.appendChild(p);
  });
  morph = { shapes, lines: strands(Math.max(...shapes.map(s => s.lines.length))), dots: strands(Math.max(...shapes.map(s => s.dots.length)), 'solid') };
  art.append(svg); art.classList.add('morphing');
}
function morphTo(i, first) {
  const t = morph.shapes[i];
  [[morph.lines, t.lines], [morph.dots, t.dots]].forEach(([pool, targets]) => pool.forEach((p, k) => {
    if (!targets.length) return gsap.to(p, { opacity: 0, duration: .5, overwrite: true });
    const el = targets[k % targets.length];
    const look = { strokeWidth: el.classList.contains('bold') ? 9 : 2.5, opacity: k < targets.length ? 1 : 0 };
    if (first) { p.setAttribute('d', toD(el)); gsap.set(p, look); return; }
    gsap.to(p, { morphSVG: toD(el), ...look, strokeDashoffset: 0, duration: 1.15, delay: k / pool.length * .22, ease: 'power3.inOut', overwrite: true });
  }));
  if (first) {
    gsap.fromTo(morph.lines.filter((p, k) => k < t.lines.length), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: { amount: .4 }, ease: 'power2.inOut' });
    gsap.from(morph.dots.filter((p, k) => k < t.dots.length), { opacity: 0, duration: .6, delay: .35, stagger: { amount: .3 } });
  }
}

$$('.words').forEach(p => {
  p.setAttribute('aria-label', p.textContent);
  p.innerHTML = p.textContent.split(' ').map(w => `<span aria-hidden="true">${w}</span>`).join(' ');
});

/* ---------- Smooth scroll ---------- */
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: .09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const toTop = () => lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0);

/* ---------- Home: the seam ---------- */
const home = $('.home'), sideA = $('.side-a'), sideB = $('.side-b'), holdB = $('.hold', sideB);
const wordA = $('.word', sideA), wordB = $('.word', sideB), leadA = $('.lead', sideA), leadB = $('.lead', sideB);
const seam = { at: 1, target: .5, live: false };   // 0 = all blue, 1 = all pale

function drawSeam() {
  const s = seam.at;
  if (mobile.matches) {
    const y = s * innerHeight;
    sideB.style.transform = `translate3d(0,${y}px,0)`;
    holdB.style.transform = `translate3d(0,${-y}px,0)`;
  } else {
    const x = s * innerWidth;
    sideB.style.transform = `translate3d(${x}px,0,0)`;
    holdB.style.transform = `translate3d(${-x}px,0,0)`;
  }
  const lean = gsap.utils.clamp(-1, 1, (s - .5) / .215);
  shape(wordA, leadA, lean);
  shape(wordB, leadB, -lean);
}
function shape(word, lead, l) {
  word.style.setProperty('--w', (l > 0 ? 100 + 22 * l : 100 + 24 * l).toFixed(2));
  word.style.transform = `scale(${l > 0 ? 1 + .09 * l : 1 + .37 * l})`;
  lead.style.opacity = l < 0 ? Math.max(0, 1 + l * 1.8) : 1;
}
gsap.ticker.add((t, dt) => {
  if (!seam.live) return;
  const d = seam.target - seam.at;
  if (Math.abs(d) < .0002) return;
  seam.at += d * (1 - Math.exp(-dt / 190));      // frame-rate independent spring-like follow
  drawSeam();
});
home.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' || mobile.matches || reduced) return;
  seam.target = .5 - (e.clientX / innerWidth - .5) * .43 / .8;
  seam.target = gsap.utils.clamp(.285, .715, seam.target);
});
document.documentElement.addEventListener('pointerleave', () => { seam.target = .5; });
sideA.addEventListener('focus', () => { if (sideA.matches(':focus-visible')) seam.target = .715; });
sideB.addEventListener('focus', () => { if (sideB.matches(':focus-visible')) seam.target = .285; });
addEventListener('resize', drawSeam);
mobile.addEventListener('change', () => { if (current !== 'home') show(current); });

function moveSeam(to, duration = 1.1) {
  seam.live = false;
  return gsap.to(seam, { at: to, duration, ease: FLIP, onUpdate: drawSeam, overwrite: true });
}

/* ---------- Views ---------- */
const views = { educator: $('#educator'), students: $('#students'), creator: $('#creator') };
const order = Object.keys(views);
const curtain = $('.curtain'), nav = $('.nav');
let current = 'home', busy = false, ctx = null;

function show(name) {
  ctx?.revert(); ctx = null;
  document.body.dataset.view = name;
  Object.entries(views).forEach(([k, v]) => { v.hidden = k !== name; });
  $$('[data-tab]').forEach(a => a.dataset.tab === name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  nav.classList.remove('away', 'flipped');
  toTop();
  current = name;
  if (name === 'home') { lenis?.stop(); return; }
  lenis?.start();
  ctx = gsap.context(() => ({ educator: buildEducator, students: () => common(views.students), creator: buildCreator })[name](), views[name]);
  ScrollTrigger.refresh();
  lenis?.resize();
}

async function go(dest, push = true) {
  const name = dest === 'contact' ? (current === 'educator' ? 'educator' : 'creator') : dest;
  if (busy) return;
  if (push) history.pushState(null, '', '#' + dest);
  if (name === current) { if (dest === 'contact') scrollToContact(); else if (lenis) lenis.scrollTo(0); else toTop(); return; }
  busy = true;
  if (reduced) {
    show(name);
    if (name === 'home') { seam.at = .5; drawSeam(); }
  } else if (current === 'home') {
    // The chosen side grows until it is the page
    const side = name === 'creator' ? sideB : sideA;
    gsap.to($$('.portrait, .lead, .word, .name', side), { opacity: 0, duration: .5, delay: .25, ease: 'power2.out' });
    gsap.to('.home-contact', { opacity: 0, duration: .3 });
    await moveSeam(name === 'creator' ? 0 : 1, .95);
    show(name);
    gsap.set($$('.portrait, .lead, .word, .name', home), { clearProps: 'opacity' });
    gsap.set('.home-contact', { clearProps: 'opacity' });
  } else if (name === 'home') {
    // The page folds back to the seam
    seam.live = false;
    seam.at = current === 'creator' ? 0 : 1;
    drawSeam();
    gsap.fromTo(home, { opacity: 0 }, { opacity: 1, duration: .3, clearProps: 'opacity' });
    show('home');
    await moveSeam(.5, 1.1);
    seam.target = .5; seam.live = true;
  } else {
    // Turn the sheet over
    const right = order.indexOf(name) > order.indexOf(current);
    curtain.style.background = name === 'creator' ? 'var(--blue)' : 'var(--pale)';
    gsap.set(curtain, { visibility: 'visible', xPercent: right ? 100 : -100 });
    await gsap.to(curtain, { xPercent: 0, duration: .8, ease: FLIP });
    show(name);
    gsap.set(curtain, { visibility: 'hidden' });
  }
  busy = false;
  if (dest === 'contact') scrollToContact();
}
function scrollToContact() {
  const contact = $('.contact', views[current]);
  if (lenis) lenis.scrollTo(contact, { duration: 1.8, offset: -40 }); else contact.scrollIntoView();
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-go]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  go(a.dataset.go);
});
const fromHash = () => ['educator', 'students', 'creator', 'contact'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
addEventListener('popstate', () => go(fromHash(), false));

/* ---------- Shared page motion ---------- */
function common(root) {
  // The bar swaps inks while a screen of the other colour is behind it
  const others = $$('.half-work, .flip', root);
  const ink = () => nav.classList.toggle('flipped', others.some(el => { const r = el.getBoundingClientRect(); return r.top <= 36 && r.bottom > 36 && r.left <= innerWidth / 2 && r.right > innerWidth / 2; }));
  ScrollTrigger.create({ start: 120, end: 'max', onUpdate: s => { nav.classList.toggle('away', s.direction === 1); if (!reduced) gsap.delayedCall(0, ink); }, onLeaveBack: () => nav.classList.remove('away', 'flipped') });
  if (reduced) return;
  // Opening lines rise and widen
  gsap.from($$('.rise .ln > span', root), { yPercent: 115, duration: 1.3, stagger: .1, ease: OUT });
  gsap.from($('.rise', root), { '--w': 76, duration: 1.7, ease: OUT });
  gsap.from($$('.fade', root), { opacity: 0, y: 20, duration: 1.1, delay: .45, ease: OUT });
  // Photos open from below, then drift with scroll
  $$('.wipe', root).forEach((f, i) => {
    gsap.from(f, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.5, delay: i ? 0 : .25, ease: OUT, scrollTrigger: { trigger: f, start: 'top 88%' } });
    gsap.fromTo($('.drift', f), { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  // Headings widen as they arrive
  $$('.stretch', root).forEach(h => gsap.from(h, { '--w': 75, opacity: 0, ease: 'none', scrollTrigger: { trigger: h, start: 'top 98%', end: 'top 55%', scrub: .6 } }));
  // Statements light up word by word
  $$('.words', root).forEach(p => gsap.fromTo($$('span', p), { opacity: .16 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: p, start: 'top 82%', end: 'bottom 50%', scrub: .5 } }));
  // Rows of facts and photos rise in one after another
  $$('.part, .case-facts, .case-process, .case-manual ol, .sheet-pages, .thanks-media, .mk-grid', root).forEach(el => gsap.from(el.children, { y: 40, opacity: 0, duration: 1.2, stagger: .1, ease: OUT, clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 86%' } }));
  $$('.case-wide img', root).forEach(img => gsap.from(img, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: OUT, scrollTrigger: { trigger: img, start: 'top 85%' } }));
  $$('.email', root).forEach(e => gsap.to(e, { '--w': 100, ease: 'none', scrollTrigger: { trigger: e, start: 'top 98%', end: 'top 55%', scrub: .6 } }));
  // Turn-over panel widens as it fills the screen
  $$('.flip', root).forEach(f => {
    const tall = f.classList.contains('flip-b');
    gsap.to($('.flip-word', f), { '--w': tall ? 122 : 118, ease: 'none', scrollTrigger: { trigger: f, start: 'top 95%', end: 'bottom bottom', scrub: .6 } });
  });
}

/* Pinned section whose scroll progress picks one of n steps */
function steps(section, n, length, set) {
  if (reduced) return null;
  let at = 0;
  return ScrollTrigger.create({
    trigger: section, start: 'top top', end: () => '+=' + innerHeight * length, pin: true, invalidateOnRefresh: true,
    onUpdate: s => { const i = Math.min(n - 1, Math.floor(s.progress * n)); if (i !== at) { at = i; set(i); } }
  });
}
function jump(st, i, n, set) {
  if (!st) return set(i);
  lenis.scrollTo(st.start + (st.end - st.start) * (i + .5) / n, { duration: 1 });
}
const pick = (els, i) => els.forEach((el, k) => el.classList.toggle('on', k === i));

/* ---------- Educator ---------- */
const ring = $('.ring-turn');
const R = 470;
const arcs = [0, 1, 2, 3, 0].map(i => {
  const gap = .02, a0 = i * Math.PI / 2 - Math.PI / 4 + gap, a1 = a0 + Math.PI / 2 - gap * 2;
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', `M${R * Math.cos(a0)} ${R * Math.sin(a0)}A${R} ${R} 0 0 1 ${R * Math.cos(a1)} ${R * Math.sin(a1)}`);
  ring.append(p);
  return p;
});
const bar = arcs.pop();      // the thick bar travels over four still arcs: A right, B bottom, C left, D top
gsap.set(arcs, { strokeWidth: 6, stroke: '#c3cbda' });
gsap.set(bar, { strokeWidth: 34, stroke: '#0b2a9b' });
function setCycle(i, instant) {
  const root = $('#cycle');
  pick($$('.letters b', root), i); pick($$('.crits article', root), i); pick($$('.crit-tabs button', root), i);
  const d = instant || reduced ? 0 : 1.1;
  gsap.to(bar, { rotation: 90 * i, svgOrigin: '0 0', duration: d, ease: 'power3.inOut', overwrite: true });
}
function setTech(i) {
  const root = $('#tech');
  pick($$('.tech-list button', root), i); pick($$('.tech-notes p', root), i); pick($$('.tech-media figure', root), i);
}
function setArea(i) {
  const root = $('#pedagogy'), svg = $$('.ped-art svg[data-drawing]', root)[i];
  pick($$('.ped-art svg[data-drawing]', root), i); pick($$('.ped-bar button', root), i); pick($$('article', root), i);
  if (reduced || i === area) return;
  morphTo(i, area < 0); area = i;
  gsap.fromTo($$('text', svg), { opacity: 0 }, { opacity: 1, duration: .6, delay: .5, stagger: { amount: .3 }, overwrite: true });
}
function buildEducator() {
  area = -1; setTech(0); setCycle(0, true); setArea(0);
  // Pins first and in page order, so everything after counts the space they add
  const cyc = steps('#cycle', 4, 2.6, setCycle);
  $$('.crit-tabs button').forEach((b, i) => { b.onclick = () => jump(cyc, i, 4, setCycle); });
  const tech = steps('#tech', 5, 1.8, setTech);
  $$('.tech-list button').forEach((b, i) => { b.onclick = () => jump(tech, i, 5, setTech); });
  common(views.educator);
  $$('.ped-text article').forEach((a, i) => ScrollTrigger.create({ trigger: a, start: 'top 55%', end: 'bottom 55%', onToggle: s => s.isActive && setArea(i), onLeaveBack: () => i || a.classList.contains('on') || setArea(0) }));
  $$('.ped-bar button').forEach((b, i) => { b.onclick = () => { const a = $$('.ped-text article')[i]; if (lenis) lenis.scrollTo(a, { duration: 1 }); else a.scrollIntoView(); }; });
  if (reduced) return;
  $$('.steps article').forEach(a => {
    gsap.timeline({ scrollTrigger: { trigger: a, start: 'top 86%' }, defaults: { ease: OUT } })
      .from(a, { '--rule': '0%', duration: 1.4, ease: 'power3.inOut', clearProps: 'all' })
      .from($('h4', a), { y: 50, opacity: 0, '--w': 75, duration: 1.5, clearProps: 'all' }, .25)
      .from($('p', a), { y: 24, opacity: 0, duration: 1.1, clearProps: 'all' }, .4);
  });
  $$('.before li').forEach(li => gsap.from(li, { y: 24, opacity: 0, duration: 1, ease: OUT, scrollTrigger: { trigger: li, start: 'top 90%' } }));
  gsap.from('.ignite figure', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, stagger: .1, ease: OUT, scrollTrigger: { trigger: '.ignite', start: 'top 82%' } });
  $$('.parallel-row').forEach(r => {
    gsap.from($('h4', r), { '--w': 75, ease: 'none', scrollTrigger: { trigger: r, start: 'top 92%', end: 'top 60%', scrub: .6 } });
    gsap.from($$('p', r), { y: 30, opacity: 0, duration: 1.1, stagger: .14, ease: OUT, scrollTrigger: { trigger: r, start: 'top 86%' } });
  });
  $$('.current dl > div').forEach(d => {
    gsap.from($('dt', d), { '--w': 75, opacity: .2, ease: 'none', scrollTrigger: { trigger: d, start: 'top 92%', end: 'top 58%', scrub: .6 } });
    gsap.from($('dd', d), { y: 36, opacity: 0, duration: 1.1, ease: OUT, scrollTrigger: { trigger: d, start: 'top 85%' } });
  });
}

/* ---------- Learner and creator ---------- */
// Two full screens side by side, one scrubbed timeline. On each screen an entry arrives large,
// rises into the list and stays. When the list is complete, scrolling moves sideways to the next screen.
const halves = $$('.half').map(el => ({ el, label: $('.display', el), entries: $$('li', el).map(li => ({ date: $('b', li), title: $('h4', li), note: $('p', li) })) }));
const fontSize = el => parseFloat(getComputedStyle(el).fontSize);
function measureStudy() {
  const down = mobile.matches, W = innerWidth, H = Math.max(560, innerHeight);   // not offsetHeight: the pin fixes it until refresh
  halves.forEach(half => {
    const { date, title } = half.entries[0], margin = parseFloat(getComputedStyle(date).left);
    const size = down ? W * .0385 : gsap.utils.clamp(17, 29, W * .0195), note = down ? 13 : gsap.utils.clamp(14, 18, W * .0122);
    const indent = size * (down ? 4.9 : 5.1);
    const right = !down && half === halves[1] ? W * .3 + margin + 28 : margin;      // keep clear of the pictures
    half.entries.forEach(e => { e.note.style.maxWidth = (W - margin - right - indent) / note * fontSize(e.note) + 'px'; });
    const gap = down ? 12 : H * .03, toTitle = date.offsetHeight + gap, toNote = toTitle + title.offsetHeight + 8;
    const block = toNote + Math.max(...half.entries.map(e => e.note.offsetHeight));
    const top = half.label.offsetTop + half.label.offsetHeight + (down ? 10 : H * .045);
    const rows = half.entries.length - 1;
    const bigTop = down ? Math.min(top + rows * 60 + 14, H * .95 - block) : H * .95 - block;
    Object.assign(half, { size, noteSize: note, indent, toTitle, toNote, top, bigTop, pitch: Math.min(down ? 60 : 84, (bigTop - top - 8) / rows) });
  });
}
// Hovering a work entry shows its pictures
const shots = $$('.shots'), jobs = $$('.half-work li');
let pointer = null;
// The entry under a point (its parts move separately, so test each one)
const rowAt = p => !p ? -1 : jobs.findIndex(li => {
  if (+getComputedStyle(li.firstChild).opacity < .5) return false;
  const r = [...li.children].map(el => el.getBoundingClientRect());
  return p.y > Math.min(...r.map(b => b.top)) - 6 && p.y < Math.max(...r.map(b => b.bottom)) + 6
    && p.x > Math.min(...r.map(b => b.left)) - 20 && p.x < Math.max(...r.map(b => b.right)) + 20;
});
function hoverWork() {
  const i = rowAt(pointer);
  pick(shots, i);
  jobs.forEach((li, k) => li.classList.toggle('hover', k === i));
}
halves[1].el.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { pointer = { x: e.clientX, y: e.clientY }; hoverWork(); } });
halves[1].el.addEventListener('pointerleave', () => { pointer = null; hoverWork(); });
// Clicking an entry (or its "View photos") opens its pictures full size
const viewer = $('.viewer'), vImg = $('img', viewer), vCap = $('figcaption', viewer), vCount = $('.viewer-count', viewer);
let set = [], at = 0, opener = null;
function showPhoto(k) {
  at = (k + set.length) % set.length;
  vImg.src = set[at].src; vImg.alt = set[at].alt;
  vCount.textContent = set.length > 1 ? `${at + 1} / ${set.length}` : '';
  if (!reduced) gsap.fromTo(vImg, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .5, ease: OUT });
}
function openViewer(i) {
  const s = shots[i]; if (s) openSet($$('img', s), $('p', s)?.textContent || '');
}
function openSet(imgs, caption) {
  set = imgs; vCap.textContent = caption;
  $$('.viewer-step', viewer).forEach(b => { b.hidden = set.length < 2; });
  opener = document.activeElement;
  viewer.hidden = false; lenis?.stop(); showPhoto(0);
  requestAnimationFrame(() => viewer.classList.add('on'));
  $('.viewer-close', viewer).focus();
}
function closeViewer() {
  viewer.classList.remove('on'); lenis?.start();
  setTimeout(() => { viewer.hidden = true; }, 350);
  opener?.focus?.({ preventScroll: true });
}
halves[1].el.addEventListener('click', e => {
  const b = e.target.closest('.see');
  const i = b ? jobs.indexOf(b.closest('li')) : rowAt({ x: e.clientX, y: e.clientY });
  if (i >= 0) openViewer(i);
});
$('.viewer-close', viewer).onclick = closeViewer;
// Makerspace cards open their photos in the same viewer
$$('.mk-card').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const alt = $('img', a).alt;
  openSet(a.dataset.photos.split(' ').map(src => ({ src, alt })), $('h4', a).textContent + '. ' + $('p', a).textContent);
}));
$('.prev', viewer).onclick = () => showPhoto(at - 1);
$('.next', viewer).onclick = () => showPhoto(at + 1);
viewer.addEventListener('click', e => { if (e.target === viewer) closeViewer(); });
addEventListener('keydown', e => {
  if (viewer.hidden) return;
  if (e.key === 'Escape') closeViewer();
  else if (e.key === 'ArrowRight' && set.length > 1) showPhoto(at + 1);
  else if (e.key === 'ArrowLeft' && set.length > 1) showPhoto(at - 1);
  else if (e.key === 'Tab') { const f = $$('button:not([hidden])', viewer); const k = f.indexOf(document.activeElement); e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
});
function buildStudy() {
  measureStudy();
  ScrollTrigger.addEventListener('refreshInit', measureStudy);
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: '#study', start: 'top top', end: () => '+=' + innerHeight * 7.3, pin: true, scrub: true, invalidateOnRefresh: true, onUpdate: () => pointer && hoverWork() } });
  let t = 0;
  halves.forEach((half, h) => {
    if (h) {
      t += .7;
      tl.fromTo(halves[0].el, { xPercent: 0 }, { xPercent: -100, duration: 1.8 }, t).fromTo(half.el, { xPercent: 100 }, { xPercent: 0, duration: 1.8 }, t);
      t += 2;
    }
    half.entries.forEach(({ date, title, note }, i) => {
      const row = () => half.top + i * half.pitch;
      [[date, () => half.bigTop], [title, () => half.bigTop + half.toTitle], [note, () => half.bigTop + half.toNote]].forEach(([el, y]) => {
        tl.fromTo(el, { x: 0, y: () => y() + 60, scale: 1, opacity: 0 }, { y, opacity: 1, duration: .6, ease: 'power2.out' }, t);
      });
      tl.fromTo(date, { '--w': 76 }, { '--w': 104, duration: .6, ease: 'power2.out' }, t);
      t += 1.2;
      tl.to(date, { y: () => row() + half.size * .095, scale: () => half.size / fontSize(date), '--w': 92, duration: .8 }, t)
        .to(title, { x: () => half.indent, y: row, scale: () => half.size / fontSize(title), duration: .8 }, t)
        .to(note, { x: () => half.indent, y: () => row() + half.size * 1.14 + (mobile.matches ? 1 : 4), scale: () => half.noteSize / fontSize(note), duration: .8 }, t);
      t += .75;
    });
  });
  tl.to({}, { duration: .7 }, t + .1);      // hold the finished list before the page moves on
  return () => ScrollTrigger.removeEventListener('refreshInit', measureStudy);
}
function buildCreator() {
  if (reduced) return common(views.creator);
  const draw = (svg, st) => gsap.fromTo([...svg.children], { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, stagger: { amount: .7 }, ease: 'power2.inOut', scrollTrigger: st });
  const cards = $$('.track article');
  if (mobile.matches) {
    cards.forEach(c => $('.draw', c) && draw($('.draw', c), { trigger: '.track', start: 'top 80%' }));
  } else {
    const track = $('.track');
    const distance = () => Math.max(0, track.scrollWidth + parseFloat(getComputedStyle($('#made')).paddingLeft) * 2 - innerWidth);
    const pan = gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: '#made', start: 'top top', end: () => '+=' + Math.max(distance() * 1.6, innerHeight), pin: true, scrub: .8, invalidateOnRefresh: true } });
    cards.forEach(c => {
      if (!$('.draw', c)) return;
      const onScreen = c.offsetLeft < innerWidth * .9;
      draw($('.draw', c), onScreen ? { trigger: '#made', start: 'top 55%' } : { trigger: c, containerAnimation: pan, start: 'left 88%' });
    });
  }
  const endStudy = buildStudy();
  common(views.creator);
  return endStudy;
}

/* ---------- Start ---------- */
document.fonts.ready.then(() => {
  const start = fromHash();
  if (start !== 'home') {
    show(start === 'contact' ? 'creator' : start);
    if (start === 'contact') scrollToContact();
    return;
  }
  show('home');
  if (reduced) { seam.at = .5; drawSeam(); return; }
  drawSeam();
  gsap.from('.side-a .portrait', { opacity: 0, duration: 1, ease: 'power2.out' });
  moveSeam(.5, 1.5).then(() => { seam.live = true; });
});

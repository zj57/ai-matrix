'use strict';
const $ = id => document.getElementById(id);
const deck = $('deck');
const screens = [...deck.querySelectorAll('.screen')];
const links = [...$('pages').querySelectorAll('a')];
const directory = $('directory');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const only = new URLSearchParams(location.search).get('only');
const solo = screens.find(s => s.id === only);
let current = -1;

function mark(index) {
  if (index === current) return;
  current = index;
  screens.forEach((s, i) => s.classList.toggle('is-on', i === index));
  links.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  $('prev').disabled = index === 0;
  $('next').disabled = index === screens.length - 1;
  $('current').textContent = String(index + 1).padStart(2, '0') + ' / 06';
  if (!solo && !directory.open) rememberPage();
}
function rememberPage() {
  const hash = '#' + screens[current].id;
  if (location.hash !== hash) history.replaceState(null, '', hash);
}
function go(index, smooth = true) {
  if (solo || !screens[index]) return;
  deck.scrollTo({top: screens[index].offsetTop, behavior: smooth && !reduced.matches ? 'smooth' : 'instant'});
  mark(index);
}
function followLink() {
  if (location.hash === '#notes') return menu(true);
  if (directory.open) directory.close();
  const index = screens.findIndex(s => '#' + s.id === location.hash);
  go(Math.max(0,index), false);
}
function menu(reading) {
  $('heading').textContent = reading ? '学习笔记' : '提案目录';
  $('reading').hidden = !reading;
  $('pages').hidden = reading;
  $('notes').setAttribute('aria-pressed', String(reading));
  $('slides').setAttribute('aria-pressed', String(!reading));
  if (!directory.open) directory.showModal();
  directory.scrollTop = 0;
  if (reading) history.replaceState(null, '', '#notes');
  else rememberPage();
}
if (solo) {
  for (const page of screens) page.hidden = page !== solo;
  document.querySelector('.controls').hidden = true;
  document.body.style.gridTemplateRows = '100%';
  document.querySelectorAll('.grid-row a').forEach(a => a.href = './index.html' + a.hash);
  mark(screens.indexOf(solo));
} else {
  let frame = 0;
  deck.addEventListener('scroll', () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const center = deck.scrollTop + deck.clientHeight / 2;
      mark(screens.findLastIndex(screen => screen.offsetTop <= center));
    });
  }, {passive: true});
  document.querySelectorAll('.grid-row a, #pages a').forEach(a => {
    a.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (directory.open) directory.close();
      go(screens.findIndex(s => '#' + s.id === a.hash));
    });
  });
  $('contents').onclick = () => menu(false);
  $('library').onclick = event => {event.preventDefault(); menu(true)};
  $('slides').onclick = () => menu(false);
  $('notes').onclick = () => menu(true);
  $('close').onclick = () => directory.close();
  directory.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.isComposing) {
      event.preventDefault();
      directory.close();
    }
  });
  directory.addEventListener('close', rememberPage);
  directory.addEventListener('click', event => {
    if (event.target !== directory) return;
    const r = directory.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) directory.close();
  });
  $('search').oninput = event => {
    const term = event.target.value.trim().toLowerCase();
    const notes = [...$('reading').querySelectorAll('a')];
    for (const note of notes) note.hidden = !(note.textContent + ' ' + note.dataset.tags).toLowerCase().includes(term);
    $('empty').hidden = notes.some(note => !note.hidden);
  };
  $('print').onclick = () => {directory.close(); window.print()};
  $('next').onclick = () => go(current + 1);
  $('prev').onclick = () => go(current - 1);
  window.addEventListener('keydown', e => {
    if (directory.open || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (e.key === ' ' && e.target.closest('button,a')) return;
    const actions = {
      ArrowDown: current + 1, ArrowRight: current + 1, PageDown: current + 1,
      ' ': current + (e.shiftKey ? -1 : 1), ArrowUp: current - 1,
      ArrowLeft: current - 1, PageUp: current - 1, Home: 0, End: screens.length - 1
    };
    const index = /^[1-6]$/.test(e.key) ? Number(e.key)-1 : actions[e.key];
    if (!Number.isInteger(index)) return;
    e.preventDefault();
    go(index);
  });
  window.addEventListener('hashchange', followLink);
  if (location.hash === '#notes') menu(true);
  const start = screens.findIndex(s => '#' + s.id === location.hash);
  go(Math.max(0,start),false);
}

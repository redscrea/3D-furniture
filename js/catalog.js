/* Portada: catálogo de muebles con buscador. */
import { T } from './i18n.js';
import { initialLang, saveLang } from './lang.js';
import { MODELS, CATS, SECTIONS, FAMILIES, groupFamilies, findModel, thumbOf, sizeLabel } from '../models/index.js';
import { catalogIndex, search } from './search.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);

let lang = initialLang();
const L = () => T[lang];
const url = new URL(location.href);
let query = url.searchParams.get('q') || '';
let cat = CATS.includes(url.searchParams.get('cat')) ? url.searchParams.get('cat') : '';

const index = catalogIndex(MODELS);

const ICON_PLACEHOLDER = {
  shelf: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 9h16M4 15h16M12 3v18"/>',
  desk: '<path d="M3 9h18M5 9v11M19 9v11M13 9v6h6"/>',
  table: '<path d="M3 9h18M6 9v11M18 9v11"/>',
  wardrobe: '<rect x="5" y="2" width="14" height="20" rx="1"/><path d="M5 16h14M12 2v14M10 8v3M14 8v3M10 19h4"/>',
  drawers: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 9.3h16M4 14.6h16M11 6.7h2M11 12h2M11 17.3h2"/>',
  bed: '<path d="M3 5v15M21 12v8M3 17h18M3 12h18"/><path d="M5 12V9.5h6V12"/>',
  chair: '<path d="M7 3v18M7 13h10v8M7 6h1M7 3h0"/><path d="M7 13l10 0"/>'
};
const placeholder = c => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PLACEHOLDER[c] || ICON_PLACEHOLDER.shelf}</svg>`;

const guideUrl = m => `montaje.html?m=${encodeURIComponent(m.id)}&lang=${lang}`;
const thumb = (m, tag) => `<div class="thumb" data-cat="${m.cats[0]}"><img alt="" width="720" height="540" loading="lazy" decoding="async" data-src="${esc(thumbOf(m))}">${tag}</div>`;

/** Ficha de un mueble. h: nivel del título (h3 dentro de una sección, h2 en una lista seguida). */
function card(m, h) {
  const l = L();
  const meta = [fill(l.cat.steps, { n: m.steps })];
  if (m.articles > 1) meta.push(fill(l.cat.articles, { n: m.articles }));
  const tag = m.articles > 1 ? `<span class="tag">${esc(l.cat.combo)}</span>` : `<span class="tag soft">${esc(l.catOne[m.cats[0]])}</span>`;
  return `<li><a class="mcard" href="${guideUrl(m)}" data-id="${esc(m.id)}">
    ${thumb(m, tag)}
    <div class="info">
      <${h} class="name">${esc(m.name)}</${h}>
      <p class="sub">${esc(m.sub[lang])}</p>
      <p class="meta"><span class="size">${esc(sizeLabel(m))}</span>${meta.map(x => `<span>${esc(x)}</span>`).join('')}</p>
    </div>
    <span class="go" aria-hidden="true">${esc(l.cat.open)}</span>
  </a></li>`;
}

/** Ficha de una familia: un solo mueble con varios tamaños, cada uno con su enlace. */
function familyCard({ family, items }, h) {
  const l = L(), f = FAMILIES[family];
  const cover = findModel(f.cover);
  return `<li class="wide"><div class="mcard family" data-family="${esc(family)}">
    ${thumb(cover, `<span class="tag soft">${esc(l.catOne[cover.cats[0]])}</span>`)}
    <div class="info">
      <${h} class="name">${esc(f.name)}</${h}>
      <p class="sub">${esc(fill(l.cat.pickSize, { n: items.length }))}</p>
      <ul class="sizes">${items.map(m => `<li><a href="${guideUrl(m)}" data-id="${esc(m.id)}" aria-label="${esc(`${m.name} ${m.variant}, ${sizeLabel(m)}`)}"><b>${esc(m.variant)}</b> <span>${esc(sizeLabel(m))}</span></a></li>`).join('')}</ul>
    </div>
  </div></li>`;
}

const cards = (list, h) => `<ul class="grid">${groupFamilies(list).map(x => x.items ? familyCard(x, h) : card(x, h)).join('')}</ul>`;

/** Portada sin búsqueda ni filtro: una sección por zona. Con búsqueda o filtro: una sola lista. */
function sectionsHtml(list) {
  return SECTIONS.map(s => ({ s, items: list.filter(m => s.cats.includes(m.cats[0])) })).filter(x => x.items.length)
    .map(({ s, items }) => `<section class="group" aria-labelledby="sec-${s.id}"><h2 id="sec-${s.id}">${esc(L().sections[s.id])}</h2>${cards(items, 'h3')}</section>`).join('');
}

function render() {
  const l = L();
  const { results, partial } = search(index, query);
  const list = results.filter(m => !cat || m.cats.includes(cat));
  const grid = $('grid');
  grid.innerHTML = !list.length ? '' : query.trim() || cat ? cards(list, 'h2') : sectionsHtml(list);
  // Miniaturas: si falta la imagen, se ve un dibujo sencillo del tipo de mueble.
  grid.querySelectorAll('img[data-src]').forEach(img => {
    img.addEventListener('error', () => { const box = img.parentElement; img.remove(); box.insertAdjacentHTML('afterbegin', placeholder(box.dataset.cat)); }, { once: true });
    img.src = img.dataset.src;
  });
  const q = query.trim();
  $('count').textContent = !list.length ? '' : partial ? fill(l.cat.partial, { q })
    : q ? fill(list.length === 1 ? l.cat.found1 : l.cat.found, { n: list.length, q })
    : fill(list.length === 1 ? l.cat.count1 : l.cat.count, { n: list.length });
  $('empty').hidden = list.length > 0;
  if (!list.length) {
    $('emptyTitle').textContent = fill(l.cat.noneTitle, { q });
    $('emptyText').textContent = l.cat.noneText;
  }
  // Filtros con el número de muebles de cada tipo (según la búsqueda actual).
  const counts = Object.fromEntries(CATS.map(c => [c, results.filter(m => m.cats.includes(c)).length]));
  $('cats').innerHTML = [['', l.cat.all, results.length], ...CATS.map(c => [c, l.cats[c], counts[c]])]
    .map(([c, label, n]) => `<button type="button" data-cat="${c}" aria-pressed="${c === cat}"${n || c === cat ? '' : ' disabled'}>${esc(label)} <span class="n">${n}</span></button>`).join('');
  syncUrl();
}

function syncUrl() {
  const u = new URL(location.href);
  query.trim() ? u.searchParams.set('q', query.trim()) : u.searchParams.delete('q');
  cat ? u.searchParams.set('cat', cat) : u.searchParams.delete('cat');
  if (u.searchParams.has('lang')) u.searchParams.set('lang', lang);
  if (u.href !== location.href) history.replaceState(null, '', u);
}

function applyLang() {
  const l = L();
  document.documentElement.lang = lang;
  document.title = l.cat.title;
  $('brand').innerHTML = l.brand;
  $('h1').textContent = l.cat.h1;
  $('lead').textContent = l.cat.lead;
  $('qLabel').textContent = l.cat.label;
  $('q').placeholder = l.cat.ph;
  $('q').title = l.cat.slash;
  $('cats').setAttribute('aria-label', l.cat.filters);
  $('showAll').textContent = l.cat.showAll;
  $('soon').textContent = l.cat.soon;
  $('foot').textContent = l.cat.footer;
  $('legalNav').setAttribute('aria-label', l.legalNav);
  document.querySelectorAll('a[data-legal]').forEach(a => { a.textContent = l[a.dataset.i]; a.href = `legal.html?lang=${lang}#${a.dataset.legal}`; });
  $('langs').setAttribute('aria-label', l.langLabel);
  document.querySelectorAll('#langs button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  render();
}

/* =================== Eventos =================== */
const input = $('q');
input.value = query;
let timer = null;
input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => { query = input.value; render(); }, 80); });
$('searchForm').addEventListener('submit', e => {
  e.preventDefault();
  query = input.value; render();
  const first = $('grid').querySelector('.mcard');
  if (!first || !query.trim()) return;
  if (first.matches('a')) location.href = first.href;      // Intro abre el primer resultado…
  else first.querySelector('.sizes a').focus();            // …o, si hay varios tamaños, deja elegir
});
input.addEventListener('keydown', e => { if (e.key === 'Escape' && input.value) { e.preventDefault(); input.value = ''; query = ''; render(); } });
addEventListener('keydown', e => {
  if (e.key === '/' && !e.target.closest('input,textarea,[contenteditable]')) { e.preventDefault(); input.focus(); input.select(); }
});
$('cats').addEventListener('click', e => {
  const b = e.target.closest('button[data-cat]'); if (!b || b.disabled) return;
  cat = b.dataset.cat === cat ? '' : b.dataset.cat; render();
});
$('showAll').addEventListener('click', () => { query = ''; cat = ''; input.value = ''; render(); input.focus(); });
$('langs').addEventListener('click', e => {
  const b = e.target.closest('button[data-lang]'); if (!b) return;
  lang = b.dataset.lang; saveLang(lang); applyLang();
});

applyLang();
if (!matchMedia('(pointer:coarse)').matches && !query) input.focus({ preventScroll: true });

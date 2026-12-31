// Comprueba el catálogo, cada mueble y el buscador, sin navegador.
// Ejecutar con: npm run test:catalogo
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MODELS, CATS, SECTIONS, FAMILIES, MAX_MODELS, groupFamilies, modelUrl, thumbOf } from '../models/index.js';
import { T, LANGS } from '../js/i18n.js';
import { catalogIndex, search, norm } from '../js/search.js';

let fails = 0;
const check = (name, fn) => { try { fn(); console.log('✓', name); } catch (e) { fails++; console.log('✗', name, '\n   ', e.message); } };

/* Un «ctx» de mentira: los modelos solo necesitan crear piezas, no dibujarlas. */
function fakeCtx() {
  const parts = [], assemblies = [];
  const obj = () => ({ add() {}, position: { set() {} }, rotation: {} });
  return {
    parts, assemblies,
    ctx: {
      COL: new Proxy({}, { get: () => '#000' }),
      box: obj, cyl: obj, group: obj, at: obj,
      addPart: p => { parts.push(p); return p; },
      assembly: a => { assemblies.push(a); const g = obj(); g.isAssembly = true; return g; }
    }
  };
}

check('cada mueble tiene un id único', () => {
  const ids = MODELS.map(m => m.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/, `id no válido: ${id}`);
});

check('no hay más muebles que el máximo', () => assert.ok(MODELS.length <= MAX_MODELS, `${MODELS.length} muebles; el máximo es ${MAX_MODELS} (MAX_MODELS en models/index.js)`));
check('portada: cada tipo está en una sola sección y con textos en los 4 idiomas', () => {
  assert.deepEqual(SECTIONS.flatMap(s => s.cats).sort(), [...CATS].sort());
  for (const l of LANGS) {
    for (const s of SECTIONS) assert.ok(T[l].sections[s.id], `${l}: falta sections.${s.id}`);
    for (const c of CATS) assert.ok(T[l].cats[c] && T[l].catOne[c], `${l}: falta el tipo ${c}`);
  }
});
check('portada: los tamaños de una familia van juntos en una ficha', () => {
  const groups = groupFamilies(MODELS), fam = groups.filter(g => g.items);
  assert.deepEqual(fam.map(g => g.family), Object.keys(FAMILIES));
  assert.equal(groups.flatMap(g => g.items || [g]).length, MODELS.length, 'se pierde o se repite algún mueble');
  for (const g of fam) assert.ok(g.items.every(m => m.variant) && MODELS.some(m => m.id === FAMILIES[g.family].cover));
  const two = MODELS.filter(m => m.family).slice(0, 2);
  assert.ok(groupFamilies(two).every((g, i) => g === two[i] && !g.items), 'con pocos resultados se ven sueltos');
});

for (const m of MODELS) {
  const { default: model } = await import(modelUrl(m));
  check(`${m.id}: datos del catálogo`, () => {
    assert.ok(m.cats.length && m.cats.every(c => CATS.includes(c)), 'cats');
    for (const l of LANGS) assert.ok(m.sub[l], `falta sub.${l}`);
    assert.ok(m.size && m.size.w && m.size.h, 'size');
  });
  check(`${m.id}: pasos, textos y piezas`, () => {
    const { ctx, parts, assemblies } = fakeCtx();
    const b = model.build(ctx, m.params || {});
    assert.equal(b.steps.length - 1, m.steps, `el catálogo dice ${m.steps} pasos y el modelo tiene ${b.steps.length - 1}: corrige «steps» en models/index.js`);
    assert.ok(b.ai && b.ai.about, 'falta ai.about');
    for (const l of LANGS) {
      const t = b.texts[l];
      assert.ok(t, `faltan los textos en ${l}`);
      assert.equal(t.steps.length, b.steps.length, `${l}: hay ${t.steps.length} textos para ${b.steps.length} pasos`);
      t.steps.forEach((s, i) => assert.ok(s && s[0] && s[1], `${l}: el paso ${i} no tiene título o texto`));
      assert.ok(t.title && t.footer && t.chips && t.chips.length, `${l}: title, footer o chips`);
      for (const s of b.steps) {
        assert.ok(t.sec[s.sec], `${l}: falta sec.${s.sec}`);
        for (const [, k] of s.hw) assert.ok((t.hw && t.hw[k]) || T[l].hw[k], `${l}: falta el texto del herraje «${k}»`);
        assert.ok(Array.isArray(s.cam) && s.cam.length === 6 && s.cam.every(Number.isFinite), 'cámara no válida');
      }
      for (const p of parts) assert.ok(t.pn[p.key], `${l}: falta el nombre de la pieza «${p.key}»`);
    }
    assert.ok(parts.length > 0, 'no hay piezas');
    for (const p of parts) assert.ok(p.step >= 0 && p.step < b.steps.length && !b.steps[p.step].mode, `la pieza ${p.key} aparece en un paso que no existe o no es de montaje (${p.step})`);
    for (const a of assemblies) {
      const moves = [...(a.via || []).map(v => v.step), a.moveStep];
      assert.ok(moves.every((x, i) => x > (i ? moves[i - 1] : 0) && x < b.steps.length), 'via o moveStep fuera de rango o desordenados');
    }
    if (!fs.existsSync(new URL('../' + thumbOf(m), import.meta.url))) console.log(`   (aviso: falta la miniatura ${thumbOf(m)}; el catálogo mostrará un dibujo genérico)`);
  });
}

const index = catalogIndex(MODELS);
const ids = q => search(index, q).results.map(m => m.id);
check('buscador: normaliza acentos, mayúsculas y medidas', () => {
  assert.equal(norm('INLÄGG'), 'inlagg');
  assert.equal(norm('77 × 147'), '77x147');
  assert.equal(norm('Étagère'), 'etagere');
});
check('buscador: por nombre, con errata', () => {
  assert.ok(ids('kallax').length >= 6);
  assert.deepEqual(ids('kalax'), ids('kallax'));
  assert.ok(ids('lack').includes('lack-mesa-auxiliar'));
});
check('buscador: por medida', () => {
  assert.equal(ids('77x147')[0], 'kallax-2x4');
  assert.equal(ids('147 x 77')[0], 'kallax-2x4');
  assert.equal(ids('kallax 2x2')[0], 'kallax-2x2');
});
check('buscador: por tipo de mueble en cualquier idioma', () => {
  for (const q of ['estantería', 'étagère', 'bookcase', 'boekenkast']) assert.ok(ids(q).includes('kallax-4x4'), q);
  for (const q of ['escritorio', 'desk', 'bureau']) assert.equal(ids(q)[0], 'kallax-escritorio', q);
  for (const q of ['mesa', 'side table', 'bijzettafel']) assert.equal(ids(q)[0], 'lack-mesa-auxiliar', q);
});
check('buscador: armarios', () => {
  for (const q of ['armario', 'ropero', 'wardrobe', 'armoire', 'kledingkast', 'ankarudden', 'ankarrudden', 'puertas correderas', '98x190', '98 x 60 x 190', '506.262.50'])
    assert.equal(ids(q)[0], 'ankarudden-armario', q);
  assert.ok(!ids('armario').some(id => id.startsWith('kallax')), 'armario no debe sacar estanterías');
  assert.ok(ids('kast').includes('kallax-4x4') && ids('kast').includes('ankarudden-armario'), 'kast');
});
check('buscador: muebles nuevos', () => {
  const first = { 'billy-libreria': ['billy', '80x202', 'librería'], 'rast-comoda': ['rast', 'cómoda', 'commode', 'ladekast', '60x59'], 'neiden-cama': ['neiden', 'cama', 'lit', 'bed', '90x200'],
    'pinntorp-silla': ['pinntorp', 'silla', 'chaise', 'stoel', 'chair'], 'lack-mueble-tv': ['mueble tv', 'televisión', 'tv bench', '90x36'], 'lagkapten-adils-escritorio': ['lagkapten', 'adils', '120x60'] };
  for (const [id, qs] of Object.entries(first)) for (const q of qs) assert.equal(ids(q)[0], id, q);
});
check('buscador: sin resultados', () => {
  assert.deepEqual(ids('poang'), []);
  assert.equal(ids('').length, MODELS.length);
});

/* Información legal: textos de los enlaces y página legal.html en los 4 idiomas. */
const legal = fs.readFileSync(new URL('../legal.html', import.meta.url), 'utf8');
const articles = Object.fromEntries(legal.split('<article data-lang="').slice(1).map(a => [a.slice(0, 2), a]));
check('legal: textos de los enlaces en los 4 idiomas', () => {
  for (const l of LANGS) for (const k of ['disc', 'discMore', 'legalNav', 'lnLegal', 'lnPrivacy', 'lnCookies', 'lnTerms', 'back']) assert.ok(T[l][k], `${l}: falta ${k}`);
});
check('legal: cada idioma tiene aviso legal, privacidad, cookies y condiciones', () => {
  for (const l of LANGS) {
    assert.ok(articles[l], `legal.html: falta el idioma ${l}`);
    for (const s of ['legal', 'privacy', 'cookies', 'terms']) assert.ok(articles[l].includes(`data-sec="${s}"`), `legal.html (${l}): falta la sección ${s}`);
  }
});
check('la web solo tiene tema oscuro', () => {
  for (const f of ['base.css', 'catalog.css', 'styles.css', 'legal.css']) assert.ok(!/prefers-color-scheme|data-theme|color-scheme:\s*light/.test(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8')), `${f}: tiene estilos de tema claro`);
  for (const f of ['index.html', 'montaje.html', 'legal.html']) assert.ok(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8').includes('<meta name="color-scheme" content="dark">'), `${f}: falta <meta name="color-scheme" content="dark">`);
});
check('legal: los nombres de producto del catálogo aparecen en la frase de marcas', () => {
  const names = [...new Set(MODELS.flatMap(m => m.name.split('+').map(n => n.trim())))];
  for (const l of LANGS) for (const n of names) assert.ok(articles[l].includes(n), `legal.html (${l}): añade «${n}» a la lista de marcas`);
});
check('legal: el email de contacto está puesto', () => assert.ok(!legal.includes('{{') && /mailto:[^"\s@]+@[^"\s@]+\.[a-z]+"/.test(legal), 'legal.html: falta el email de contacto'));

if (fails) { console.log(`\n${fails} comprobación(es) fallida(s)`); process.exit(1); }
console.log('\nTodo bien.');

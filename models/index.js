/* Catálogo de muebles.
   Cada entrada dice qué archivo de models/ dibuja el mueble y cómo aparece en el buscador.
   Para añadir un mueble, mira «Cómo añadir un mueble» en el README.

   Campos:
   - id        identificador para la dirección: montaje.html?m=<id>
   - file      archivo del modelo (relativo a esta carpeta)
   - params    datos que se pasan al modelo (opcional)
   - cats      tipos de mueble: 'shelf' (estantería), 'desk' (escritorio), 'table' (mesa), 'wardrobe' (armario),
               'drawers' (cómoda), 'bed' (cama), 'chair' (silla). El primero es el principal y decide la sección de la portada.
   - family    si es un tamaño más de un mueble que ya está (ver FAMILIES), la portada los junta en una sola ficha
   - variant   cómo se llama ese tamaño dentro de la familia (por ejemplo «2 × 4»)
   - name      nombre o nombres de producto, tal cual (no se traducen)
   - sub       descripción corta en cada idioma
   - size      medidas en cm (ancho w, alto h, fondo d)
   - label     medida que se muestra (opcional; por defecto «ancho × alto cm»)
   - steps     número de pasos (sin contar la vista previa); la prueba test/catalogo.test.js lo comprueba
   - articles  cuántos productos se combinan
   - kw        palabras extra para el buscador (medidas, números de manual, sinónimos…)
   - thumb     miniatura (por defecto img/miniaturas/<id>.webp) */

const kallax = (cols, rows, w, h, kw = []) => ({
  id: `kallax-${cols}x${rows}`,
  family: 'kallax',
  variant: `${cols} × ${rows}`,
  file: './kallax.js',
  params: { cols, rows, w, h },
  cats: ['shelf'],
  name: 'KALLAX',
  sub: {
    es: `Estantería de ${cols} × ${rows} cubos`,
    en: `Shelving unit, ${cols} × ${rows} compartments`,
    fr: `Étagère de ${cols} × ${rows} cases`,
    nl: `Open kast met ${cols} × ${rows} vakken`
  },
  size: { w, h, d: 39 },
  steps: cols === 1 ? 8 : rows + 7,
  articles: 1,
  kw: [`${cols}x${rows}`, `${w}x${h}`, `${w}x39x${h}`, ...kw]
});

export const MODELS = [
  kallax(2, 2, 77, 77),
  kallax(1, 4, 42, 147, ['4x1', '147x42']),
  kallax(2, 4, 77, 147, ['4x2', '147x77']),
  kallax(3, 4, 112, 147, ['4x3', '147x112']),
  kallax(4, 4, 147, 147),
  kallax(5, 5, 182, 182),
  {
    id: 'kallax-escritorio',
    file: './kallax-escritorio.js',
    cats: ['desk', 'shelf'],
    name: 'KALLAX + INLÄGG + OLOV',
    sub: {
      es: 'Estantería 5 × 5 con escritorio enganchado',
      en: '5 × 5 shelving unit with a hooked-on desk',
      fr: 'Étagère 5 × 5 avec bureau accroché',
      nl: 'Open kast 5 × 5 met vastgehaakt bureau'
    },
    size: { w: 182, h: 182, d: 39 },
    steps: 19,
    articles: 3,
    kw: ['5x5', '182x182', 'INLÄGG', 'OLOV', 'pata regulable', 'adjustable leg', 'pied réglable', 'verstelbare poot',
         'AA-2730792', 'AA-2292955', 'AA-837959']
  },
  {
    id: 'lack-mesa-auxiliar',
    file: './lack.js',
    cats: ['table'],
    name: 'LACK',
    sub: {
      es: 'Mesa auxiliar, sin herramientas',
      en: 'Side table, no tools needed',
      fr: 'Table d’appoint, sans outils',
      nl: 'Bijzettafel, zonder gereedschap'
    },
    size: { w: 55, h: 45, d: 55 },
    label: '55 × 55 cm',
    steps: 6,
    articles: 1,
    kw: ['55x55', 'sin herramientas', 'no tools', 'sans outils', 'zonder gereedschap', 'mesita de noche', 'bedside', 'nachtkastje']
  },
  {
    id: 'ankarudden-armario',
    file: './ankarudden.js',
    cats: ['wardrobe'],
    name: 'ANKARUDDEN',
    sub: {
      es: 'Armario de puertas correderas con 2 cajones',
      en: 'Wardrobe with sliding doors and 2 drawers',
      fr: 'Armoire à portes coulissantes et 2 tiroirs',
      nl: 'Kledingkast met schuifdeuren en 2 lades'
    },
    size: { w: 98, h: 190, d: 60 },
    label: '98 × 60 × 190 cm',
    steps: 23,
    articles: 1,
    kw: ['98x190', '190x98', '98x60', 'AA-2615997', '506.262.50', '50626250',
         'puertas correderas', 'sliding doors', 'portes coulissantes', 'schuifdeuren', 'schuifdeurkast',
         'cajones', 'drawers', 'tiroirs', 'lades', 'efecto roble', 'oak effect', 'effet chêne', 'eikenpatroon']
  },
  {
    id: 'billy-libreria',
    file: './billy.js',
    cats: ['shelf'],
    name: 'BILLY',
    sub: { es: 'Librería alta con 5 baldas', en: 'Tall bookcase with 5 shelves', fr: 'Bibliothèque haute à 5 tablettes', nl: 'Hoge boekenkast met 5 planken' },
    size: { w: 80, h: 202, d: 28 },
    label: '80 × 28 × 202 cm',
    steps: 12,
    articles: 1,
    kw: ['80x202', '202x80', '80x28', 'AA-1823127', '002.638.50', '00263850', 'libros', 'books', 'livres', 'boeken']
  },
  {
    id: 'lagkapten-adils-escritorio',
    file: './lagkapten.js',
    cats: ['desk'],
    name: 'LAGKAPTEN + ADILS',
    sub: { es: 'Escritorio sencillo de tablero y 4 patas', en: 'Simple desk: tabletop and 4 legs', fr: 'Bureau simple : plateau et 4 pieds', nl: 'Eenvoudig bureau: blad en 4 poten' },
    size: { w: 120, h: 73, d: 60 },
    label: '120 × 60 cm',
    steps: 7,
    articles: 2,
    kw: ['60x120', '120x73', 'AA-844478', '294.167.58', '104.606.66', '902.179.72', 'LINNMON', 'tablero', 'patas', 'tabletop', 'legs', 'plateau', 'pieds', 'tafelblad', 'poten']
  },
  {
    id: 'lack-mueble-tv',
    file: './lack-tv.js',
    cats: ['table'],
    name: 'LACK',
    sub: { es: 'Mueble de TV con balda', en: 'TV bench with shelf', fr: 'Banc TV avec tablette', nl: 'Tv-meubel met plank' },
    size: { w: 90, h: 45, d: 36 },
    label: '90 × 36 × 45 cm',
    steps: 9,
    articles: 1,
    kw: ['90x36', '90x45', '90x26', 'AA-837205', '006.255.21', '00625521', 'televisión', 'televisor', 'mueble tele', 'salón', 'television', 'tv stand', 'tv unit', 'meuble télé', 'meuble TV', 'televisie', 'tvmeubel']
  },
  {
    id: 'rast-comoda',
    file: './rast.js',
    cats: ['drawers'],
    name: 'RAST',
    sub: { es: 'Cómoda de pino con 3 cajones', en: 'Pine chest of 3 drawers', fr: 'Commode en pin à 3 tiroirs', nl: 'Grenen ladekast met 3 lades' },
    size: { w: 60, h: 59, d: 35 },
    label: '60 × 35 × 59 cm',
    steps: 13,
    articles: 1,
    kw: ['60x59', '60x35', 'AA-2551057', '206.098.60', '20609860', 'pino', 'pine', 'pin', 'grenen', 'mesita de noche', 'bedside', 'chevet', 'nachtkastje']
  },
  {
    id: 'neiden-cama',
    file: './neiden.js',
    cats: ['bed'],
    name: 'NEIDEN',
    sub: { es: 'Cama individual de pino', en: 'Single bed frame in pine', fr: 'Lit une personne en pin', nl: 'Eenpersoonsbed van grenen' },
    size: { w: 94, h: 65, d: 205 },
    label: '90 × 200 cm',
    steps: 9,
    articles: 1,
    kw: ['94x205', 'AA-2044866', '403.952.45', '40395245', 'pino', 'pine', 'pin', 'grenen', 'cama individual', 'single bed', 'lit simple', 'eenpersoonsbed', 'somier', 'colchón']
  },
  {
    id: 'pinntorp-silla',
    file: './pinntorp.js',
    cats: ['chair'],
    name: 'PINNTORP',
    sub: { es: 'Silla de comedor de pino', en: 'Dining chair in pine', fr: 'Chaise de salle à manger en pin', nl: 'Grenen eetkamerstoel' },
    size: { w: 42, h: 90, d: 49 },
    label: '42 × 49 × 90 cm',
    steps: 9,
    articles: 1,
    kw: ['42x90', '42x49', 'AA-2423708', '005.904.80', '00590480', 'STEFAN', 'pino', 'pine', 'pin', 'grenen', 'comedor', 'dining', 'cocina', 'kitchen']
  }
];

export const MAX_MODELS = 15;   // por ahora, como mucho 15 muebles (la prueba lo comprueba)

export const CATS = ['shelf', 'desk', 'table', 'wardrobe', 'drawers', 'bed', 'chair'];

/* Secciones de la portada. Cada mueble sale una vez, en la sección de su tipo principal. */
export const SECTIONS = [
  { id: 'shelves', cats: ['shelf'] },
  { id: 'tables', cats: ['desk', 'table'] },
  { id: 'storage', cats: ['wardrobe', 'drawers'] },
  { id: 'bedsChairs', cats: ['bed', 'chair'] }
];

/* Muebles con varios tamaños. cover: el tamaño que sale en la foto. */
export const FAMILIES = { kallax: { name: 'KALLAX', cover: 'kallax-4x4' } };
const FAMILY_MIN = 3;   // con menos tamaños en la lista, se ven como fichas sueltas

/** Junta los tamaños de una misma familia en { family, items } (solo las fichas de familia tienen «items»), en el lugar del primero y ordenados como en el catálogo. */
export function groupFamilies(list) {
  const out = [], done = new Set();
  for (const m of list) {
    const items = m.family ? MODELS.filter(x => x.family === m.family && list.includes(x)) : [];
    if (items.length < FAMILY_MIN) { out.push(m); continue; }
    if (!done.has(m.family)) { done.add(m.family); out.push({ family: m.family, items }); }
  }
  return out;
}

export const findModel = id => MODELS.find(m => m.id === id) || null;
export const thumbOf = m => m.thumb || `img/miniaturas/${m.id}.webp`;
export const sizeLabel = m => m.label || `${m.size.w} × ${m.size.h} cm`;
export const modelUrl = m => new URL(m.file, import.meta.url).href;

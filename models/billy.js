/* BILLY librería 80 × 28 × 202 cm. Resume el manual AA-1823127-9 (14 pasos); cada paso dice cuáles cubre.
   Como en el manual, se monta sobre un lateral, se gira boca abajo para clavar la trasera y se pone de pie.
   Grosor de los tableros y altura de las baldas aproximados (ver «Antes de lanzar» en el README). */
import { ICONS, HW, footer } from './comun.js';

const W = 80, H = 202, D = 28, T = 1.8, XI = W / 2 - T;
const PLINTH = 5, FIXED = 99, LOOSE = [36, 67, 132, 165];
const MANUAL = 'AA-1823127-9';

export default {
  build({ addPart, assembly, box, cyl, group, COL }) {
    const FULL = [205, 175, 385, 0, 98, 14], SIDE = [80, 150, 385, 0, 30, 90], DOWN = [210, 230, 430, 0, 10, 160];
    const steps = [
      { sec: 'preview', mode: 'final', cam: FULL, hw: [['personas', 'people', 2], ['destornillador', 'screwdrivers'], ['martillo', 'hammer'], ['lapiz', 'pencilRuler'], ['taladro', 'drill']] },
      { sec: 'before', mode: 'explode', cam: [300, 230, 500, 0, 100, 40], hw: [['separador', 'sides', 2], ['panel', 'boards', 3], ['panel', 'plinth', 1], ['tablero', 'back', 1], ['panel', 'shelves', 4], ['escuadra', 'brackets', 2]] },
      { sec: 'frame', cam: SIDE, hw: [['carton', 'cardboardFloor'], ['separador', 'sides', 2], ['tornillo', 'camBolts', 12], ['destornillador', 'screwdriver']] },
      { sec: 'frame', cam: SIDE, hw: [['espiga', 'dowels', 16], ['panel', 'plinth', 1], ['panel', 'boards', 2], ['excentrica', 'cams', 4]] },
      { sec: 'frame', cam: SIDE, hw: [['panel', 'topPanel', 1], ['excentrica', 'cams', 2]] },
      { sec: 'frame', cam: [80, 200, 390, 0, 36, 90], hw: [['separador', 'side', 1], ['excentrica', 'cams', 6]] },
      { sec: 'back', cam: DOWN, hw: [['personas', 'people', 2], ['lapiz', 'pencil']] },
      { sec: 'back', cam: DOWN, hw: [['tablero', 'back', 1], ['clavo', 'nails', 18], ['martillo', 'hammer'], ['lapiz', 'pencilRuler']] },
      { sec: 'wall', cam: [220, 190, 400, 0, 90, 60], hw: [['personas', 'people', 2]] },
      { sec: 'wall', cam: [95, 250, 165, 0, 190, 5], hw: [['escuadra', 'brackets', 2], ['tornillo', 'screws', 2], ['arandela', 'washers', 4], ['taladro', 'drill'], ['tornillo', 'wallScrews']] },
      { sec: 'shelves', cam: [70, 130, 240, 0, 98, 14], hw: [['soporte', 'pegs', 16]] },
      { sec: 'shelves', cam: [150, 165, 365, 0, 98, 14], hw: [['panel', 'shelves', 4]] },
      { sec: 'done', mode: 'final', cam: FULL, hw: [] }
    ];

    const body = assembly({
      staged: { p: [H / 2, W / 2, 75], r: [0, 0, Math.PI / 2] },
      via: [{ step: 6, p: [0, D, 60], r: [Math.PI / 2, 0, 0] }],
      final: { p: [0, 0, 0] }, moveStep: 8, arc: 35
    });
    const P = (key, obj, step, o = {}) => addPart({ key, obj, step, parent: body, ...o });
    P('sideL', box([-W / 2, 0, 0], [-XI, H, D], COL.wood), 2, { enter: [-20, 0, 0], explode: [-32, 0, 40] });
    const yBolt = [PLINTH + .9, FIXED - .9, H - .9];
    const bolts = s => group(...yBolt.flatMap(y => [6, 22].map(z => cyl(.45, 3, COL.metal, [s * (XI - 1.2), y, z], 'x', true))));
    P('bolts', bolts(-1), 2, { sub: 3, enter: [16, 0, 0], explode: [-26, 0, 40] });
    P('plinth', box([-XI, 0, 24.6], [XI, PLINTH, 26.4], COL.wood), 3, { enter: [40, 0, 0], explode: [0, -4, 62] });
    P('bottom', box([-XI, PLINTH, .6], [XI, PLINTH + T, D], COL.wood), 3, { sub: 1.5, enter: [40, 0, 0], explode: [0, 4, 40] });
    P('fixed', box([-XI, FIXED - T, .6], [XI, FIXED, D], COL.wood), 3, { sub: 3, enter: [40, 0, 0], explode: [0, 0, 40] });
    P('top', box([-XI, H - T, .6], [XI, H, D], COL.wood), 4, { enter: [40, 0, 0], explode: [0, 16, 40] });
    P('sideR', box([XI, 0, 0], [W / 2, H, D], COL.wood), 5, { enter: [45, 0, 0], explode: [32, 0, 40] });
    P('bolts', bolts(1), 5, { enter: [45, 0, 0], explode: [26, 0, 40] });
    P('back', box([-XI - .6, PLINTH + .4, .1], [XI + .6, H - .4, .5], '#ddd3bf'), 7, { enter: [0, -120, 0], explode: [0, 0, 0] });
    const xs = [-32, -19, -6, 6, 19, 32];
    P('nails', group(...[PLINTH + 1, FIXED - .9, H - 1].flatMap(y => xs.map(x => cyl(.45, .5, COL.dark, [x, y, -.1], 'z', true)))), 7, { sub: 4, enter: [0, 0, -14], explode: [0, 0, -.2] });

    [-30, 30].forEach((x, i) => {
      addPart({ key: 'bracket', step: 9, sub: i * 1.5, enter: [0, 14, 0], explode: [0, 34, 40], obj: group(
        box([x - 1.5, H, -1.5], [x + 1.5, H + .3, 9], COL.metal, { metal: true, edges: false }),
        box([x - 1.5, H, -1.5], [x + 1.5, H + 6, -1.2], COL.metal, { metal: true, edges: false }),
        cyl(.7, .5, COL.dark, [x, H + .5, 5], 'y', true)) });
      addPart({ key: 'wallScrew', step: 9, sub: 3 + i, enter: [0, 0, 14], explode: [0, 34, 46], obj: cyl(.7, .6, COL.dark, [x, H + 4, -.9], 'z', true) });
    });
    LOOSE.forEach((y, i) => {
      addPart({ key: 'pegs', step: 10, sub: i, enter: [0, 0, 16], explode: [0, 0, 74], obj: group(...[-1, 1].flatMap(s => [5, 22].map(z => box([s < 0 ? -XI : XI - 1.6, y - T - .7, z - .6], [s < 0 ? -XI + 1.6 : XI, y - T, z + .6], COL.dark, { edges: false })))) });
      addPart({ key: 'shelf', n: i + 1, step: 11, sub: i * 1.5, enter: [0, 0, 45], explode: [0, 0, 74], obj: box([-XI + .15, y - T, 1], [XI - .15, y, D - .8], COL.wood) });
    });

    return {
      steps, texts: TEXTS, icons: ICONS, bounds: { w: W, h: H, d: D },
      ai: {
        about: `- BILLY bookcase 80×28×202 cm (W×D×H), paper manual ${MANUAL} (14 steps).
- Parts: 2 side panels, bottom, fixed middle shelf, top panel, plinth, folded back panel, 4 adjustable shelves.
- Fittings in the manual: 12 cam bolts, 16 dowels, 18 nails, 12 cam locks, 16 shelf pegs, 2 screws, 4 washers, 2 wall brackets.
- Tools in the manual: flat and Phillips screwdrivers, pencil, hammer, ruler.`,
        notes: [
          'This guide groups the manual’s steps. Newer or other BILLY versions can use different fittings for the back panel; if the person’s paper manual differs, the manual is right.',
          'Safety: always fix it to the wall with the included brackets. Wall screws and plugs are not included and depend on the wall. Two people are recommended for turning it and standing it up. Max. load 30 kg per shelf.'
        ]
      }
    };
  }
};

const TEXTS = {
  es: {
    title: 'BILLY librería · Montaje 3D', chips: [['BILLY', 'librería 80 × 28 × 202 cm']], footer: footer('es', MANUAL),
    sec: { preview: 'Vista previa', before: 'Antes de empezar', frame: 'Estructura', back: 'Trasera', wall: 'De pie y a la pared', shelves: 'Baldas', done: 'Terminado' },
    pn: { sideL: 'Lateral izquierdo', sideR: 'Lateral derecho', bolts: 'Pernos', plinth: 'Zócalo', bottom: 'Panel inferior', fixed: 'Balda fija', top: 'Panel superior', back: 'Trasera', nails: 'Clavos', bracket: 'Escuadra de pared', wallScrew: 'Tornillo de pared', pegs: 'Soportes de balda', shelf: 'Balda regulable {n}' },
    hw: { ...HW.es, boards: 'Paneles inferior, central y superior', plinth: 'Zócalo', shelves: 'Baldas regulables', pegs: 'Soportes de balda' },
    steps: [
      ['Así quedará', 'Una librería BILLY de 80 cm de ancho y 202 cm de alto, con una balda fija y cuatro regulables.', 'Toca cualquier pieza para ver su nombre. Si algo no queda claro, pregunta a la IA.'],
      ['Revisa las piezas', 'Comprueba que tienes los 2 laterales, los paneles inferior, central y superior, el zócalo, la trasera plegada, las 4 baldas y la bolsa de herrajes.'],
      ['Pernos en los laterales', 'Pon los laterales en el suelo con los agujeros hacia arriba y enrosca 6 pernos en cada uno, hasta el tope. (Manual: paso 2)', 'Trabaja sobre un cartón para no rayar los tableros.'],
      ['Zócalo, base y balda fija', 'Mete 2 espigas en cada extremo de los cuatro paneles. Coloca el zócalo, el panel inferior y la balda fija de pie sobre un lateral y aprieta las tuercas excéntricas de la base y de la balda. (Manual: pasos 1, 3 y 4)', 'Fíjate en el dibujo del manual para que el canto acabado quede delante.'],
      ['Panel superior', 'Encaja el panel superior en el otro extremo y aprieta sus 2 tuercas excéntricas. (Manual: paso 5)'],
      ['El otro lateral', 'Baja el segundo lateral sobre los paneles, haciendo coincidir pernos y espigas, y aprieta las 6 tuercas que quedan. (Manual: pasos 6 y 7)', 'Si no baja del todo, revisa que ninguna espiga esté torcida antes de hacer fuerza.'],
      ['Gírala boca abajo', 'Entre dos personas, gira el mueble para que la parte de delante quede contra el suelo. Marca con lápiz en los cantos traseros a qué altura está la balda fija. (Manual: paso 8)'],
      ['Clava la trasera', 'Despliega la trasera y deslízala por las ranuras. Une las marcas con una línea y pon los 18 clavos: arriba, abajo y sobre la línea de la balda fija. (Manual: pasos 9 a 11)', 'La trasera es lo que mantiene el mueble a escuadra: comprueba que asienta bien antes de clavar.'],
      ['Ponla de pie', 'Levántala entre dos personas y colócala en su sitio, contra la pared. (Manual: paso 12)', null, 'Aún no está fijada: no la sueltes ni la cargues.'],
      ['Fíjala a la pared', 'Atornilla las 2 escuadras encima del panel superior y después a la pared, con tornillos y tacos adecuados para tu tipo de pared. (Manual: paso 12)', 'Los tornillos y tacos de pared no vienen en la caja.', 'Un mueble alto puede volcar y causar heridas graves. No te saltes este paso.'],
      ['Soportes de las baldas', 'Elige la altura de cada balda y pon 4 soportes por balda, todos en la misma fila de agujeros. (Manual: paso 13)'],
      ['Coloca las baldas', 'Mete las 4 baldas y apóyalas sobre sus soportes. (Manual: paso 14)', 'Cada balda aguanta 30 kg como máximo.'],
      ['¡Listo!', 'Tu BILLY está montada. Pon los libros más pesados abajo.']
    ]
  },
  en: {
    title: 'BILLY bookcase · Assembly 3D', chips: [['BILLY', 'bookcase 80 × 28 × 202 cm']], footer: footer('en', MANUAL),
    sec: { preview: 'Preview', before: 'Before you start', frame: 'Frame', back: 'Back panel', wall: 'Standing and fixed to the wall', shelves: 'Shelves', done: 'Finished' },
    pn: { sideL: 'Left side panel', sideR: 'Right side panel', bolts: 'Cam bolts', plinth: 'Plinth', bottom: 'Bottom panel', fixed: 'Fixed shelf', top: 'Top panel', back: 'Back panel', nails: 'Nails', bracket: 'Wall bracket', wallScrew: 'Wall screw', pegs: 'Shelf pegs', shelf: 'Adjustable shelf {n}' },
    hw: { ...HW.en, boards: 'Bottom, middle and top panels', plinth: 'Plinth', shelves: 'Adjustable shelves', pegs: 'Shelf pegs' },
    steps: [
      ['Here’s the result', 'A BILLY bookcase, 80 cm wide and 202 cm high, with one fixed shelf and four adjustable ones.', 'Tap any part to see its name. If something isn’t clear, ask the AI.'],
      ['Check the parts', 'Make sure you have the 2 side panels, the bottom, middle and top panels, the plinth, the folded back panel, the 4 shelves and the bag of fittings.'],
      ['Cam bolts in the sides', 'Lay the side panels on the floor with the holes facing up and screw 6 cam bolts into each one, all the way in. (Manual: step 2)', 'Work on a piece of cardboard so you don’t scratch the panels.'],
      ['Plinth, bottom and fixed shelf', 'Push 2 dowels into each end of the four panels. Stand the plinth, bottom panel and fixed shelf on one side panel and tighten the cam locks of the bottom and the shelf. (Manual: steps 1, 3 and 4)', 'Check the drawing in the manual so that the finished edge faces the front.'],
      ['Top panel', 'Fit the top panel at the other end and tighten its 2 cam locks. (Manual: step 5)'],
      ['The other side', 'Lower the second side panel onto the boards, lining up bolts and dowels, and tighten the 6 remaining cam locks. (Manual: steps 6 and 7)', 'If it won’t go all the way down, check that no dowel is crooked before you push harder.'],
      ['Turn it face down', 'With two people, turn the bookcase so its front rests on the floor. Mark the height of the fixed shelf on the back edges with a pencil. (Manual: step 8)'],
      ['Nail the back panel', 'Unfold the back panel and slide it into the grooves. Join your marks with a line and hammer in the 18 nails: top, bottom and along the line of the fixed shelf. (Manual: steps 9 to 11)', 'The back panel keeps the bookcase square: check that it sits properly before nailing.'],
      ['Stand it up', 'Lift it with two people and put it in place against the wall. (Manual: step 12)', null, 'It isn’t fixed yet: don’t let go of it or load it.'],
      ['Fix it to the wall', 'Screw the 2 brackets to the top panel and then to the wall, using screws and plugs that suit your wall. (Manual: step 12)', 'Wall screws and plugs are not in the box.', 'Tall furniture can tip over and cause serious injury. Don’t skip this step.'],
      ['Shelf pegs', 'Choose the height of each shelf and fit 4 pegs per shelf, all in the same row of holes. (Manual: step 13)'],
      ['Put in the shelves', 'Slide in the 4 shelves and rest them on their pegs. (Manual: step 14)', 'Each shelf holds 30 kg at most.'],
      ['Done!', 'Your BILLY is assembled. Put the heaviest books at the bottom.']
    ]
  },
  fr: {
    title: 'BILLY bibliothèque · Montage 3D', chips: [['BILLY', 'bibliothèque 80 × 28 × 202 cm']], footer: footer('fr', MANUAL),
    sec: { preview: 'Aperçu', before: 'Avant de commencer', frame: 'Structure', back: 'Panneau arrière', wall: 'Debout et fixée au mur', shelves: 'Tablettes', done: 'Terminé' },
    pn: { sideL: 'Panneau latéral gauche', sideR: 'Panneau latéral droit', bolts: 'Vis d’assemblage', plinth: 'Plinthe', bottom: 'Panneau inférieur', fixed: 'Tablette fixe', top: 'Panneau supérieur', back: 'Panneau arrière', nails: 'Clous', bracket: 'Équerre murale', wallScrew: 'Vis murale', pegs: 'Taquets', shelf: 'Tablette réglable {n}' },
    hw: { ...HW.fr, boards: 'Panneaux inférieur, central et supérieur', plinth: 'Plinthe', shelves: 'Tablettes réglables', pegs: 'Taquets' },
    steps: [
      ['Voici le résultat', 'Une bibliothèque BILLY de 80 cm de large et 202 cm de haut, avec une tablette fixe et quatre réglables.', 'Touchez une pièce pour voir son nom. Si quelque chose n’est pas clair, demandez à l’IA.'],
      ['Vérifiez les pièces', 'Vérifiez que vous avez les 2 panneaux latéraux, les panneaux inférieur, central et supérieur, la plinthe, le panneau arrière plié, les 4 tablettes et le sachet de quincaillerie.'],
      ['Vis dans les côtés', 'Posez les panneaux latéraux au sol, trous vers le haut, et vissez à fond 6 vis d’assemblage dans chacun. (Notice : étape 2)', 'Travaillez sur un carton pour ne pas rayer les panneaux.'],
      ['Plinthe, base et tablette fixe', 'Enfoncez 2 tourillons à chaque extrémité des quatre panneaux. Dressez la plinthe, le panneau inférieur et la tablette fixe sur un côté, puis serrez les écrous excentriques de la base et de la tablette. (Notice : étapes 1, 3 et 4)', 'Regardez le dessin de la notice pour que le chant fini soit à l’avant.'],
      ['Panneau supérieur', 'Emboîtez le panneau supérieur à l’autre extrémité et serrez ses 2 écrous excentriques. (Notice : étape 5)'],
      ['L’autre côté', 'Abaissez le second côté sur les panneaux en alignant vis et tourillons, puis serrez les 6 écrous restants. (Notice : étapes 6 et 7)', 'S’il ne descend pas complètement, vérifiez qu’aucun tourillon n’est de travers avant de forcer.'],
      ['Couchez-la sur l’avant', 'À deux, tournez le meuble pour que l’avant repose au sol. Marquez au crayon la hauteur de la tablette fixe sur les chants arrière. (Notice : étape 8)'],
      ['Clouez le panneau arrière', 'Dépliez le panneau arrière et glissez-le dans les rainures. Reliez les repères par une ligne et plantez les 18 clous : en haut, en bas et sur la ligne de la tablette fixe. (Notice : étapes 9 à 11)', 'C’est le panneau arrière qui garde le meuble d’équerre : vérifiez qu’il est bien en place avant de clouer.'],
      ['Mettez-la debout', 'Relevez-la à deux et placez-la contre le mur. (Notice : étape 12)', null, 'Elle n’est pas encore fixée : ne la lâchez pas et ne la chargez pas.'],
      ['Fixez-la au mur', 'Vissez les 2 équerres sur le panneau supérieur, puis au mur, avec des vis et des chevilles adaptées à votre mur. (Notice : étape 12)', 'Les vis et chevilles murales ne sont pas dans la boîte.', 'Un meuble haut peut basculer et causer des blessures graves. Ne sautez pas cette étape.'],
      ['Taquets des tablettes', 'Choisissez la hauteur de chaque tablette et placez 4 taquets par tablette, tous sur la même rangée de trous. (Notice : étape 13)'],
      ['Placez les tablettes', 'Glissez les 4 tablettes et posez-les sur leurs taquets. (Notice : étape 14)', 'Chaque tablette supporte 30 kg au maximum.'],
      ['C’est fini !', 'Votre BILLY est montée. Mettez les livres les plus lourds en bas.']
    ]
  },
  nl: {
    title: 'BILLY boekenkast · Montage 3D', chips: [['BILLY', 'boekenkast 80 × 28 × 202 cm']], footer: footer('nl', MANUAL),
    sec: { preview: 'Voorbeeld', before: 'Voordat je begint', frame: 'Frame', back: 'Achterpaneel', wall: 'Rechtop en vast aan de muur', shelves: 'Planken', done: 'Klaar' },
    pn: { sideL: 'Linker zijpaneel', sideR: 'Rechter zijpaneel', bolts: 'Excenterbouten', plinth: 'Plint', bottom: 'Onderpaneel', fixed: 'Vaste plank', top: 'Bovenpaneel', back: 'Achterpaneel', nails: 'Spijkers', bracket: 'Muurbeugel', wallScrew: 'Muurschroef', pegs: 'Plankdragers', shelf: 'Verstelbare plank {n}' },
    hw: { ...HW.nl, boards: 'Onder-, midden- en bovenpaneel', plinth: 'Plint', shelves: 'Verstelbare planken', pegs: 'Plankdragers' },
    steps: [
      ['Zo ziet het eruit', 'Een BILLY-boekenkast van 80 cm breed en 202 cm hoog, met één vaste plank en vier verstelbare.', 'Tik op een onderdeel om de naam te zien. Is iets niet duidelijk, vraag het dan de AI.'],
      ['Controleer de onderdelen', 'Kijk of je de 2 zijpanelen, het onder-, midden- en bovenpaneel, de plint, het gevouwen achterpaneel, de 4 planken en het zakje met beslag hebt.'],
      ['Bouten in de zijpanelen', 'Leg de zijpanelen op de vloer met de gaten naar boven en draai in elk paneel 6 excenterbouten, tot ze niet verder kunnen. (Handleiding: stap 2)', 'Werk op karton, zo maak je geen krassen.'],
      ['Plint, bodem en vaste plank', 'Duw 2 deuvels in elk uiteinde van de vier panelen. Zet de plint, het onderpaneel en de vaste plank rechtop op een zijpaneel en draai de excentermoeren van de bodem en de plank vast. (Handleiding: stappen 1, 3 en 4)', 'Kijk op de tekening in de handleiding, zodat de afgewerkte rand aan de voorkant zit.'],
      ['Bovenpaneel', 'Plaats het bovenpaneel aan het andere uiteinde en draai de 2 excentermoeren vast. (Handleiding: stap 5)'],
      ['Het andere zijpaneel', 'Laat het tweede zijpaneel op de panelen zakken, met bouten en deuvels in de gaten, en draai de 6 overige excentermoeren vast. (Handleiding: stappen 6 en 7)', 'Zakt het niet helemaal? Controleer eerst of er geen deuvel scheef zit.'],
      ['Leg hem op de voorkant', 'Draai de kast met twee personen, zodat de voorkant op de vloer ligt. Teken op de achterranden af hoe hoog de vaste plank zit. (Handleiding: stap 8)'],
      ['Spijker het achterpaneel vast', 'Vouw het achterpaneel open en schuif het in de groeven. Verbind je streepjes met een lijn en sla de 18 spijkers erin: boven, onder en op de lijn van de vaste plank. (Handleiding: stappen 9 tot en met 11)', 'Het achterpaneel houdt de kast haaks: controleer of het goed ligt voordat je spijkert.'],
      ['Zet hem rechtop', 'Til de kast met twee personen op en zet hem op zijn plaats tegen de muur. (Handleiding: stap 12)', null, 'Hij zit nog niet vast: laat hem niet los en zet er niets in.'],
      ['Maak hem vast aan de muur', 'Schroef de 2 beugels op het bovenpaneel en daarna aan de muur, met schroeven en pluggen die bij je muur passen. (Handleiding: stap 12)', 'Muurschroeven en pluggen zitten niet in de doos.', 'Een hoge kast kan omvallen en ernstig letsel veroorzaken. Sla deze stap niet over.'],
      ['Plankdragers', 'Kies de hoogte van elke plank en plaats 4 dragers per plank, allemaal in dezelfde rij gaten. (Handleiding: stap 13)'],
      ['Leg de planken erin', 'Schuif de 4 planken erin en leg ze op de dragers. (Handleiding: stap 14)', 'Elke plank draagt maximaal 30 kg.'],
      ['Klaar!', 'Je BILLY staat. Zet de zwaarste boeken onderin.']
    ]
  }
};

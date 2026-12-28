/* RAST cómoda de 3 cajones, pino macizo, 60 × 35 × 59 cm. Resume el manual AA-2551057-4 (24 pasos);
   cada paso dice cuáles cubre. El armazón se monta boca abajo (cantos delanteros contra el suelo).
   Grosores, altura del travesaño trasero y hueco entre cajones aproximados. */
import { ICONS, HW, footer } from './comun.js';

const W = 60, H = 59, D = 35, T = 1.8, XI = W / 2 - T;
const MANUAL = 'AA-2551057-4';
const DR = { h: 16.8, d: 32, y: [5.4, 22.6, 39.8], z: 2.4 };   // cajones: alto del frente, fondo, altura de cada uno
const BACK = '#ddd3bf';

export default {
  build({ addPart, assembly, box, cyl, group, COL }) {
    const FULL = [92, 78, 165, 0, 28, 17], DOWN = [85, 105, 190, 0, 14, 80], FRONT = [85, 85, 165, 0, 30, 25], DRAW = [70, 75, 165, 0, 12, 82];
    const steps = [
      { sec: 'preview', mode: 'final', cam: FULL, hw: [['personas', 'people', 2], ['destornillador', 'screwdrivers'], ['destornillador', 'torx'], ['martillo', 'hammer'], ['taladro', 'drill'], ['allen', 'allen']] },
      { sec: 'before', mode: 'explode', cam: [165, 115, 260, 0, 32, 40], hw: [['separador', 'sides', 2], ['panel', 'topPanel', 1], ['rail', 'rails', 2], ['tablero', 'back', 1], ['rail', 'runners', 6], ['cajon', 'drawers', 3]] },
      { sec: 'frame', cam: DOWN, hw: [['separador', 'sides', 2], ['rail', 'runners', 6], ['tornillo', 'screws', 12], ['destornillador', 'torx']] },
      { sec: 'frame', cam: DOWN, hw: [['panel', 'topPanel', 1], ['espiga', 'dowels', 4], ['escuadra', 'brackets', 2], ['tornillo', 'longScrews', 2], ['allen', 'allen']] },
      { sec: 'frame', cam: DOWN, hw: [['rail', 'rails', 2], ['espiga', 'dowels', 4], ['separador', 'side', 1], ['tornillo', 'longScrews', 6], ['allen', 'allen']] },
      { sec: 'frame', cam: [70, 130, 170, 0, 20, 80], hw: [['tablero', 'back', 1], ['clavo', 'clips', 4]] },
      { sec: 'frame', cam: [70, 70, -10, 0, 12, 55], hw: [['pie', 'glides', 4], ['martillo', 'hammer']] },
      { sec: 'wall', cam: [120, 100, 215, 0, 28, 45], hw: [] },
      { sec: 'wall', cam: [50, 82, 130, 0, 46, 5], hw: [['taladro', 'drill'], ['tornillo', 'wallKit', 2], ['arandela', 'washers', 2], ['destornillador', 'screwdriverShort']] },
      { sec: 'drawers', cam: DRAW, hw: [['tornillo', 'camBolts', 12], ['excentrica', 'cams', 12], ['destornillador', 'screwdriverShort']] },
      { sec: 'drawers', cam: DRAW, hw: [['tablero', 'bottoms', 3], ['clavo', 'pins', 12], ['martillo', 'hammer']] },
      { sec: 'drawers', cam: FRONT, hw: [['cajon', 'drawers', 3], ['pomo', 'knobs', 3], ['tornillo', 'screws', 3]] },
      { sec: 'drawers', cam: [38, 112, 95, 0, 45, 28], hw: [['tornillo', 'stops', 6], ['destornillador', 'flat']] },
      { sec: 'done', mode: 'final', cam: FULL, hw: [] }
    ];

    const body = assembly({ staged: { p: [0, D, 50], r: [Math.PI / 2, 0, 0] }, final: { p: [0, 0, 0] }, moveStep: 7, arc: 20 });
    const P = (key, obj, step, o = {}) => addPart({ key, obj, step, parent: body, ...o });
    const side = s => box([s < 0 ? -W / 2 : XI, .4, 0], [s < 0 ? -XI : W / 2, H, D], COL.wood);
    const runners = s => group(...DR.y.map(y => box([s < 0 ? -XI : XI - 1, y + 7, 3], [s < 0 ? -XI + 1 : XI, y + 8.6, 31], COL.white, { edges: false })));
    P('sideL', side(-1), 2, { enter: [-25, 0, 0], explode: [-26, 0, 20] });
    P('runners', runners(-1), 2, { sub: 2.5, enter: [18, 0, 0], explode: [-18, 0, 20] });
    P('top', box([-XI, H - T, .2], [XI, H, D], COL.wood), 3, { enter: [30, 0, 0], explode: [0, 20, 20] });
    const bracket = x => group(box([x - 1.4, H - T - .3, .9], [x + 1.4, H - T, 8], COL.metal, { metal: true, edges: false }), box([x - 1.4, H - T - 7, .8], [x + 1.4, H - T, 1.1], COL.metal, { metal: true, edges: false }));
    [-22, 22].forEach((x, i) => P('bracket', bracket(x), 3, { sub: 2 + i, enter: [0, -14, 0], explode: [0, 14, 20] }));
    P('railF', box([-XI, 1, 32.4], [XI, 5, 34.2], COL.wood), 4, { enter: [0, 0, -25], explode: [0, -4, 32] });
    P('railB', box([-XI, 25, 1], [XI, 29, 2.8], COL.wood), 4, { sub: 1.2, enter: [0, 0, -25], explode: [0, 0, 8] });
    P('sideR', side(1), 4, { sub: 2.5, enter: [30, 0, 0], explode: [26, 0, 20] });
    P('runners', runners(1), 4, { sub: 2.5, enter: [30, 0, 0], explode: [18, 0, 20] });
    P('back', box([-XI, 1, .5], [XI, H - T, .8], BACK), 5, { enter: [0, -60, 0], explode: [0, 0, 0] });
    P('clips', group(...[-21, -7, 7, 21].map(x => cyl(.7, .4, COL.dark, [x, 27, .35], 'z', false))), 5, { sub: 4, enter: [0, 0, -14], explode: [0, 0, -.2] });
    [[-XI - .9, 4], [XI + .9, 4], [-XI - .9, 31], [XI + .9, 31]].forEach(([x, z], i) =>
      P('glide', box([x - .7, 0, z - 2.5], [x + .7, .4, z + 2.5], COL.dark, { edges: false }), 6, { sub: i, enter: [0, -12, 0], explode: [x < 0 ? -26 : 26, -.0, 20] }));
    [-22, 22].forEach((x, i) => addPart({ key: 'wallScrew', step: 8, sub: i * 1.5, enter: [0, 0, 16], explode: [0, 14, 24], obj: cyl(.8, .6, COL.dark, [x, H - T - 4, 1.5], 'z', true) }));

    /* Cajones. Coordenadas locales: y = 0 borde de abajo del frente, z = 0 trasera del cajón. */
    const hw = XI - .3, so = XI - 1.2, si = so - 1.4, d = DR.d;
    const pieces = {
      front: () => box([-hw, 0, d - 1.8], [hw, DR.h, d], COL.wood),
      sides: () => group(...[-1, 1].map(s => box([s < 0 ? -so : si, 1.5, 0], [s < 0 ? -si : so, 14, d - 1.8], COL.wood))),
      bottom: () => box([-si, 2, .3], [si, 2.4, d - 1.8], BACK),
      back: () => box([-si, 2.4, 0], [si, 14, 1.4], COL.wood),
      knob: () => group(cyl(1, 1.6, COL.wood, [0, DR.h / 2, d + .8], 'z', false), cyl(1.9, 1.8, COL.wood, [0, DR.h / 2, d + 2.4], 'z', false, true))
    };
    const ex = [0, 0, 62];
    // El de arriba se ve montar en el suelo; los otros dos llegan ya hechos.
    const drawer = assembly({ staged: { p: [0, d + 3.4, 75], r: [Math.PI / 2, 0, 0] }, via: [{ step: 11, p: [0, DR.y[2], DR.z] }, { step: 12, p: [0, DR.y[2], DR.z + 15] }],   // en el paso de los topes se queda entreabierto
      final: { p: [0, DR.y[2], DR.z] }, moveStep: 13, arc: 0 });
    const A = (key, obj, step, o) => addPart({ key, obj, step, parent: drawer, ...o });
    A('drawerFront', pieces.front(), 9, { enter: [0, 0, 20], explode: [0, 0, 78] });
    A('drawerSides', pieces.sides(), 9, { sub: 2, enter: [0, 0, -25], explode: ex });
    A('drawerBottom', pieces.bottom(), 10, { enter: [0, 0, -40], explode: [0, -4, 62] });
    A('drawerBack', pieces.back(), 10, { sub: 2.5, enter: [0, 0, -25], explode: [0, 0, 48] });
    A('knob', pieces.knob(), 11, { enter: [0, 0, 18], spin: 0, explode: [0, 0, 86] });
    [1, 0].forEach((k, i) => addPart({ key: 'drawer', n: i + 2, step: 11, sub: 11 + i * 3, enter: [0, 0, 55], explode: [0, 0, 62], obj: (() => { const g = group(...Object.values(pieces).map(f => f())); g.position.set(0, DR.y[k], DR.z); return g; })() }));
    A('stops', group(...[-1, 1].map(s => cyl(.8, .7, COL.dark, [s * (si - .35), 9, 21], 'x', false))), 12, { sub: 11, enter: [0, 14, 0], explode: ex });

    return {
      steps, texts: TEXTS, icons: ICONS, bounds: { w: W, h: H, d: D },
      ai: {
        about: `- RAST chest of 3 drawers, solid pine, 60×35×59 cm (W×D×H), IKEA 206.098.60, paper manual ${MANUAL} (24 steps; bag 1 = frame, bag 2 = drawers, bag 3 = knobs, plus a wall-fixing bag).
- Parts: 2 side panels, top, front rail (bottom), back rail (middle), folded fibreboard back, 6 plastic runners, 3 drawers.
- Tools in the manual: flat, Phillips and Torx screwdrivers, pencil, hammer, drill (8 mm bit for solid or hollow walls, 3 mm for solid wood). Allen key and its plastic handle are included.`,
        notes: [
          'This guide groups the manual’s steps; the exact height of the back rail and the panel thicknesses in the 3D model are approximate. If the person’s paper manual differs, the manual is right.',
          'Safety: always fix it to the wall with the included brackets before putting the drawers in; the stops keep the drawers from falling out. Put heavy things in the bottom drawer and no TV on top.',
          'The pine is untreated: it can be oiled, varnished or painted.'
        ]
      }
    };
  }
};

const TEXTS = {
  es: {
    title: 'RAST cómoda de 3 cajones · Montaje 3D', chips: [['RAST', 'cómoda 60 × 35 × 59 cm']], footer: footer('es', MANUAL),
    sec: { preview: 'Vista previa', before: 'Antes de empezar', frame: 'Armazón', wall: 'De pie y a la pared', drawers: 'Cajones', done: 'Terminado' },
    pn: { sideL: 'Lateral izquierdo', sideR: 'Lateral derecho', runners: 'Guías de plástico', top: 'Panel superior', bracket: 'Escuadra de pared', railF: 'Travesaño delantero', railB: 'Travesaño trasero', back: 'Trasera', clips: 'Clips de la trasera', glide: 'Taco de plástico {n}', wallScrew: 'Tornillo de pared', drawerFront: 'Frente de cajón', drawerSides: 'Laterales del cajón', drawerBottom: 'Fondo del cajón', drawerBack: 'Trasera del cajón', knob: 'Pomo', drawer: 'Cajón {n}', stops: 'Topes del cajón' },
    hw: { ...HW.es, rails: 'Travesaños', runners: 'Guías de plástico', drawers: 'Cajones', clips: 'Clips', glides: 'Tacos de plástico', wallKit: 'Tornillos y tacos de pared (incluidos)', bottoms: 'Fondos de cajón', pins: 'Clavos estriados', knobs: 'Pomos', stops: 'Topes' },
    steps: [
      ['Así quedará', 'Una cómoda RAST de pino macizo con 3 cajones: 60 cm de ancho, 35 de fondo y 59 de alto.', 'La madera viene sin tratar. Si quieres pintarla o barnizarla, es más fácil antes de montarla.'],
      ['Revisa las piezas', 'Comprueba que tienes los 2 laterales, el panel superior, los 2 travesaños, la trasera plegada, las 6 guías y las piezas de los 3 cajones. Los herrajes vienen en bolsas numeradas.'],
      ['Guías en los laterales', 'Pon los laterales sobre una manta y atornilla 3 guías en cada uno, con 2 tornillos por guía. (Manual: paso 1)', 'Las guías tienen posición: mira el recuadro del manual antes de atornillar.'],
      ['Panel superior', 'Pon las espigas y las 2 escuadras de pared en el panel superior, y únelo a un lateral con 2 tornillos largos y la llave Allen. (Manual: pasos 2 a 4)', 'Usa los tornillos cortos de la bolsa de pared para las escuadras.'],
      ['Travesaños y otro lateral', 'Coloca el travesaño delantero abajo y el trasero a media altura. Pon el otro lateral y aprieta los 6 tornillos largos. (Manual: pasos 5 y 6)', 'No aprietes a tope hasta que todos los tornillos hayan entrado.'],
      ['Trasera', 'Despliega la trasera, deslízala por las ranuras hasta el fondo y fíjala al travesaño con los 4 clips. (Manual: pasos 7 a 9)', 'Mete primero la funda del clip y después su pasador, que es lo que la bloquea.'],
      ['Tacos de plástico', 'Clava los 4 tacos en los cantos de abajo de los laterales. Protegen el suelo y la madera. (Manual: paso 10)'],
      ['Ponla de pie', 'Levanta la cómoda y colócala en su sitio. Ajusta las escuadras para que toquen la pared y marca los agujeros. (Manual: pasos 11 y 12)'],
      ['Fíjala a la pared', 'Aparta la cómoda, taladra, pon los tacos y atornilla las 2 escuadras a la pared. (Manual: pasos 13 y 14)', 'Broca de 8 mm para pared maciza o hueca, de 3 mm para madera maciza.', 'Hazlo antes de meter los cajones. Una cómoda sin fijar puede volcar al abrirlos o si un niño se sube.'],
      ['Frente y laterales del cajón', 'Enrosca 4 pernos en el frente, encaja los 2 laterales y aprieta las 4 tuercas excéntricas. (Manual: pasos 15 a 17)', 'Se repite 3 veces, una por cajón.'],
      ['Fondo y trasera del cajón', 'Desliza el fondo por las ranuras, pon la trasera y clávala con 4 clavos estriados. (Manual: pasos 18 y 19)'],
      ['Pomos y cajones', 'Atornilla un pomo en cada frente y mete los cajones en sus guías, empezando por el de arriba. (Manual: pasos 20, 21 y 23)'],
      ['Topes', 'Con el cajón un poco abierto, enrosca 2 topes en los agujeros de los laterales, desde dentro. Repite en los 3 cajones. (Manual: pasos 22 y 24)', null, 'Los topes evitan que el cajón se salga y te caiga encima. No los dejes sin poner.'],
      ['¡Listo!', 'Tu cómoda RAST está montada. Guarda lo más pesado en el cajón de abajo.']
    ]
  },
  en: {
    title: 'RAST chest of 3 drawers · Assembly 3D', chips: [['RAST', 'chest of drawers 60 × 35 × 59 cm']], footer: footer('en', MANUAL),
    sec: { preview: 'Preview', before: 'Before you start', frame: 'Frame', wall: 'Standing and fixed to the wall', drawers: 'Drawers', done: 'Finished' },
    pn: { sideL: 'Left side panel', sideR: 'Right side panel', runners: 'Plastic runners', top: 'Top panel', bracket: 'Wall bracket', railF: 'Front rail', railB: 'Back rail', back: 'Back panel', clips: 'Back panel clips', glide: 'Plastic glide {n}', wallScrew: 'Wall screw', drawerFront: 'Drawer front', drawerSides: 'Drawer sides', drawerBottom: 'Drawer bottom', drawerBack: 'Drawer back', knob: 'Knob', drawer: 'Drawer {n}', stops: 'Drawer stops' },
    hw: { ...HW.en, rails: 'Rails', runners: 'Plastic runners', drawers: 'Drawers', clips: 'Clips', glides: 'Plastic glides', wallKit: 'Wall screws and plugs (included)', bottoms: 'Drawer bottoms', pins: 'Ribbed nails', knobs: 'Knobs', stops: 'Stops' },
    steps: [
      ['Here’s the result', 'A RAST chest of 3 drawers in solid pine: 60 cm wide, 35 cm deep and 59 cm high.', 'The wood is untreated. If you want to paint or varnish it, it’s easier before assembly.'],
      ['Check the parts', 'Make sure you have the 2 side panels, the top panel, the 2 rails, the folded back panel, the 6 runners and the parts for the 3 drawers. The fittings come in numbered bags.'],
      ['Runners on the sides', 'Lay the side panels on a blanket and screw 3 runners onto each one, with 2 screws per runner. (Manual: step 1)', 'The runners only go one way: check the box in the manual before screwing.'],
      ['Top panel', 'Fit the dowels and the 2 wall brackets to the top panel, then join it to one side with 2 long screws and the Allen key. (Manual: steps 2 to 4)', 'Use the short screws from the wall-fixing bag for the brackets.'],
      ['Rails and the other side', 'Place the front rail at the bottom and the back rail halfway up. Add the other side panel and tighten the 6 long screws. (Manual: steps 5 and 6)', 'Don’t tighten fully until all the screws are in.'],
      ['Back panel', 'Unfold the back panel, slide it all the way into the grooves and fix it to the rail with the 4 clips. (Manual: steps 7 to 9)', 'Push in the sleeve of each clip first and then its pin, which locks it.'],
      ['Plastic glides', 'Tap the 4 glides into the bottom edges of the side panels. They protect the floor and the wood. (Manual: step 10)'],
      ['Stand it up', 'Stand the chest up and put it in place. Adjust the brackets so they touch the wall and mark the holes. (Manual: steps 11 and 12)'],
      ['Fix it to the wall', 'Move the chest aside, drill, insert the plugs and screw the 2 brackets to the wall. (Manual: steps 13 and 14)', '8 mm drill bit for solid or hollow walls, 3 mm for solid wood.', 'Do this before putting in the drawers. A chest that isn’t fixed can tip over when you open them or if a child climbs on it.'],
      ['Drawer front and sides', 'Screw 4 cam bolts into the front, fit the 2 sides and tighten the 4 cam locks. (Manual: steps 15 to 17)', 'Do this 3 times, once per drawer.'],
      ['Drawer bottom and back', 'Slide the bottom into the grooves, add the back and fix it with 4 ribbed nails. (Manual: steps 18 and 19)'],
      ['Knobs and drawers', 'Screw a knob onto each front and slide the drawers onto their runners, starting with the top one. (Manual: steps 20, 21 and 23)'],
      ['Stops', 'With the drawer slightly open, screw 2 stops into the holes in its sides, from the inside. Repeat for all 3 drawers. (Manual: steps 22 and 24)', null, 'The stops keep the drawer from coming out and falling on you. Don’t leave them out.'],
      ['Done!', 'Your RAST chest is assembled. Keep the heaviest things in the bottom drawer.']
    ]
  },
  fr: {
    title: 'RAST commode à 3 tiroirs · Montage 3D', chips: [['RAST', 'commode 60 × 35 × 59 cm']], footer: footer('fr', MANUAL),
    sec: { preview: 'Aperçu', before: 'Avant de commencer', frame: 'Structure', wall: 'Debout et fixée au mur', drawers: 'Tiroirs', done: 'Terminé' },
    pn: { sideL: 'Panneau latéral gauche', sideR: 'Panneau latéral droit', runners: 'Glissières en plastique', top: 'Panneau supérieur', bracket: 'Équerre murale', railF: 'Traverse avant', railB: 'Traverse arrière', back: 'Panneau arrière', clips: 'Clips du panneau arrière', glide: 'Patin en plastique {n}', wallScrew: 'Vis murale', drawerFront: 'Face de tiroir', drawerSides: 'Côtés du tiroir', drawerBottom: 'Fond du tiroir', drawerBack: 'Arrière du tiroir', knob: 'Bouton', drawer: 'Tiroir {n}', stops: 'Butées du tiroir' },
    hw: { ...HW.fr, rails: 'Traverses', runners: 'Glissières en plastique', drawers: 'Tiroirs', clips: 'Clips', glides: 'Patins en plastique', wallKit: 'Vis et chevilles murales (incluses)', bottoms: 'Fonds de tiroir', pins: 'Clous cannelés', knobs: 'Boutons', stops: 'Butées' },
    steps: [
      ['Voici le résultat', 'Une commode RAST en pin massif à 3 tiroirs : 60 cm de large, 35 de profondeur et 59 de haut.', 'Le bois est brut. Si vous voulez le peindre ou le vernir, c’est plus facile avant le montage.'],
      ['Vérifiez les pièces', 'Vérifiez que vous avez les 2 panneaux latéraux, le panneau supérieur, les 2 traverses, le panneau arrière plié, les 6 glissières et les pièces des 3 tiroirs. La quincaillerie est dans des sachets numérotés.'],
      ['Glissières sur les côtés', 'Posez les panneaux latéraux sur une couverture et vissez 3 glissières sur chacun, avec 2 vis par glissière. (Notice : étape 1)', 'Les glissières ont un sens : regardez l’encadré de la notice avant de visser.'],
      ['Panneau supérieur', 'Placez les tourillons et les 2 équerres murales sur le panneau supérieur, puis assemblez-le à un côté avec 2 vis longues et la clé Allen. (Notice : étapes 2 à 4)', 'Pour les équerres, utilisez les vis courtes du sachet de fixation murale.'],
      ['Traverses et autre côté', 'Placez la traverse avant en bas et la traverse arrière à mi-hauteur. Ajoutez l’autre côté et serrez les 6 vis longues. (Notice : étapes 5 et 6)', 'Ne serrez pas à fond avant que toutes les vis soient en place.'],
      ['Panneau arrière', 'Dépliez le panneau arrière, glissez-le jusqu’au bout dans les rainures et fixez-le à la traverse avec les 4 clips. (Notice : étapes 7 à 9)', 'Enfoncez d’abord la douille du clip, puis sa goupille, qui la bloque.'],
      ['Patins en plastique', 'Enfoncez les 4 patins dans les chants inférieurs des côtés. Ils protègent le sol et le bois. (Notice : étape 10)'],
      ['Mettez-la debout', 'Relevez la commode et mettez-la en place. Réglez les équerres pour qu’elles touchent le mur et marquez les trous. (Notice : étapes 11 et 12)'],
      ['Fixez-la au mur', 'Écartez la commode, percez, mettez les chevilles et vissez les 2 équerres au mur. (Notice : étapes 13 et 14)', 'Foret de 8 mm pour un mur plein ou creux, de 3 mm pour du bois massif.', 'Faites-le avant de mettre les tiroirs. Une commode non fixée peut basculer quand on les ouvre ou si un enfant y grimpe.'],
      ['Face et côtés du tiroir', 'Vissez 4 vis d’assemblage dans la face, emboîtez les 2 côtés et serrez les 4 écrous excentriques. (Notice : étapes 15 à 17)', 'À faire 3 fois, une par tiroir.'],
      ['Fond et arrière du tiroir', 'Glissez le fond dans les rainures, placez l’arrière et fixez-le avec 4 clous cannelés. (Notice : étapes 18 et 19)'],
      ['Boutons et tiroirs', 'Vissez un bouton sur chaque face et glissez les tiroirs sur leurs glissières, en commençant par celui du haut. (Notice : étapes 20, 21 et 23)'],
      ['Butées', 'Le tiroir légèrement ouvert, vissez 2 butées dans les trous des côtés, depuis l’intérieur. Répétez pour les 3 tiroirs. (Notice : étapes 22 et 24)', null, 'Les butées empêchent le tiroir de sortir et de vous tomber dessus. Ne les oubliez pas.'],
      ['C’est fini !', 'Votre commode RAST est montée. Rangez le plus lourd dans le tiroir du bas.']
    ]
  },
  nl: {
    title: 'RAST ladekast met 3 lades · Montage 3D', chips: [['RAST', 'ladekast 60 × 35 × 59 cm']], footer: footer('nl', MANUAL),
    sec: { preview: 'Voorbeeld', before: 'Voordat je begint', frame: 'Frame', wall: 'Rechtop en vast aan de muur', drawers: 'Lades', done: 'Klaar' },
    pn: { sideL: 'Linker zijpaneel', sideR: 'Rechter zijpaneel', runners: 'Kunststof geleiders', top: 'Bovenpaneel', bracket: 'Muurbeugel', railF: 'Voorste dwarslat', railB: 'Achterste dwarslat', back: 'Achterpaneel', clips: 'Clips van het achterpaneel', glide: 'Kunststof dopje {n}', wallScrew: 'Muurschroef', drawerFront: 'Ladefront', drawerSides: 'Zijkanten van de lade', drawerBottom: 'Bodem van de lade', drawerBack: 'Achterkant van de lade', knob: 'Knop', drawer: 'Lade {n}', stops: 'Ladestoppers' },
    hw: { ...HW.nl, rails: 'Dwarslatten', runners: 'Kunststof geleiders', drawers: 'Lades', clips: 'Clips', glides: 'Kunststof dopjes', wallKit: 'Muurschroeven en pluggen (meegeleverd)', bottoms: 'Ladebodems', pins: 'Geribbelde nagels', knobs: 'Knoppen', stops: 'Stoppers' },
    steps: [
      ['Zo ziet het eruit', 'Een RAST-ladekast van massief grenen met 3 lades: 60 cm breed, 35 cm diep en 59 cm hoog.', 'Het hout is onbehandeld. Wil je het verven of lakken, dan gaat dat makkelijker vóór de montage.'],
      ['Controleer de onderdelen', 'Kijk of je de 2 zijpanelen, het bovenpaneel, de 2 dwarslatten, het gevouwen achterpaneel, de 6 geleiders en de onderdelen van de 3 lades hebt. Het beslag zit in genummerde zakjes.'],
      ['Geleiders op de zijpanelen', 'Leg de zijpanelen op een deken en schroef op elk paneel 3 geleiders, met 2 schroeven per geleider. (Handleiding: stap 1)', 'De geleiders passen maar op één manier: kijk eerst naar het kader in de handleiding.'],
      ['Bovenpaneel', 'Zet de deuvels en de 2 muurbeugels op het bovenpaneel en maak het met 2 lange schroeven en de inbussleutel vast aan een zijpaneel. (Handleiding: stappen 2 tot en met 4)', 'Gebruik voor de beugels de korte schroeven uit het zakje voor de muurbevestiging.'],
      ['Dwarslatten en ander zijpaneel', 'Plaats de voorste dwarslat onderaan en de achterste halverwege. Zet het andere zijpaneel erop en draai de 6 lange schroeven vast. (Handleiding: stappen 5 en 6)', 'Draai pas helemaal aan als alle schroeven erin zitten.'],
      ['Achterpaneel', 'Vouw het achterpaneel open, schuif het helemaal in de groeven en zet het met de 4 clips vast aan de dwarslat. (Handleiding: stappen 7 tot en met 9)', 'Duw eerst de huls van de clip erin en daarna de pen, die hem vergrendelt.'],
      ['Kunststof dopjes', 'Tik de 4 dopjes in de onderranden van de zijpanelen. Ze beschermen de vloer en het hout. (Handleiding: stap 10)'],
      ['Zet hem rechtop', 'Zet de ladekast rechtop en op zijn plaats. Stel de beugels af tot ze de muur raken en teken de gaten af. (Handleiding: stappen 11 en 12)'],
      ['Maak hem vast aan de muur', 'Schuif de kast opzij, boor de gaten, plaats de pluggen en schroef de 2 beugels aan de muur. (Handleiding: stappen 13 en 14)', 'Boor van 8 mm voor een massieve of holle muur, van 3 mm voor massief hout.', 'Doe dit voordat je de lades erin schuift. Een losse ladekast kan omvallen als je ze opent of als een kind erop klimt.'],
      ['Front en zijkanten van de lade', 'Draai 4 excenterbouten in het front, plaats de 2 zijkanten en draai de 4 excentermoeren vast. (Handleiding: stappen 15 tot en met 17)', 'Doe dit 3 keer, één keer per lade.'],
      ['Bodem en achterkant van de lade', 'Schuif de bodem in de groeven, plaats de achterkant en zet hem vast met 4 geribbelde nagels. (Handleiding: stappen 18 en 19)'],
      ['Knoppen en lades', 'Schroef op elk front een knop en schuif de lades op hun geleiders, te beginnen met de bovenste. (Handleiding: stappen 20, 21 en 23)'],
      ['Stoppers', 'Zet de lade een stukje open en draai van binnenuit 2 stoppers in de gaten van de zijkanten. Herhaal dit bij alle 3 de lades. (Handleiding: stappen 22 en 24)', null, 'De stoppers voorkomen dat de lade eruit schiet en op je valt. Laat ze niet weg.'],
      ['Klaar!', 'Je RAST-ladekast staat. Bewaar het zwaarste in de onderste lade.']
    ]
  }
};

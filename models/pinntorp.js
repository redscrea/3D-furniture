/* PINNTORP silla de pino, 42 × 49 × 90 cm. Resume el manual AA-2423708-2 (9 pasos); cada paso dice cuáles cubre.
   Como en el manual: se monta sobre un costado, se gira para atornillar el otro lado, se pone boca abajo sobre
   una mesa para colocar el asiento y se pone de pie. Secciones de las maderas e inclinación aproximadas. */
import { ICONS, HW, footer } from './comun.js';

const X = 20.8, S = 3.4, XI = X - S;      // costados: cara exterior e interior
const SEAT = 45, TILT = -.14, Z0 = 70;
const TABLE = 72;                          // altura de la mesa de trabajo
const MANUAL = 'AA-2423708-2';

export default {
  build({ addPart, assembly, box, cyl, group, at, COL }) {
    const FULL = [100, 92, 185, 0, 42, 24], LIE = [60, 95, 190, 0, 14, 90];
    const steps = [
      { sec: 'preview', mode: 'final', cam: FULL, hw: [['allen', 'allen'], ['destornillador', 'screwdriver'], ['destornillador', 'torx'], ['carton', 'blanket']] },
      { sec: 'before', mode: 'explode', cam: [140, 110, 230, 0, 48, 30], hw: [['silla', 'frames', 2], ['panel', 'aprons', 2], ['respaldo', 'backrest', 1], ['tablero', 'seat', 1], ['soporte', 'fittings', 4]] },
      { sec: 'frame', cam: LIE, hw: [['carton', 'blanket'], ['silla', 'frames', 1], ['panel', 'aprons', 2], ['soporte', 'fittings', 4], ['espiga', 'dowels', 8]] },
      { sec: 'frame', cam: LIE, hw: [['respaldo', 'backrest', 1], ['espiga', 'dowels', 6]] },
      { sec: 'frame', cam: LIE, hw: [['silla', 'frames', 1], ['tornillo', 'longScrews', 3], ['allen', 'allen']] },
      { sec: 'frame', cam: LIE, hw: [['tornillo', 'longScrews', 3], ['allen', 'allen']] },
      { sec: 'seat', cam: [95, 135, 230, 0, 80, 90], hw: [['tablero', 'seat', 1]] },
      { sec: 'seat', cam: [75, 160, 175, 0, 78, 90], hw: [['tornillo', 'shortScrews', 4], ['destornillador', 'screwdriverShort']] },
      { sec: 'seat', cam: [105, 95, 190, 0, 43, 40], hw: [] },
      { sec: 'done', mode: 'final', cam: FULL, hw: [] }
    ];
    // Local: de pie, espaldas en z = 0, delante z = 49.
    const chair = assembly({
      staged: { p: [45, X, Z0], r: [0, 0, Math.PI / 2] },
      via: [{ step: 5, p: [-45, X, Z0], r: [0, 0, -Math.PI / 2] }, { step: 6, p: [0, TABLE + SEAT, Z0], r: [0, 0, Math.PI] }],
      final: { p: [0, 0, 0] }, moveStep: 8, arc: 25
    });
    const P = (key, obj, step, o = {}) => addPart({ key, obj, step, parent: chair, ...o });
    const tilted = (...objs) => { const g = at([0, SEAT, 6.7], ...objs); g.rotation.x = TILT; return g; };   // coordenadas: y desde el asiento
    const frame = s => {
      const a = s < 0 ? -X : XI, b = s < 0 ? -XI : X, m = (a + b) / 2;
      return group(
        box([a, 0, 5], [b, SEAT, 8.4], COL.wood), tilted(box([a, -.3, -1.7], [b, 45.2, 1.7], COL.wood)),
        box([a, 0, 42.6], [b, SEAT - 2, 46], COL.wood),
        box([m - 1.1, 36.5, 8.4], [m + 1.1, SEAT - 2, 42.6], COL.wood),
        box([m - 1, 19, 8.4], [m + 1, 22.5, 42.6], COL.wood));
    };
    const screws = s => group(cyl(.6, .3, COL.metal, [s * (X + .1), 40, 6.7], 'x', true), cyl(.6, .3, COL.metal, [s * (X + .1), 40, 44.3], 'x', true), tilted(cyl(.6, .3, COL.metal, [s * (X + .1), 41.5, 0], 'x', true)));
    P('frameL', frame(-1), 2, { enter: [-22, 0, 0], explode: [-26, 0, 0] });
    P('apronF', box([-XI, 36.5, 43.2], [XI, SEAT - 2, 45.4], COL.wood), 2, { sub: 2, enter: [30, 0, 0], explode: [0, 0, 24] });
    P('apronB', box([-XI, 36.5, 5.6], [XI, SEAT - 2, 7.8], COL.wood), 2, { sub: 3.5, enter: [30, 0, 0], explode: [0, 0, -.5] });
    const fit = z0 => group(...[-10, 10].map(x => box([x - 1.2, 40, z0], [x + 1.2, SEAT - 2, z0 + 2.4], COL.dark, { edges: false })));
    P('fittings', fit(40.8), 2, { sub: 2, enter: [30, 0, 0], explode: [0, 0, 16] });
    P('fittings', fit(7.8), 2, { sub: 3.5, enter: [30, 0, 0], explode: [0, 0, 7] });
    P('backrest', tilted(box([-XI, 38, -1.1], [XI, 45, 1.1], COL.wood), box([-XI, 14, -1.1], [XI, 18, 1.1], COL.wood),
      ...[-12, -6, 0, 6, 12].map(x => box([x - 1.6, 18, -.5], [x + 1.6, 38, .5], COL.wood))), 3, { enter: [30, 0, 0], explode: [0, 24, 0] });
    P('frameR', frame(1), 4, { enter: [30, 0, 0], explode: [26, 0, 0] });
    P('longScrews', screws(1), 4, { sub: 3.5, enter: [14, 0, 0], explode: [32, 0, 0] });
    P('longScrews', screws(-1), 5, { sub: 11, enter: [-14, 0, 0], explode: [-32, 0, 0] });
    P('seat', box([-21, SEAT - 2, 8.8], [21, SEAT, 48], COL.wood), 6, { enter: [0, 0, 60], explode: [0, 14, 12] });
    P('shortScrews', group(...[[-10, 42], [10, 42], [-10, 9], [10, 9]].map(([x, z]) => cyl(.5, .8, COL.metal, [x, 39.6, z], 'y', true))), 7, { enter: [0, -20, 0], explode: [0, -8, 12] });

    // Mesa de trabajo: solo se ve mientras se coloca el asiento.
    const tz = Z0 + 9, wood = '#c9cdc6';
    addPart({ key: 'workTable', step: 6, until: 7, enter: [0, 0, 0], obj: group(box([-48, TABLE - 3, tz], [48, TABLE - .1, tz + 62], wood),
      ...[[-45, tz + 3], [45, tz + 3], [-45, tz + 59], [45, tz + 59]].map(([x, z]) => box([x - 2, 0, z - 2], [x + 2, TABLE - 3, z + 2], wood))) });

    return {
      steps, texts: TEXTS, icons: ICONS, bounds: { w: 42, h: 90, d: 49 },
      ai: {
        about: `- PINNTORP chair, solid pine, 42×49×90 cm (W×D×H), seat height 45 cm, IKEA 005.904.80, paper manual ${MANUAL} (9 steps). The older STEFAN chair has practically the same construction.
- Parts: 2 ready-made side frames (back post, front leg, rails), 2 crossbars under the seat, ready-made backrest, seat.
- Fittings: 6 long Allen screws, 14 dowels, 4 plastic angle fittings, 4 short screws, 1 Allen key.
- Tools in the manual: Phillips and Torx screwdrivers (IKEA sells the bit separately).`,
        notes: [
          'The seat is fitted with the chair upside down at the edge of a table, with the backrest hanging down over the edge. The table in the 3D model is only a work surface, not a part of the chair.',
          'Re-tighten the screws about two weeks after assembly. Tested for people up to 110 kg.'
        ]
      }
    };
  }
};

const TEXTS = {
  es: {
    title: 'PINNTORP silla · Montaje 3D', chips: [['PINNTORP', 'silla de pino, 90 cm de alto']], footer: footer('es', MANUAL),
    sec: { preview: 'Vista previa', before: 'Antes de empezar', frame: 'Estructura', seat: 'Asiento', done: 'Terminado' },
    pn: { frameL: 'Costado izquierdo', frameR: 'Costado derecho', apronF: 'Travesaño delantero', apronB: 'Travesaño trasero', fittings: 'Escuadras del asiento', backrest: 'Respaldo', longScrews: 'Tornillos largos', seat: 'Asiento', shortScrews: 'Tornillos cortos', workTable: 'Mesa de trabajo (no es parte de la silla)' },
    hw: { ...HW.es, frames: 'Costados', aprons: 'Travesaños', backrest: 'Respaldo', seat: 'Asiento', fittings: 'Escuadras del asiento', shortScrews: 'Tornillos cortos' },
    steps: [
      ['Así quedará', 'Una silla PINNTORP de pino macizo, de 42 × 49 cm y 90 cm de alto, con el asiento a 45 cm.', 'Toca cualquier pieza para ver su nombre.'],
      ['Revisa las piezas', 'Comprueba que tienes los 2 costados, los 2 travesaños, el respaldo, el asiento, 6 tornillos largos, 14 espigas, 4 escuadras y 4 tornillos cortos.'],
      ['Travesaños en un costado', 'Mete 2 escuadras a presión en cada travesaño. Tumba un costado sobre una manta y encaja los 2 travesaños con sus espigas. (Manual: pasos 1 a 3)', 'Las escuadras miran hacia dentro de la silla y quedan del lado del asiento.'],
      ['Pon el respaldo', 'Encaja el respaldo en la parte alta del costado con sus espigas. (Manual: paso 4)'],
      ['El otro costado', 'Baja el segundo costado sobre las espigas y fíjalo con 3 tornillos largos. (Manual: paso 5)', 'Presenta los 3 tornillos antes de apretarlos del todo.'],
      ['Gira y atornilla', 'Dale la vuelta a la silla y pon los otros 3 tornillos largos en el primer costado. (Manual: paso 6)'],
      ['Coloca el asiento', 'Pon el asiento boca abajo en el borde de una mesa y la silla encima, también boca abajo, con el respaldo colgando por fuera. Centra el asiento. (Manual: pasos 7 y 8)', 'Pon una manta debajo para no rayar el asiento.', 'Sujeta la silla: hasta que la atornilles puede caerse de la mesa.'],
      ['Atornilla el asiento', 'Marca los agujeros a través de las escuadras y pon los 4 tornillos cortos. (Manual: paso 9)', 'Aprieta con suavidad: el pino es blando.'],
      ['Ponla de pie', 'Baja la silla al suelo y comprueba que apoya bien las cuatro patas. Si cojea, afloja un poco los tornillos largos, asiéntala y aprieta otra vez.'],
      ['¡Listo!', 'Tu silla PINNTORP está montada.', 'Vuelve a apretar los tornillos unas dos semanas después.']
    ]
  },
  en: {
    title: 'PINNTORP chair · Assembly 3D', chips: [['PINNTORP', 'pine chair, 90 cm high']], footer: footer('en', MANUAL),
    sec: { preview: 'Preview', before: 'Before you start', frame: 'Frame', seat: 'Seat', done: 'Finished' },
    pn: { frameL: 'Left side frame', frameR: 'Right side frame', apronF: 'Front crossbar', apronB: 'Back crossbar', fittings: 'Seat fittings', backrest: 'Backrest', longScrews: 'Long screws', seat: 'Seat', shortScrews: 'Short screws', workTable: 'Work table (not part of the chair)' },
    hw: { ...HW.en, frames: 'Side frames', aprons: 'Crossbars', backrest: 'Backrest', seat: 'Seat', fittings: 'Seat fittings', shortScrews: 'Short screws' },
    steps: [
      ['Here’s the result', 'A PINNTORP chair in solid pine, 42 × 49 cm and 90 cm high, with the seat at 45 cm.', 'Tap any part to see its name.'],
      ['Check the parts', 'Make sure you have the 2 side frames, the 2 crossbars, the backrest, the seat, 6 long screws, 14 dowels, 4 seat fittings and 4 short screws.'],
      ['Crossbars on one side', 'Press 2 seat fittings into each crossbar. Lay one side frame on a blanket and fit the 2 crossbars with their dowels. (Manual: steps 1 to 3)', 'The fittings face the inside of the chair, on the side of the seat.'],
      ['Add the backrest', 'Fit the backrest to the top of the side frame with its dowels. (Manual: step 4)'],
      ['The other side', 'Lower the second side frame onto the dowels and fix it with 3 long screws. (Manual: step 5)', 'Start all 3 screws before tightening them fully.'],
      ['Turn and screw', 'Turn the chair over and fit the other 3 long screws in the first side frame. (Manual: step 6)'],
      ['Place the seat', 'Put the seat face down at the edge of a table and the chair on top, also upside down, with the backrest hanging over the edge. Centre the seat. (Manual: steps 7 and 8)', 'Put a blanket underneath so you don’t scratch the seat.', 'Hold on to the chair: until it’s screwed on, it can fall off the table.'],
      ['Screw on the seat', 'Mark the holes through the fittings and put in the 4 short screws. (Manual: step 9)', 'Tighten gently: pine is soft.'],
      ['Stand it up', 'Put the chair on the floor and check that all four legs touch it. If it wobbles, loosen the long screws a little, press the chair down and tighten again.'],
      ['Done!', 'Your PINNTORP chair is assembled.', 'Re-tighten the screws about two weeks later.']
    ]
  },
  fr: {
    title: 'PINNTORP chaise · Montage 3D', chips: [['PINNTORP', 'chaise en pin, 90 cm de haut']], footer: footer('fr', MANUAL),
    sec: { preview: 'Aperçu', before: 'Avant de commencer', frame: 'Structure', seat: 'Assise', done: 'Terminé' },
    pn: { frameL: 'Côté gauche', frameR: 'Côté droit', apronF: 'Traverse avant', apronB: 'Traverse arrière', fittings: 'Équerres de l’assise', backrest: 'Dossier', longScrews: 'Vis longues', seat: 'Assise', shortScrews: 'Vis courtes', workTable: 'Table de travail (ne fait pas partie de la chaise)' },
    hw: { ...HW.fr, frames: 'Côtés', aprons: 'Traverses', backrest: 'Dossier', seat: 'Assise', fittings: 'Équerres de l’assise', shortScrews: 'Vis courtes' },
    steps: [
      ['Voici le résultat', 'Une chaise PINNTORP en pin massif, de 42 × 49 cm et 90 cm de haut, avec l’assise à 45 cm.', 'Touchez une pièce pour voir son nom.'],
      ['Vérifiez les pièces', 'Vérifiez que vous avez les 2 côtés, les 2 traverses, le dossier, l’assise, 6 vis longues, 14 tourillons, 4 équerres et 4 vis courtes.'],
      ['Traverses sur un côté', 'Enfoncez 2 équerres dans chaque traverse. Couchez un côté sur une couverture et emboîtez les 2 traverses avec leurs tourillons. (Notice : étapes 1 à 3)', 'Les équerres sont tournées vers l’intérieur de la chaise, du côté de l’assise.'],
      ['Posez le dossier', 'Emboîtez le dossier en haut du côté avec ses tourillons. (Notice : étape 4)'],
      ['L’autre côté', 'Abaissez le second côté sur les tourillons et fixez-le avec 3 vis longues. (Notice : étape 5)', 'Engagez les 3 vis avant de les serrer complètement.'],
      ['Retournez et vissez', 'Retournez la chaise et mettez les 3 autres vis longues dans le premier côté. (Notice : étape 6)'],
      ['Placez l’assise', 'Posez l’assise à l’envers au bord d’une table et la chaise dessus, elle aussi à l’envers, le dossier pendant dans le vide. Centrez l’assise. (Notice : étapes 7 et 8)', 'Mettez une couverture dessous pour ne pas rayer l’assise.', 'Tenez la chaise : tant qu’elle n’est pas vissée, elle peut tomber de la table.'],
      ['Vissez l’assise', 'Marquez les trous à travers les équerres et mettez les 4 vis courtes. (Notice : étape 9)', 'Serrez doucement : le pin est tendre.'],
      ['Mettez-la debout', 'Posez la chaise au sol et vérifiez que les quatre pieds touchent bien. Si elle est bancale, desserrez un peu les vis longues, appuyez dessus et resserrez.'],
      ['C’est fini !', 'Votre chaise PINNTORP est montée.', 'Resserrez les vis environ deux semaines plus tard.']
    ]
  },
  nl: {
    title: 'PINNTORP stoel · Montage 3D', chips: [['PINNTORP', 'grenen stoel, 90 cm hoog']], footer: footer('nl', MANUAL),
    sec: { preview: 'Voorbeeld', before: 'Voordat je begint', frame: 'Frame', seat: 'Zitting', done: 'Klaar' },
    pn: { frameL: 'Linker zijframe', frameR: 'Rechter zijframe', apronF: 'Voorste dwarslat', apronB: 'Achterste dwarslat', fittings: 'Zittinghoekjes', backrest: 'Rugleuning', longScrews: 'Lange schroeven', seat: 'Zitting', shortScrews: 'Korte schroeven', workTable: 'Werktafel (hoort niet bij de stoel)' },
    hw: { ...HW.nl, frames: 'Zijframes', aprons: 'Dwarslatten', backrest: 'Rugleuning', seat: 'Zitting', fittings: 'Zittinghoekjes', shortScrews: 'Korte schroeven' },
    steps: [
      ['Zo ziet het eruit', 'Een PINNTORP-stoel van massief grenen, 42 × 49 cm en 90 cm hoog, met de zitting op 45 cm.', 'Tik op een onderdeel om de naam te zien.'],
      ['Controleer de onderdelen', 'Kijk of je de 2 zijframes, de 2 dwarslatten, de rugleuning, de zitting, 6 lange schroeven, 14 deuvels, 4 zittinghoekjes en 4 korte schroeven hebt.'],
      ['Dwarslatten op één zijframe', 'Druk in elke dwarslat 2 zittinghoekjes. Leg een zijframe op een deken en plaats de 2 dwarslatten met hun deuvels. (Handleiding: stappen 1 tot en met 3)', 'De hoekjes wijzen naar de binnenkant van de stoel, aan de kant van de zitting.'],
      ['Plaats de rugleuning', 'Zet de rugleuning met deuvels boven in het zijframe. (Handleiding: stap 4)'],
      ['Het andere zijframe', 'Laat het tweede zijframe op de deuvels zakken en zet het vast met 3 lange schroeven. (Handleiding: stap 5)', 'Draai alle 3 de schroeven er eerst losjes in voordat je ze aandraait.'],
      ['Draaien en vastschroeven', 'Draai de stoel om en draai de andere 3 lange schroeven in het eerste zijframe. (Handleiding: stap 6)'],
      ['Plaats de zitting', 'Leg de zitting ondersteboven op de rand van een tafel en zet de stoel er ondersteboven op, met de rugleuning over de rand. Leg de zitting in het midden. (Handleiding: stappen 7 en 8)', 'Leg er een deken onder, zodat er geen krassen op de zitting komen.', 'Houd de stoel vast: zolang hij niet vastgeschroefd is, kan hij van de tafel vallen.'],
      ['Schroef de zitting vast', 'Teken de gaten af door de hoekjes heen en draai de 4 korte schroeven erin. (Handleiding: stap 9)', 'Draai rustig aan: grenen is zacht.'],
      ['Zet hem rechtop', 'Zet de stoel op de vloer en controleer of alle vier de poten de grond raken. Wiebelt hij? Draai de lange schroeven iets losser, druk de stoel aan en draai ze weer vast.'],
      ['Klaar!', 'Je PINNTORP-stoel staat.', 'Draai de schroeven na ongeveer twee weken nog eens aan.']
    ]
  }
};

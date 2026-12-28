/* LACK mueble de TV 90 × 36 × 45 cm. Resume el manual AA-837205-7 (12 pasos); cada paso dice cuáles cubre.
   En el manual el mueble se apoya primero sobre un extremo y luego sobre el otro para poner los soportes
   (pasos 4 a 7); aquí se ven los cuatro a la vez. Grosores y altura de la balda aproximados. */
import { ICONS, HW, footer } from './comun.js';

const W = 90, D = 36, H = 45, TOP = 5, LEG = 5, SHELF = 19, ST = 1.6, Z0 = 60;
const MANUAL = 'AA-837205-7';

export default {
  build({ addPart, assembly, box, cyl, group, at, COL }) {
    const FULL = [105, 85, 185, 0, 20, D / 2], UP = [95, 105, 215, 0, 14, Z0];
    const steps = [
      { sec: 'preview', mode: 'final', cam: FULL, hw: [['destornillador', 'screwdriver'], ['destornillador', 'torx'], ['martillo', 'hammer'], ['lapiz', 'pencil'], ['taladro', 'drill']] },
      { sec: 'before', mode: 'explode', cam: [150, 115, 250, 0, 26, 25], hw: [['tablero', 'top', 1], ['pata', 'legs', 4], ['panel', 'shelf', 1], ['soporte', 'holders', 4], ['escuadra', 'wallFitting', 1]] },
      { sec: 'table', cam: UP, hw: [['carton', 'blanket'], ['tablero', 'top', 1], ['escuadra', 'wallFitting', 1], ['tornillo', 'screws', 2]] },
      { sec: 'table', cam: UP, hw: [['tornilloDoble', 'dscrews', 4]] },
      { sec: 'table', cam: UP, hw: [['pata', 'legs', 4]] },
      { sec: 'table', cam: [70, 75, 165, 0, 24, Z0], hw: [['soporte', 'holders', 4], ['tornillo', 'screws', 4], ['rail', 'template', 1], ['martillo', 'hammer'], ['destornillador', 'torx']] },
      { sec: 'table', cam: [95, 130, 215, 0, 15, 75], hw: [['panel', 'shelf', 1], ['tornillo', 'screws', 4], ['destornillador', 'screwdriver']] },
      { sec: 'wall', cam: [115, 95, 205, 0, 20, 35], hw: [['lapiz', 'pencil']] },
      { sec: 'wall', cam: [40, 12, 95, 0, 34, 3], hw: [['taladro', 'drill'], ['tornillo', 'wallScrews', 1], ['placa', 'hook', 1]] },
      { sec: 'done', mode: 'final', cam: FULL, hw: [] }
    ];
    // Coordenadas locales: de pie, trasera en z = 0 y suelo en y = 0.
    const body = assembly({
      staged: { p: [0, H, Z0 - D / 2], r: [0, 0, Math.PI] },
      via: [{ step: 6, p: [0, 0, 95], r: [-Math.PI / 2, 0, 0] }],
      final: { p: [0, 0, 0] }, moveStep: 7, arc: 30
    });
    const P = (key, obj, step, o = {}) => addPart({ key, obj, step, parent: body, ...o });
    P('top', box([-W / 2, H - TOP, 0], [W / 2, H, D], COL.white), 2, { enter: [0, -20, 0], explode: [0, 24, 10] });
    P('wallFitting', group(box([-2.5, H - TOP - .4, .2], [2.5, H - TOP, 4], COL.white, { edges: true }), box([-2.5, H - TOP - 6, .2], [2.5, H - TOP, .6], COL.white)), 2, { sub: 2, enter: [0, -16, 0], explode: [0, 14, 10] });
    const X = W / 2 - LEG / 2, legs = [[-X, LEG / 2], [X, LEG / 2], [X, D - LEG / 2], [-X, D - LEG / 2]];
    legs.forEach(([x, z], i) => {
      const e = [x * .25, 0, z > 18 ? 24 : 0], s = Math.sign(x), xi = x - s * LEG / 2;
      P('dscrew', at([x, H - TOP, z], cyl(.45, 7, COL.metal, [0, 0, 0], 'y', true)), 3, { sub: i, enter: [0, -12, 0], spin: 3, explode: [e[0], 13, e[2]] });
      P('leg', at([x, (H - TOP) / 2, z], box([-LEG / 2, -(H - TOP) / 2, -LEG / 2], [LEG / 2, (H - TOP) / 2, LEG / 2], COL.white)), 4, { n: i + 1, sub: i * 1.4, enter: [0, -26, 0], spin: 2, explode: e });
      P('holder', group(box([Math.min(xi, xi - s * .5), SHELF - ST - 2.4, z - 1], [Math.max(xi, xi - s * .5), SHELF - ST, z + 1], COL.metal, { metal: true, edges: false }), box([Math.min(xi, xi - s * 2.4), SHELF - ST - .4, z - 1], [Math.max(xi, xi - s * 2.4), SHELF - ST, z + 1], COL.metal, { metal: true, edges: false })), 5, { n: i + 1, sub: i, enter: [-s * 14, 0, 0], explode: [e[0] - s * 7, 0, e[2]] });
    });
    const xs = W / 2 - LEG - .2;
    P('shelf', box([-xs, SHELF - ST, .3], [xs, SHELF, D - .3], COL.white), 6, { sub: 9, enter: [0, 0, 45], explode: [0, 0, 62] });
    addPart({ key: 'wallScrew', step: 8, obj: cyl(.8, 2, COL.metal, [0, H - TOP - 3, 1], 'z', true), enter: [0, 0, 18], explode: [0, 14, 22] });
    addPart({ key: 'hook', step: 8, sub: 2.5, obj: box([-1.3, H - TOP - 5, .7], [1.3, H - TOP - 1, 1], COL.metal, { metal: true }), enter: [0, -12, 0], explode: [0, 14, 30] });
    addPart({ key: 'cover', step: 8, sub: 5, obj: box([-2.7, H - TOP - 6.2, .15], [2.7, H - TOP, 4.2], COL.white), enter: [0, 0, 16], explode: [0, 14, 42] });

    return {
      steps, texts: TEXTS, icons: ICONS, bounds: { w: W, h: H, d: D },
      ai: {
        about: `- LACK TV bench 90×36×45 cm (W×D×H), IKEA 006.255.21, paper manual ${MANUAL} (12 steps; the same manual covers the older 26 cm deep version).
- Parts: tabletop (light board with paper honeycomb filling), 4 legs with double-ended screws, 1 shelf on 4 metal holders, 1 plastic wall fitting with a metal hook plate and a cover, 1 marking template.
- Tools in the manual: Phillips and Torx screwdrivers, hammer, pencil.`,
        notes: [
          'This guide groups the manual’s steps; shelf height in the 3D model is approximate: the real height comes from the marking template in the box.',
          'Safety: it must be anchored to the wall; the wall screw is not included and depends on the wall. Limits from IKEA for the 36 cm deep version: TV up to 10 kg on top, 14 kg on the shelf.',
          'The legs are screwed by hand; don’t overtighten them.'
        ]
      }
    };
  }
};

const TEXTS = {
  es: {
    title: 'LACK mueble de TV · Montaje 3D', chips: [['LACK', 'mueble de TV 90 × 36 × 45 cm']], footer: footer('es', MANUAL),
    sec: { preview: 'Vista previa', before: 'Antes de empezar', table: 'Mueble LACK', wall: 'En su sitio y a la pared', done: 'Terminado' },
    pn: { top: 'Tablero', wallFitting: 'Pieza de pared', dscrew: 'Tornillo de doble rosca', leg: 'Pata {n}', holder: 'Soporte de balda {n}', shelf: 'Balda', wallScrew: 'Tornillo de pared', hook: 'Placa de enganche', cover: 'Tapa' },
    hw: { ...HW.es, shelf: 'Balda', holders: 'Soportes de balda', wallFitting: 'Pieza de pared', template: 'Plantilla para marcar', hook: 'Placa de enganche' },
    steps: [
      ['Así quedará', 'Un mueble de TV LACK de 90 cm de ancho, 36 de fondo y 45 de alto, con una balda.', 'Toca cualquier pieza para ver su nombre.'],
      ['Revisa las piezas', 'Comprueba que tienes el tablero, las 4 patas, la balda, los 4 soportes, la pieza de pared y la plantilla para marcar.'],
      ['Pieza de pared', 'Pon el tablero boca abajo sobre una manta y atornilla la pieza de pared en el centro del borde trasero, con 2 tornillos. (Manual: paso 1)'],
      ['Tornillos en las esquinas', 'Enrosca a mano un tornillo de doble rosca en cada esquina. (Manual: paso 2)'],
      ['Enrosca las patas', 'Coloca cada pata sobre su tornillo y gírala a mano hasta que quede firme. (Manual: paso 3)', 'Las caras de las patas deben quedar alineadas con el tablero. No las fuerces.'],
      ['Soportes de la balda', 'Pon la plantilla sobre la cara interior de cada pata, marca los agujeros y atornilla un soporte en cada una. (Manual: pasos 4 a 7)', 'Para trabajar cómodo, apoya el mueble sobre un extremo, pon 2 soportes y repite con el otro.'],
      ['Coloca la balda', 'Tumba el mueble sobre su lado trasero, mete la balda entre las patas y atorníllala a los 4 soportes. (Manual: pasos 8 y 9)', 'Para los soportes y para la balda hay dos tornillos distintos: compáralos con el dibujo.'],
      ['Ponlo en su sitio', 'Pon el mueble de pie contra la pared y marca con lápiz el agujero de la pieza de pared. (Manual: paso 10)'],
      ['Fíjalo a la pared', 'Pon en la marca un tornillo adecuado para tu pared. Acerca el mueble, engancha la placa metálica, aprieta y coloca la tapa. (Manual: pasos 11 y 12)', 'El tornillo de pared no viene en la caja.', 'Un mueble con un televisor encima puede volcar. No te saltes este paso.'],
      ['¡Listo!', 'Tu mueble LACK está montado. Aguanta un televisor de hasta 10 kg encima y 14 kg en la balda.']
    ]
  },
  en: {
    title: 'LACK TV bench · Assembly 3D', chips: [['LACK', 'TV bench 90 × 36 × 45 cm']], footer: footer('en', MANUAL),
    sec: { preview: 'Preview', before: 'Before you start', table: 'LACK bench', wall: 'In place and fixed to the wall', done: 'Finished' },
    pn: { top: 'Tabletop', wallFitting: 'Wall fitting', dscrew: 'Double-ended screw', leg: 'Leg {n}', holder: 'Shelf holder {n}', shelf: 'Shelf', wallScrew: 'Wall screw', hook: 'Hook plate', cover: 'Cover' },
    hw: { ...HW.en, shelf: 'Shelf', holders: 'Shelf holders', wallFitting: 'Wall fitting', template: 'Marking template', hook: 'Hook plate' },
    steps: [
      ['Here’s the result', 'A LACK TV bench, 90 cm wide, 36 cm deep and 45 cm high, with one shelf.', 'Tap any part to see its name.'],
      ['Check the parts', 'Make sure you have the tabletop, the 4 legs, the shelf, the 4 shelf holders, the wall fitting and the marking template.'],
      ['Wall fitting', 'Lay the tabletop face down on a blanket and screw the wall fitting to the middle of the back edge with 2 screws. (Manual: step 1)'],
      ['Screws in the corners', 'By hand, screw a double-ended screw into each corner. (Manual: step 2)'],
      ['Screw on the legs', 'Put each leg on its screw and turn it by hand until it’s firm. (Manual: step 3)', 'The faces of the legs should line up with the tabletop. Don’t force them.'],
      ['Shelf holders', 'Place the template on the inner face of each leg, mark the holes and screw a holder onto each one. (Manual: steps 4 to 7)', 'To work comfortably, stand the bench on one end, fit 2 holders and repeat at the other end.'],
      ['Fit the shelf', 'Lay the bench on its back, slide the shelf between the legs and screw it to the 4 holders. (Manual: steps 8 and 9)', 'The holders and the shelf use two different screws: compare them with the drawing.'],
      ['Put it in place', 'Stand the bench against the wall and mark the hole of the wall fitting with a pencil. (Manual: step 10)'],
      ['Fix it to the wall', 'Put a screw that suits your wall on the mark. Move the bench up to it, hook on the metal plate, tighten and fit the cover. (Manual: steps 11 and 12)', 'The wall screw is not in the box.', 'A bench with a TV on top can tip over. Don’t skip this step.'],
      ['Done!', 'Your LACK bench is assembled. It holds a TV of up to 10 kg on top and 14 kg on the shelf.']
    ]
  },
  fr: {
    title: 'LACK banc TV · Montage 3D', chips: [['LACK', 'banc TV 90 × 36 × 45 cm']], footer: footer('fr', MANUAL),
    sec: { preview: 'Aperçu', before: 'Avant de commencer', table: 'Banc LACK', wall: 'En place et fixé au mur', done: 'Terminé' },
    pn: { top: 'Plateau', wallFitting: 'Fixation murale', dscrew: 'Vis à double filetage', leg: 'Pied {n}', holder: 'Support de tablette {n}', shelf: 'Tablette', wallScrew: 'Vis murale', hook: 'Plaque d’accrochage', cover: 'Cache' },
    hw: { ...HW.fr, shelf: 'Tablette', holders: 'Supports de tablette', wallFitting: 'Fixation murale', template: 'Gabarit de marquage', hook: 'Plaque d’accrochage' },
    steps: [
      ['Voici le résultat', 'Un banc TV LACK de 90 cm de large, 36 de profondeur et 45 de haut, avec une tablette.', 'Touchez une pièce pour voir son nom.'],
      ['Vérifiez les pièces', 'Vérifiez que vous avez le plateau, les 4 pieds, la tablette, les 4 supports, la fixation murale et le gabarit de marquage.'],
      ['Fixation murale', 'Posez le plateau à l’envers sur une couverture et vissez la fixation murale au milieu du bord arrière avec 2 vis. (Notice : étape 1)'],
      ['Vis dans les coins', 'À la main, vissez une vis à double filetage dans chaque coin. (Notice : étape 2)'],
      ['Vissez les pieds', 'Placez chaque pied sur sa vis et tournez-le à la main jusqu’à ce qu’il soit bien ferme. (Notice : étape 3)', 'Les faces des pieds doivent être alignées avec le plateau. Ne forcez pas.'],
      ['Supports de la tablette', 'Posez le gabarit sur la face intérieure de chaque pied, marquez les trous et vissez un support sur chacun. (Notice : étapes 4 à 7)', 'Pour travailler à l’aise, posez le banc sur une extrémité, fixez 2 supports, puis recommencez de l’autre côté.'],
      ['Placez la tablette', 'Couchez le banc sur l’arrière, glissez la tablette entre les pieds et vissez-la aux 4 supports. (Notice : étapes 8 et 9)', 'Les supports et la tablette utilisent deux vis différentes : comparez-les avec le dessin.'],
      ['Mettez-le en place', 'Dressez le banc contre le mur et marquez au crayon le trou de la fixation murale. (Notice : étape 10)'],
      ['Fixez-le au mur', 'Mettez sur le repère une vis adaptée à votre mur. Approchez le banc, accrochez la plaque métallique, serrez et posez le cache. (Notice : étapes 11 et 12)', 'La vis murale n’est pas dans la boîte.', 'Un banc avec un téléviseur dessus peut basculer. Ne sautez pas cette étape.'],
      ['C’est fini !', 'Votre banc LACK est monté. Il supporte un téléviseur de 10 kg maximum sur le dessus et 14 kg sur la tablette.']
    ]
  },
  nl: {
    title: 'LACK tv-meubel · Montage 3D', chips: [['LACK', 'tv-meubel 90 × 36 × 45 cm']], footer: footer('nl', MANUAL),
    sec: { preview: 'Voorbeeld', before: 'Voordat je begint', table: 'LACK-meubel', wall: 'Op zijn plaats en vast aan de muur', done: 'Klaar' },
    pn: { top: 'Bovenblad', wallFitting: 'Muurbevestiging', dscrew: 'Dubbele draadbout', leg: 'Poot {n}', holder: 'Plankdrager {n}', shelf: 'Plank', wallScrew: 'Muurschroef', hook: 'Haakplaatje', cover: 'Afdekkapje' },
    hw: { ...HW.nl, top: 'Bovenblad', shelf: 'Plank', holders: 'Plankdragers', wallFitting: 'Muurbevestiging', template: 'Aftekenmal', hook: 'Haakplaatje' },
    steps: [
      ['Zo ziet het eruit', 'Een LACK-tv-meubel van 90 cm breed, 36 cm diep en 45 cm hoog, met één plank.', 'Tik op een onderdeel om de naam te zien.'],
      ['Controleer de onderdelen', 'Kijk of je het bovenblad, de 4 poten, de plank, de 4 plankdragers, de muurbevestiging en de aftekenmal hebt.'],
      ['Muurbevestiging', 'Leg het bovenblad ondersteboven op een deken en schroef de muurbevestiging met 2 schroeven in het midden van de achterrand. (Handleiding: stap 1)'],
      ['Schroeven in de hoeken', 'Draai met de hand in elke hoek een dubbele draadbout. (Handleiding: stap 2)'],
      ['Draai de poten erop', 'Zet elke poot op zijn draadbout en draai hem met de hand tot hij stevig vastzit. (Handleiding: stap 3)', 'De zijkanten van de poten moeten gelijk lopen met het blad. Forceer niets.'],
      ['Plankdragers', 'Leg de mal op de binnenkant van elke poot, teken de gaten af en schroef op elke poot een drager. (Handleiding: stappen 4 tot en met 7)', 'Zet het meubel op één uiteinde, plaats 2 dragers en doe daarna hetzelfde aan de andere kant.'],
      ['Plaats de plank', 'Leg het meubel op de achterkant, schuif de plank tussen de poten en schroef hem vast aan de 4 dragers. (Handleiding: stappen 8 en 9)', 'Voor de dragers en de plank zijn er twee verschillende schroeven: vergelijk ze met de tekening.'],
      ['Zet het op zijn plaats', 'Zet het meubel rechtop tegen de muur en teken met potlood het gat van de muurbevestiging af. (Handleiding: stap 10)'],
      ['Maak het vast aan de muur', 'Draai op de markering een schroef die bij je muur past. Schuif het meubel ernaartoe, haak het metalen plaatje vast, draai aan en plaats het kapje. (Handleiding: stappen 11 en 12)', 'De muurschroef zit niet in de doos.', 'Een meubel met een tv erop kan omvallen. Sla deze stap niet over.'],
      ['Klaar!', 'Je LACK-meubel staat. Het draagt bovenop een tv tot 10 kg en 14 kg op de plank.']
    ]
  }
};

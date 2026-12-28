/* NEIDEN estructura de cama 90 × 200 cm, pino macizo (94 × 205 cm). Resume el manual AA-2044866-4 (14 pasos);
   cada paso dice cuáles cubre. El somier de láminas no viene incluido, pero se dibuja en el último paso.
   Secciones de las maderas y altura exacta de los largueros aproximadas. */
import { ICONS, HW, footer } from './comun.js';

const W = 94, L = 205, HEAD = 65, FOOT = 30, T = 2.4, X = W / 2, XI = X - T;
const MANUAL = 'AA-2044866-4';

export default {
  build({ addPart, assembly, box, cyl, group, COL }) {
    const FULL = [215, 150, 390, 0, 14, 100], FLOOR = [135, 185, 370, 0, 0, 172];
    const steps = [
      { sec: 'preview', mode: 'final', cam: FULL, hw: [['personas', 'people', 2], ['destornillador', 'screwdrivers'], ['allen', 'allen']] },
      { sec: 'before', mode: 'explode', cam: [280, 230, 500, 0, 20, 110], hw: [['panel', 'crossbars', 3], ['pata', 'legs', 4], ['rail', 'siderails', 2], ['rail', 'midbeam', 1], ['escuadra', 'fittings', 2]] },
      { sec: 'ends', cam: FLOOR, hw: [['panel', 'crossbars', 3], ['espiga', 'dowels'], ['tornillo', 'shortScrews'], ['allen', 'allen']] },
      { sec: 'ends', cam: FLOOR, hw: [['pata', 'legs', 4], ['espiga', 'dowels'], ['tornillo', 'longScrews', 12], ['allen', 'allen']] },
      { sec: 'frame', cam: [190, 150, 380, 0, 20, 95], hw: [['personas', 'people', 2], ['rail', 'siderails', 2], ['tornillo', 'bolts', 2], ['excentrica', 'barrels', 2], ['destornillador', 'flat']] },
      { sec: 'frame', cam: [170, 140, 380, 0, 14, 120], hw: [['personas', 'people', 2], ['tornillo', 'bolts', 2], ['excentrica', 'barrels', 2]] },
      { sec: 'frame', cam: [35, 72, 100, -30, 20, 14], hw: [['tornillo', 'shortScrews', 4], ['allen', 'allen']] },
      { sec: 'frame', cam: [110, 125, 235, 0, 16, 100], hw: [['rail', 'midbeam', 1], ['escuadra', 'fittings', 2], ['tornillo', 'screws', 6], ['destornillador', 'screwdriver']] },
      { sec: 'base', cam: [170, 190, 340, 0, 20, 100], hw: [['lamas', 'slats', 1], ['espiga', 'dowels', 4]] },
      { sec: 'done', mode: 'final', cam: FULL, hw: [] }
    ];

    // Cabecero y piecero: se montan tumbados. Local: y hacia arriba, cara exterior en z = 0 (el interior de la cama es z positiva).
    const head = assembly({ staged: { p: [0, .1, 185], r: [-Math.PI / 2, 0, 0] }, final: { p: [0, 0, 0] }, moveStep: 4, arc: 25 });
    const foot = assembly({ staged: { p: [0, .1, 232], r: [-Math.PI / 2, 0, 0] }, final: { p: [0, 0, L], r: [0, Math.PI, 0] }, moveStep: 5, arc: 25 });
    const end = (g, n0, h, isHead) => {
      const P = (key, obj, step, o) => addPart({ key, obj, step, parent: g, ...o });
      const ez = isHead ? 0 : -45;
      if (isHead) P('headTop', group(box([-XI, 53, 2], [XI, 63, 4.2], COL.wood), box([-XI, 60, 4.2], [XI, 63, 5.4], COL.wood)), 2, { enter: [0, 0, 25], explode: [0, 12, ez] });
      P(isHead ? 'headLow' : 'footBar', group(box([-XI, 20, .4], [XI, 30, 2.6], COL.wood), box([-XI, 20, 2.6], [XI, 24, 4.8], COL.wood)), 2, { sub: isHead ? 1.2 : 2.4, enter: [0, 0, 25], explode: [0, 0, ez] });
      [-1, 1].forEach((s, i) => P('leg', group(
        box([s < 0 ? -X : XI, 0, 0], [s < 0 ? -XI : X, h, 9], COL.wood),
        box([s < 0 ? -XI : XI - 2.2, 8, 5], [s < 0 ? -XI + 2.2 : XI, 20, 24], COL.wood)
      ), 3, { n: n0 + i, sub: i * 1.2 + (isHead ? 0 : 2.4), enter: [s * 35, 0, 0], explode: [s * 18, 0, ez] }));
      P('longScrews', group(...[-1, 1].flatMap(s => (isHead ? [22, 28, 55, 61] : [22, 28]).map(y => cyl(.75, .4, COL.metal, [s * (X + .15), y, 2.2], 'x', true)))), 3, { sub: isHead ? 5 : 6, enter: [0, 0, 14], explode: [0, 0, ez] });
    };
    end(head, 1, HEAD, true);
    end(foot, 3, FOOT, false);

    [-1, 1].forEach((s, i) => {
      addPart({ key: 'siderail', n: i + 1, step: 4, sub: 11 + i * 2, enter: [s * 40, 0, 0], explode: [s * 45, 0, 22], obj: group(
        box([s < 0 ? -X : XI, 20, 9.1], [s < 0 ? -XI : X, 30, L - 9.1], COL.wood),
        box([s < 0 ? -XI : XI - 2.2, 20, 5], [s < 0 ? -XI + 2.2 : XI, 24, L - 5], COL.wood)) });
      // Tornillos de refuerzo: atraviesan el listón hasta el larguero, junto a cada pata.
      addPart({ key: 'extra', step: 6, sub: i * 1.5, enter: [-s * 16, 0, 0], explode: [s * 34, 0, 22], obj: group(...[16, L - 16].map(z => cyl(.7, .5, COL.dark, [s * (XI - 2.3), 22, z], 'x', true))) });
      addPart({ key: 'fitting', step: 7, sub: 3 + i, enter: [0, 14, 0], explode: [s * 22, 0, 22], obj: group(
        box([s < 0 ? -XI + 2.2 : XI - 2.6, 19, 97], [s < 0 ? -XI + 2.6 : XI - 2.2, 24, 107], COL.metal, { metal: true }),
        box([s < 0 ? -XI + 2.2 : XI - 7, 23.4, 99.5], [s < 0 ? -XI + 7 : XI - 2.2, 23.8, 104.5], COL.metal, { metal: true })) });
    });
    addPart({ key: 'midbeam', step: 7, enter: [0, 35, 0], explode: [0, 0, 22], obj: box([-XI + 2.4, 19, 100], [XI - 2.4, 23.4, 104], COL.wood) });
    const slats = Array.from({ length: 16 }, (_, i) => box([-XI + .4, 24, 11 + i * 12], [XI - .4, 25, 17.8 + i * 12], '#f3ead6'));
    slats.push(...[-30, 30].map(x => box([x - 1, 25, 11], [x + 1, 25.2, 197.8], '#8d949c', { edges: false })));
    addPart({ key: 'slats', step: 8, enter: [0, 60, 0], explode: [0, 48, 22], obj: group(...slats) });

    return {
      steps, texts: TEXTS, icons: ICONS, bounds: { w: W, h: HEAD, d: L },
      ai: {
        about: `- NEIDEN bed frame for a 90×200 cm mattress, solid pine, 94×205 cm, headboard 65 cm, footboard 30 cm, IKEA 403.952.45, paper manual ${MANUAL} (14 steps).
- Parts: 3 crossbars (2 for the headboard, 1 for the footboard, each made of 2 strips), 4 legs with an inner block, 2 side rails, 1 middle crossbar with 2 metal fittings.
- Slatted base and mattress are NOT included (for example LURÖY 90×200).
- Fittings in the manual: 4 long bolts with 4 barrel nuts, 12 long screws, 10 short Allen screws, 18 + 10 dowels, 2 + 4 small screws, 2 metal fittings, 2 Allen keys and a plastic handle for one of them.
- Tools in the manual: flat and Phillips screwdrivers.`,
        notes: [
          'This guide groups the manual’s steps; wood sections in the 3D model are approximate. If the person’s paper manual differs, the manual is right.',
          'Manual step 14: with a roll-out slatted base, 4 dowels go into the ledge to hold it in place; with a one-piece base (sprung frame or thick base) those dowels are left out.',
          'Re-tighten the screws when needed. The pine is untreated and can be oiled, varnished or painted.'
        ]
      }
    };
  }
};

const TEXTS = {
  es: {
    title: 'NEIDEN cama 90 × 200 · Montaje 3D', chips: [['NEIDEN', 'cama para colchón de 90 × 200 cm']], footer: footer('es', MANUAL),
    sec: { preview: 'Vista previa', before: 'Antes de empezar', ends: 'Cabecero y piecero', frame: 'Estructura', base: 'Somier', done: 'Terminado' },
    pn: { headTop: 'Travesaño superior del cabecero', headLow: 'Travesaño inferior del cabecero', footBar: 'Travesaño del piecero', leg: 'Pata {n}', longScrews: 'Tornillos largos', siderail: 'Larguero {n}', extra: 'Tornillos de refuerzo', fitting: 'Pieza metálica', midbeam: 'Travesaño central', slats: 'Somier de láminas (no incluido)' },
    hw: { ...HW.es, crossbars: 'Travesaños', siderails: 'Largueros', midbeam: 'Travesaño central', fittings: 'Piezas metálicas', shortScrews: 'Tornillos cortos Allen', bolts: 'Pernos largos', barrels: 'Tuercas cilíndricas', slats: 'Somier de láminas (no incluido)' },
    steps: [
      ['Así quedará', 'Una cama NEIDEN de pino para un colchón de 90 × 200 cm. Ocupa 94 × 205 cm y el cabecero mide 65 cm de alto.', 'El somier y el colchón se compran aparte. Aquí se dibuja un somier de láminas para que veas dónde va.'],
      ['Revisa las piezas', 'Comprueba que tienes los listones de los 3 travesaños, las 4 patas con sus tacos, los 2 largueros, el travesaño central y las 2 piezas metálicas.', 'Monta la cama en la habitación donde se va a quedar.'],
      ['Prepara los travesaños', 'Une los listones de cada travesaño con espigas y tornillos cortos. Después pon las espigas en los extremos. Hay 2 para el cabecero y 1 para el piecero. (Manual: pasos 1 a 4)'],
      ['Pon las patas', 'Atornilla el taco interior de cada pata y une las patas a los travesaños con los 12 tornillos largos. (Manual: pasos 5 a 7)', 'Las patas altas son las del cabecero. Los tacos quedan hacia el interior de la cama.'],
      ['Levanta el cabecero', 'Pon el cabecero de pie, encaja los 2 largueros y fíjalos con un perno largo y una tuerca cilíndrica en cada lado. (Manual: pasos 8 y 9)', 'Con el destornillador plano gira la tuerca hasta que su agujero mire hacia el perno.'],
      ['Pon el piecero', 'Encaja el piecero en el otro extremo de los largueros y fíjalo igual, con 2 pernos y 2 tuercas. (Manual: paso 10)'],
      ['Tornillos de refuerzo', 'Pon un tornillo corto en cada esquina, desde dentro de la cama. Después aprieta también los 4 pernos. (Manual: paso 11)'],
      ['Travesaño central', 'Atornilla una pieza metálica en cada extremo del travesaño, apóyalo en el centro de los largueros y atorníllalo. (Manual: pasos 12 y 13)', null, 'Sin este travesaño el somier no tiene apoyo en el centro. No lo dejes sin poner.'],
      ['Coloca el somier', 'Desenrolla el somier de láminas sobre los listones. Si es enrollable, pon antes las 4 espigas que lo sujetan. (Manual: paso 14)', 'Con un somier de una pieza, esas 4 espigas no se ponen.'],
      ['¡Listo!', 'Tu cama NEIDEN está montada. Pon el colchón y a dormir.', 'Vuelve a apretar los tornillos de vez en cuando, sobre todo si la cama cruje.']
    ]
  },
  en: {
    title: 'NEIDEN bed 90 × 200 · Assembly 3D', chips: [['NEIDEN', 'bed frame for a 90 × 200 cm mattress']], footer: footer('en', MANUAL),
    sec: { preview: 'Preview', before: 'Before you start', ends: 'Headboard and footboard', frame: 'Frame', base: 'Slatted base', done: 'Finished' },
    pn: { headTop: 'Headboard top bar', headLow: 'Headboard lower bar', footBar: 'Footboard bar', leg: 'Leg {n}', longScrews: 'Long screws', siderail: 'Side rail {n}', extra: 'Reinforcing screws', fitting: 'Metal fitting', midbeam: 'Middle crossbar', slats: 'Slatted base (not included)' },
    hw: { ...HW.en, crossbars: 'Crossbars', siderails: 'Side rails', midbeam: 'Middle crossbar', fittings: 'Metal fittings', shortScrews: 'Short Allen screws', bolts: 'Long bolts', barrels: 'Barrel nuts', slats: 'Slatted base (not included)' },
    steps: [
      ['Here’s the result', 'A NEIDEN bed frame in pine for a 90 × 200 cm mattress. It takes up 94 × 205 cm and the headboard is 65 cm high.', 'The slatted base and mattress are sold separately. A slatted base is drawn here so you can see where it goes.'],
      ['Check the parts', 'Make sure you have the strips for the 3 crossbars, the 4 legs with their blocks, the 2 side rails, the middle crossbar and the 2 metal fittings.', 'Assemble the bed in the room where it’s going to stay.'],
      ['Prepare the crossbars', 'Join the strips of each crossbar with dowels and short screws. Then put the dowels in the ends. There are 2 for the headboard and 1 for the footboard. (Manual: steps 1 to 4)'],
      ['Add the legs', 'Screw the inner block onto each leg and join the legs to the crossbars with the 12 long screws. (Manual: steps 5 to 7)', 'The tall legs belong to the headboard. The blocks face the inside of the bed.'],
      ['Raise the headboard', 'Stand the headboard up, fit the 2 side rails and fix each one with a long bolt and a barrel nut. (Manual: steps 8 and 9)', 'Use the flat screwdriver to turn the nut until its hole faces the bolt.'],
      ['Add the footboard', 'Fit the footboard to the other end of the side rails and fix it the same way, with 2 bolts and 2 nuts. (Manual: step 10)'],
      ['Reinforcing screws', 'Fit a short screw in each corner, from inside the bed. Then tighten the 4 bolts too. (Manual: step 11)'],
      ['Middle crossbar', 'Screw a metal fitting to each end of the crossbar, rest it at the middle of the side rails and screw it down. (Manual: steps 12 and 13)', null, 'Without this crossbar the slatted base has no support in the middle. Don’t leave it out.'],
      ['Put in the slatted base', 'Roll out the slatted base on the ledges. If it’s a roll-out base, first fit the 4 dowels that hold it in place. (Manual: step 14)', 'With a one-piece base, leave those 4 dowels out.'],
      ['Done!', 'Your NEIDEN bed is assembled. Add the mattress and sleep well.', 'Re-tighten the screws now and then, especially if the bed creaks.']
    ]
  },
  fr: {
    title: 'NEIDEN lit 90 × 200 · Montage 3D', chips: [['NEIDEN', 'cadre de lit pour matelas 90 × 200 cm']], footer: footer('fr', MANUAL),
    sec: { preview: 'Aperçu', before: 'Avant de commencer', ends: 'Tête et pied de lit', frame: 'Structure', base: 'Sommier', done: 'Terminé' },
    pn: { headTop: 'Traverse supérieure de la tête de lit', headLow: 'Traverse inférieure de la tête de lit', footBar: 'Traverse du pied de lit', leg: 'Pied {n}', longScrews: 'Vis longues', siderail: 'Longeron {n}', extra: 'Vis de renfort', fitting: 'Ferrure', midbeam: 'Traverse centrale', slats: 'Sommier à lattes (non inclus)' },
    hw: { ...HW.fr, crossbars: 'Traverses', siderails: 'Longerons', midbeam: 'Traverse centrale', fittings: 'Ferrures', shortScrews: 'Vis Allen courtes', bolts: 'Boulons longs', barrels: 'Écrous cylindriques', slats: 'Sommier à lattes (non inclus)' },
    steps: [
      ['Voici le résultat', 'Un lit NEIDEN en pin pour un matelas de 90 × 200 cm. Il occupe 94 × 205 cm et la tête de lit mesure 65 cm de haut.', 'Le sommier et le matelas sont vendus séparément. Un sommier à lattes est dessiné ici pour montrer sa place.'],
      ['Vérifiez les pièces', 'Vérifiez que vous avez les tasseaux des 3 traverses, les 4 pieds avec leurs blocs, les 2 longerons, la traverse centrale et les 2 ferrures.', 'Montez le lit dans la pièce où il va rester.'],
      ['Préparez les traverses', 'Assemblez les tasseaux de chaque traverse avec des tourillons et des vis courtes. Mettez ensuite les tourillons aux extrémités. Il y en a 2 pour la tête et 1 pour le pied de lit. (Notice : étapes 1 à 4)'],
      ['Posez les pieds', 'Vissez le bloc intérieur de chaque pied, puis assemblez les pieds aux traverses avec les 12 vis longues. (Notice : étapes 5 à 7)', 'Les pieds hauts vont à la tête de lit. Les blocs sont tournés vers l’intérieur du lit.'],
      ['Relevez la tête de lit', 'Dressez la tête de lit, emboîtez les 2 longerons et fixez chacun avec un boulon long et un écrou cylindrique. (Notice : étapes 8 et 9)', 'Avec le tournevis plat, tournez l’écrou jusqu’à ce que son trou soit face au boulon.'],
      ['Posez le pied de lit', 'Emboîtez le pied de lit à l’autre bout des longerons et fixez-le de la même façon, avec 2 boulons et 2 écrous. (Notice : étape 10)'],
      ['Vis de renfort', 'Mettez une vis courte à chaque coin, depuis l’intérieur du lit. Serrez ensuite aussi les 4 boulons. (Notice : étape 11)'],
      ['Traverse centrale', 'Vissez une ferrure à chaque extrémité de la traverse, posez-la au milieu des longerons et vissez-la. (Notice : étapes 12 et 13)', null, 'Sans cette traverse, le sommier n’est pas soutenu au milieu. Ne l’oubliez pas.'],
      ['Placez le sommier', 'Déroulez le sommier à lattes sur les tasseaux. S’il est à dérouler, mettez d’abord les 4 tourillons qui le retiennent. (Notice : étape 14)', 'Avec un sommier d’une seule pièce, ne mettez pas ces 4 tourillons.'],
      ['C’est fini !', 'Votre lit NEIDEN est monté. Ajoutez le matelas et bonne nuit.', 'Resserrez les vis de temps en temps, surtout si le lit grince.']
    ]
  },
  nl: {
    title: 'NEIDEN bed 90 × 200 · Montage 3D', chips: [['NEIDEN', 'bedframe voor een matras van 90 × 200 cm']], footer: footer('nl', MANUAL),
    sec: { preview: 'Voorbeeld', before: 'Voordat je begint', ends: 'Hoofd- en voeteneinde', frame: 'Frame', base: 'Lattenbodem', done: 'Klaar' },
    pn: { headTop: 'Bovenste dwarsbalk hoofdeinde', headLow: 'Onderste dwarsbalk hoofdeinde', footBar: 'Dwarsbalk voeteneinde', leg: 'Poot {n}', longScrews: 'Lange schroeven', siderail: 'Zijbalk {n}', extra: 'Verstevigingsschroeven', fitting: 'Metalen beslag', midbeam: 'Middenbalk', slats: 'Lattenbodem (niet meegeleverd)' },
    hw: { ...HW.nl, crossbars: 'Dwarsbalken', siderails: 'Zijbalken', midbeam: 'Middenbalk', fittings: 'Metalen beslag', shortScrews: 'Korte inbusschroeven', bolts: 'Lange bouten', barrels: 'Cilindermoeren', slats: 'Lattenbodem (niet meegeleverd)' },
    steps: [
      ['Zo ziet het eruit', 'Een NEIDEN-bed van grenen voor een matras van 90 × 200 cm. Het neemt 94 × 205 cm in en het hoofdeinde is 65 cm hoog.', 'De lattenbodem en het matras koop je apart. Hier is een lattenbodem getekend, zodat je ziet waar hij komt.'],
      ['Controleer de onderdelen', 'Kijk of je de latten van de 3 dwarsbalken, de 4 poten met hun blokjes, de 2 zijbalken, de middenbalk en de 2 stukken metalen beslag hebt.', 'Zet het bed in elkaar in de kamer waar het blijft staan.'],
      ['Maak de dwarsbalken', 'Verbind de latten van elke dwarsbalk met deuvels en korte schroeven. Zet daarna de deuvels in de uiteinden. Er zijn er 2 voor het hoofdeinde en 1 voor het voeteneinde. (Handleiding: stappen 1 tot en met 4)'],
      ['Zet de poten erop', 'Schroef het blokje aan de binnenkant van elke poot vast en verbind de poten met de dwarsbalken met de 12 lange schroeven. (Handleiding: stappen 5 tot en met 7)', 'De hoge poten horen bij het hoofdeinde. De blokjes wijzen naar de binnenkant van het bed.'],
      ['Zet het hoofdeinde rechtop', 'Zet het hoofdeinde rechtop, plaats de 2 zijbalken en zet elke balk vast met een lange bout en een cilindermoer. (Handleiding: stappen 8 en 9)', 'Draai de moer met de platte schroevendraaier tot het gat naar de bout wijst.'],
      ['Plaats het voeteneinde', 'Zet het voeteneinde aan de andere kant van de zijbalken en maak het op dezelfde manier vast, met 2 bouten en 2 moeren. (Handleiding: stap 10)'],
      ['Verstevigingsschroeven', 'Draai in elke hoek een korte schroef, vanaf de binnenkant van het bed. Draai daarna ook de 4 bouten aan. (Handleiding: stap 11)'],
      ['Middenbalk', 'Schroef aan elk uiteinde van de middenbalk een stuk beslag, leg hem in het midden op de zijbalken en schroef hem vast. (Handleiding: stappen 12 en 13)', null, 'Zonder deze balk wordt de lattenbodem in het midden niet ondersteund. Laat hem niet weg.'],
      ['Leg de lattenbodem erin', 'Rol de lattenbodem uit op de randen. Is het een oprolbare bodem, plaats dan eerst de 4 deuvels die hem tegenhouden. (Handleiding: stap 14)', 'Bij een lattenbodem uit één stuk laat je die 4 deuvels weg.'],
      ['Klaar!', 'Je NEIDEN-bed staat. Matras erop en slaap lekker.', 'Draai de schroeven af en toe nog eens aan, vooral als het bed kraakt.']
    ]
  }
};

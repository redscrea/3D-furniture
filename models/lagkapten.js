/* LAGKAPTEN tablero 120 × 60 cm + 4 patas ADILS, 73 cm de alto. Resume el manual de la pata (AA-844478-7, 2 pasos).
   Grosor del tablero (73 − 70 cm), diámetros y posición de las patas aproximados. */
import { ICONS, HW, footer } from './comun.js';

const W = 120, D = 60, H = 73, TOP = 3, Z0 = 36;
const MANUAL = 'AA-844478-7';

export default {
  build({ addPart, assembly, box, cyl, group, at, COL }) {
    const FULL = [130, 135, 240, 0, 36, Z0];
    const steps = [
      { sec: 'preview', mode: 'final', cam: FULL, hw: [['personas', 'people', 2], ['destornillador', 'screwdriver'], ['carton', 'blanket']] },
      { sec: 'before', mode: 'explode', cam: [170, 160, 300, 0, 42, Z0], hw: [['tablero', 'top', 1], ['pata', 'legs', 4], ['placa', 'plates', 4], ['tornillo', 'screws', 20]] },
      { sec: 'desk', cam: [100, 130, 210, 0, 4, Z0], hw: [['carton', 'blanket'], ['tablero', 'top', 1]] },
      { sec: 'desk', cam: [90, 110, 180, 0, 5, Z0], hw: [['placa', 'plates', 4], ['tornillo', 'screws', 20], ['destornillador', 'screwdriver']] },
      { sec: 'desk', cam: [130, 160, 250, 0, 32, Z0], hw: [['pata', 'legs', 4]] },
      { sec: 'desk', cam: [150, 130, 270, 0, 36, Z0], hw: [['personas', 'people', 2]] },
      { sec: 'desk', cam: [80, 40, 160, 0, 14, Z0], hw: [['nivel', 'level']] },
      { sec: 'done', mode: 'final', cam: FULL, hw: [] }
    ];
    const desk = assembly({ staged: { p: [0, .1, Z0], r: [0, 0, Math.PI] }, final: { p: [0, H, Z0] }, moveStep: 5, arc: 45 });
    const P = (key, obj, step, o = {}) => addPart({ key, obj, step, parent: desk, ...o });
    P('top', box([-W / 2, -TOP, -D / 2], [W / 2, 0, D / 2], COL.white), 2, { enter: [0, -25, 0], explode: [0, 26, 0] });
    const corners = [[-52, -22], [52, -22], [52, 22], [-52, 22]];
    corners.forEach(([x, z], i) => {
      const e = [x * .25, 0, z * .4];
      P('plate', at([x, -TOP - .25, z], cyl(5.5, .5, COL.metal, [0, 0, 0], 'y', true)), 3, { n: i + 1, sub: i, enter: [0, -18, 0], explode: [e[0], 13, e[2]] });
      P('screws', group(...[0, 1, 2, 3, 4].map(k => { const a = k * Math.PI * 2 / 5; return cyl(.45, .5, COL.dark, [x + 4.3 * Math.cos(a), -TOP - .7, z + 4.3 * Math.sin(a)], 'y', true); })), 3, { sub: 4 + i, enter: [0, -12, 0], explode: [e[0], 8, e[2]] });
      P('leg', at([x, -TOP - 35, z], cyl(2, 69, COL.white, [0, -.2, 0], 'y', true)), 4, { n: i + 1, sub: i * 1.4, enter: [0, -28, 0], spin: 2, explode: [e[0], 0, e[2]] });
      addPart({ key: 'foot', n: i + 1, step: 6, sub: i, obj: at([x, .6, Z0 + z], cyl(2.3, 1.2, '#2c3138', [0, 0, 0], 'y', false)), enter: [0, 0, 0], spin: 2, explode: [e[0], 0, e[2]] });
    });

    return {
      steps, texts: TEXTS, icons: ICONS, wall: true, bounds: { w: W, h: H, d: D },
      ai: {
        about: `- Desk made of a LAGKAPTEN tabletop (120×60 cm) and 4 ADILS legs (70 cm); total height 73 cm.
- Paper manual of the leg: ${MANUAL} (2 steps). Each leg comes with 1 mounting plate and 5 screws. The tabletop has pre-drilled holes.
- Tool in the manual: Phillips screwdriver.`,
        notes: [
          'Each leg has an adjustable foot at the bottom to level the desk on an uneven floor.',
          'Limits from IKEA: 50 kg evenly spread, 15 kg concentrated on a small area; not suitable for clamping a monitor stand. Turn the desk over with two people and don’t drag it on its legs. Re-tighten the screws about two weeks after assembly.'
        ]
      }
    };
  }
};

const TEXTS = {
  es: {
    title: 'LAGKAPTEN + ADILS escritorio · Montaje 3D', chips: [['LAGKAPTEN', 'tablero 120 × 60 cm'], ['ADILS', '4 patas de 70 cm']], footer: footer('es', MANUAL),
    sec: { preview: 'Vista previa', before: 'Antes de empezar', desk: 'Escritorio', done: 'Terminado' },
    pn: { top: 'Tablero LAGKAPTEN', plate: 'Placa {n}', screws: 'Tornillos de la placa', leg: 'Pata ADILS {n}', foot: 'Pie regulable {n}' },
    hw: { ...HW.es, plates: 'Placas de montaje' },
    steps: [
      ['Así quedará', 'Un escritorio de 120 × 60 cm y 73 cm de alto, con un tablero LAGKAPTEN y cuatro patas ADILS.', 'El tablero y las patas se compran por separado: necesitas 4 patas.'],
      ['Revisa las piezas', 'Comprueba que tienes el tablero y las 4 patas. Cada pata trae su placa y 5 tornillos.'],
      ['Tablero boca abajo', 'Pon el tablero boca abajo sobre una manta. En cada esquina verás los agujeros ya marcados para la placa.'],
      ['Atornilla las placas', 'Coloca una placa en cada esquina, haz coincidir los agujeros y pon los 5 tornillos de cada una. (Manual: paso 1)', 'Empieza todos los tornillos a mano y apriétalos al final. Usa solo los tornillos incluidos: unos más largos podrían atravesar el tablero.'],
      ['Enrosca las patas', 'Enrosca cada pata en el centro de su placa, a mano, hasta que quede firme. (Manual: paso 2)'],
      ['Dale la vuelta', 'Entre dos personas, levanta el escritorio, gíralo y apóyalo sobre las cuatro patas a la vez.', null, 'No lo gires apoyándolo en dos patas ni lo arrastres: se pueden doblar o soltar.'],
      ['Nivela las patas', 'Si cojea, gira el pie de plástico de la pata que no toca el suelo hasta que el escritorio quede estable. (Manual: paso 2)'],
      ['¡Listo!', 'Tu escritorio está montado. Aguanta 50 kg bien repartidos.', 'Aprieta otra vez los tornillos unas dos semanas después de montarlo.']
    ]
  },
  en: {
    title: 'LAGKAPTEN + ADILS desk · Assembly 3D', chips: [['LAGKAPTEN', 'tabletop 120 × 60 cm'], ['ADILS', '4 legs, 70 cm']], footer: footer('en', MANUAL),
    sec: { preview: 'Preview', before: 'Before you start', desk: 'Desk', done: 'Finished' },
    pn: { top: 'LAGKAPTEN tabletop', plate: 'Plate {n}', screws: 'Plate screws', leg: 'ADILS leg {n}', foot: 'Adjustable foot {n}' },
    hw: { ...HW.en, plates: 'Mounting plates' },
    steps: [
      ['Here’s the result', 'A desk of 120 × 60 cm, 73 cm high, with a LAGKAPTEN tabletop and four ADILS legs.', 'The tabletop and the legs are sold separately: you need 4 legs.'],
      ['Check the parts', 'Make sure you have the tabletop and the 4 legs. Each leg comes with its plate and 5 screws.'],
      ['Tabletop face down', 'Lay the tabletop face down on a blanket. Each corner has pre-drilled holes for the plate.'],
      ['Screw on the plates', 'Place a plate in each corner, line up the holes and fit the 5 screws of each one. (Manual: step 1)', 'Start all the screws by hand and tighten them at the end. Only use the included screws: longer ones could go through the tabletop.'],
      ['Screw in the legs', 'Screw each leg into the centre of its plate, by hand, until it’s firm. (Manual: step 2)'],
      ['Turn it over', 'With two people, lift the desk, turn it and set it down on all four legs at once.', null, 'Don’t tip it over two legs or drag it: they can bend or come loose.'],
      ['Level the legs', 'If it wobbles, turn the plastic foot of the leg that doesn’t touch the floor until the desk is stable. (Manual: step 2)'],
      ['Done!', 'Your desk is assembled. It holds 50 kg, evenly spread.', 'Re-tighten the screws about two weeks after assembly.']
    ]
  },
  fr: {
    title: 'LAGKAPTEN + ADILS bureau · Montage 3D', chips: [['LAGKAPTEN', 'plateau 120 × 60 cm'], ['ADILS', '4 pieds de 70 cm']], footer: footer('fr', MANUAL),
    sec: { preview: 'Aperçu', before: 'Avant de commencer', desk: 'Bureau', done: 'Terminé' },
    pn: { top: 'Plateau LAGKAPTEN', plate: 'Platine {n}', screws: 'Vis de la platine', leg: 'Pied ADILS {n}', foot: 'Embout réglable {n}' },
    hw: { ...HW.fr, plates: 'Platines de montage' },
    steps: [
      ['Voici le résultat', 'Un bureau de 120 × 60 cm et 73 cm de haut, avec un plateau LAGKAPTEN et quatre pieds ADILS.', 'Le plateau et les pieds sont vendus séparément : il vous faut 4 pieds.'],
      ['Vérifiez les pièces', 'Vérifiez que vous avez le plateau et les 4 pieds. Chaque pied est livré avec sa platine et 5 vis.'],
      ['Plateau à l’envers', 'Posez le plateau à l’envers sur une couverture. Chaque coin a des trous prépercés pour la platine.'],
      ['Vissez les platines', 'Placez une platine à chaque coin, alignez les trous et mettez les 5 vis de chacune. (Notice : étape 1)', 'Commencez toutes les vis à la main et serrez-les à la fin. N’utilisez que les vis fournies : des vis plus longues pourraient traverser le plateau.'],
      ['Vissez les pieds', 'Vissez chaque pied au centre de sa platine, à la main, jusqu’à ce qu’il soit bien ferme. (Notice : étape 2)'],
      ['Retournez-le', 'À deux, soulevez le bureau, retournez-le et posez-le sur les quatre pieds en même temps.', null, 'Ne le basculez pas sur deux pieds et ne le traînez pas : ils peuvent se plier ou se desserrer.'],
      ['Réglez les pieds', 'S’il est bancal, tournez l’embout en plastique du pied qui ne touche pas le sol jusqu’à ce que le bureau soit stable. (Notice : étape 2)'],
      ['C’est fini !', 'Votre bureau est monté. Il supporte 50 kg bien répartis.', 'Resserrez les vis environ deux semaines après le montage.']
    ]
  },
  nl: {
    title: 'LAGKAPTEN + ADILS bureau · Montage 3D', chips: [['LAGKAPTEN', 'tafelblad 120 × 60 cm'], ['ADILS', '4 poten van 70 cm']], footer: footer('nl', MANUAL),
    sec: { preview: 'Voorbeeld', before: 'Voordat je begint', desk: 'Bureau', done: 'Klaar' },
    pn: { top: 'LAGKAPTEN-tafelblad', plate: 'Montageplaat {n}', screws: 'Schroeven van de plaat', leg: 'ADILS-poot {n}', foot: 'Stelvoet {n}' },
    hw: { ...HW.nl, plates: 'Montageplaten' },
    steps: [
      ['Zo ziet het eruit', 'Een bureau van 120 × 60 cm en 73 cm hoog, met een LAGKAPTEN-tafelblad en vier ADILS-poten.', 'Het blad en de poten koop je apart: je hebt 4 poten nodig.'],
      ['Controleer de onderdelen', 'Kijk of je het tafelblad en de 4 poten hebt. Bij elke poot horen een montageplaat en 5 schroeven.'],
      ['Tafelblad ondersteboven', 'Leg het tafelblad ondersteboven op een deken. In elke hoek zitten voorgeboorde gaten voor de plaat.'],
      ['Schroef de platen vast', 'Leg in elke hoek een plaat, breng de gaten op één lijn en draai per plaat de 5 schroeven erin. (Handleiding: stap 1)', 'Zet alle schroeven eerst losjes vast en draai ze pas op het eind aan. Gebruik alleen de meegeleverde schroeven: langere kunnen door het blad heen gaan.'],
      ['Draai de poten erin', 'Draai elke poot met de hand in het midden van de plaat, tot hij stevig vastzit. (Handleiding: stap 2)'],
      ['Draai het om', 'Til het bureau met twee personen op, draai het om en zet het op alle vier de poten tegelijk neer.', null, 'Kantel het niet over twee poten en versleep het niet: ze kunnen verbuigen of losraken.'],
      ['Stel de poten af', 'Wiebelt het? Draai aan de plastic voet van de poot die de vloer niet raakt, tot het bureau stabiel staat. (Handleiding: stap 2)'],
      ['Klaar!', 'Je bureau staat. Het draagt 50 kg, goed verdeeld.', 'Draai de schroeven ongeveer twee weken na de montage nog eens aan.']
    ]
  }
};

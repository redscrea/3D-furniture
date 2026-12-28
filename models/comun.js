/* Iconos y nombres de herrajes que comparten varios muebles.
   Cada modelo los usa con  icons: ICONS  y  hw: { ...HW.es, … }  (sus propios nombres mandan). */

export const ICONS = {
  martillo: '<path d="M4 5h10l3 2.5L14 9H4z"/><path d="M8 9v12h3V9"/>',
  lapiz: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
  clavo: '<path d="M8 4h8M12 4v17"/>',
  excentrica: '<circle cx="12" cy="12" r="7"/><path d="M8 12h8M12 8v8"/>',
  soporte: '<path d="M5 6v8h5M10 10h9v4h-9z"/>',
  cajon: '<rect x="3" y="7" width="18" height="10" rx="1"/><circle cx="12" cy="12" r="1.4"/>',
  pomo: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2.5"/>',
  pie: '<rect x="4" y="13" width="16" height="4" rx="2"/><path d="M8 13V8M16 13V8"/>',
  respaldo: '<path d="M5 3v18M19 3v18M5 5h14M5 13h14M9.5 5v8M14.5 5v8"/>',
  silla: '<path d="M7 3v18M7 13h10v8M7 5h2"/>',
  lamas: '<path d="M4 4v16M20 4v16M4 6h16M4 10h16M4 14h16M4 18h16"/>'
};

export const HW = {
  es: {
    dowels: 'Espigas de madera', screws: 'Tornillos', longScrews: 'Tornillos largos', camBolts: 'Pernos', cams: 'Tuercas excéntricas', nails: 'Clavos', dscrews: 'Tornillos de doble rosca',
    screwdrivers: 'Destornilladores plano y de estrella', torx: 'Destornillador Torx', flat: 'Destornillador plano', hammer: 'Martillo', pencil: 'Lápiz', pencilRuler: 'Lápiz y regla',
    brackets: 'Escuadras de pared', washers: 'Arandelas', sides: 'Laterales', side: 'Lateral', topPanel: 'Panel superior', back: 'Trasera', legs: 'Patas', top: 'Tablero'
  },
  en: {
    dowels: 'Wooden dowels', screws: 'Screws', longScrews: 'Long screws', camBolts: 'Cam bolts', cams: 'Cam locks', nails: 'Nails', dscrews: 'Double-ended screws',
    screwdrivers: 'Flat and Phillips screwdrivers', torx: 'Torx screwdriver', flat: 'Flat screwdriver', hammer: 'Hammer', pencil: 'Pencil', pencilRuler: 'Pencil and ruler',
    brackets: 'Wall brackets', washers: 'Washers', sides: 'Side panels', side: 'Side panel', topPanel: 'Top panel', back: 'Back panel', legs: 'Legs', top: 'Tabletop'
  },
  fr: {
    dowels: 'Tourillons en bois', screws: 'Vis', longScrews: 'Vis longues', camBolts: 'Vis d’assemblage', cams: 'Écrous excentriques', nails: 'Clous', dscrews: 'Vis à double filetage',
    screwdrivers: 'Tournevis plat et cruciforme', torx: 'Tournevis Torx', flat: 'Tournevis plat', hammer: 'Marteau', pencil: 'Crayon', pencilRuler: 'Crayon et règle',
    brackets: 'Équerres murales', washers: 'Rondelles', sides: 'Panneaux latéraux', side: 'Panneau latéral', topPanel: 'Panneau supérieur', back: 'Panneau arrière', legs: 'Pieds', top: 'Plateau'
  },
  nl: {
    dowels: 'Houten deuvels', screws: 'Schroeven', longScrews: 'Lange schroeven', camBolts: 'Excenterbouten', cams: 'Excentermoeren', nails: 'Spijkers', dscrews: 'Dubbele draadbouten',
    screwdrivers: 'Platte en kruiskopschroevendraaier', torx: 'Torx-schroevendraaier', flat: 'Platte schroevendraaier', hammer: 'Hamer', pencil: 'Potlood', pencilRuler: 'Potlood en liniaal',
    brackets: 'Muurbeugels', washers: 'Ringen', sides: 'Zijpanelen', side: 'Zijpaneel', topPanel: 'Bovenpaneel', back: 'Achterpaneel', legs: 'Poten', top: 'Tafelblad'
  }
};

/** Pie de la guía cuando los pasos resumen un manual oficial. */
export const footer = (lang, manual) => ({
  es: `Prototipo independiente, sin relación con IKEA. Los pasos resumen el manual ${manual} y las medidas de las piezas son aproximadas: sigue siempre el manual en papel ante cualquier duda.`,
  en: `Independent prototype, not affiliated with IKEA. The steps summarise manual ${manual} and the part sizes are approximate: if in doubt, always follow the paper manual.`,
  fr: `Prototype indépendant, sans lien avec IKEA. Les étapes résument la notice ${manual} et les dimensions des pièces sont approximatives : en cas de doute, suivez toujours la notice papier.`,
  nl: `Onafhankelijk prototype, niet verbonden aan IKEA. De stappen vatten handleiding ${manual} samen en de maten van de onderdelen zijn bij benadering: volg bij twijfel altijd de papieren handleiding.`
}[lang]);

// Versión inglesa: traduce los textos de DATOS (libros, equipo y ropa). Se carga DESPUÉS de datos.js y catalogo.js y ANTES de comun.js.
// Los enlaces, los ASIN y las fotos siguen saliendo de datos.js: aquí solo hay textos. Lo que no tenga traducción sale en español.
// Sin precios: los de datos.js son en euros y de Amazon.es o Redbubble España.
(() => {
  // Textos cortos que se repiten (categorías, tipo de libro, recuadros sin foto).
  const T = {
    // equipo: grupos
    'Película en color': 'Color film', 'Película en blanco y negro': 'Black-and-white film', 'Diapositiva, 120 e instantánea': 'Slide, 120 and instant',
    'Cámaras': 'Cameras', 'Correas de cuero': 'Leather straps', 'Revelar en casa': 'Develop at home', 'Escanear y archivar': 'Scan and archive',
    // equipo: recuadros sin foto (marca, corto, dato)
    'Instantánea': 'Instant', 'Regalo': 'Gift', 'Edición especial': 'Special edition', 'Revelador': 'Developer', 'Fijador': 'Fixer', 'Humectante': 'Wetting agent',
    'A plena luz': 'In daylight', 'Imprescindible': 'Essential', 'Secado': 'Drying', 'Escáner': 'Scanner', 'Limpieza': 'Cleaning', 'Negativos': 'Negatives',
    'Todo en uno': 'All in one', 'Cine': 'Cinema', '40 fotos': '40 shots', '72 fotos': '72 shots', 'Panorámica': 'Panoramic', 'Cuero genuino': 'Genuine leather', 'Cuero': 'Leather',
    '1 espiral': '1 reel', '2 espirales': '2 reels', '3 espirales': '3 reels', '5 espirales': '5 reels', 'Revelado y copia': 'Developing and printing', 'Paro': 'Stop bath',
    'Papel 10 × 15': 'Paper 10 × 15', 'Papel 20 × 25': 'Paper 20 × 25', '100 hojas': '100 sheets', 'B/N': 'B&W', '7200 ppp': '7200 dpi',
    'Tanque': 'Tank', 'Probeta': 'Graduate', 'Bolsa de carga': 'Changing bag', 'Termómetro': 'Thermometer', 'Pinzas': 'Clips', 'Fundas': 'Sleeves', 'Archivador': 'Binder',
    'Pera de aire': 'Air blower', 'Espiral': 'Reel', 'Kit completo': 'Full kit', 'Cs41 polvo': 'Cs41 powder', 'Tri-X un uso': 'Tri-X single use', 'HP5 un uso': 'HP5 single use',
    'Muñeca 30 cm': 'Wrist 30 cm', 'Correa de cuello': 'Neck strap', 'Correa Sierra': 'Sierra strap', 'Correa 95 cm': '95 cm strap', 'Correa 140 cm': '140 cm strap', 'Correa 120 cm': '120 cm strap',
    'Accesorio': 'Accessory', 'Archivo': 'Archive', 'Pilas': 'Batteries', 'AA alcalinas': 'AA alkaline', 'Cargador': 'Charger', 'Square B/N': 'Square B&W',
    // libros
    'Top ventas': 'Bestseller', 'Más vendido': 'Bestseller', 'Nuevo': 'New',
    'Manual · 286 págs.': 'Handbook · 286 pages', 'Guía · 254 págs.': 'Guide · 254 pages', 'Guía · 238 págs.': 'Guide · 238 pages', 'Libro infantil · 108 págs.': 'Children’s book · 108 pages',
    'Guía · 278 págs.': 'Guide · 278 pages', 'Guía · 266 págs.': 'Guide · 266 pages', 'Guía · 270 págs.': 'Guide · 270 pages', 'Guía · 288 págs.': 'Guide · 288 pages',
    'Manual en inglés · 280 págs.': 'Handbook · 280 pages · paperback or hardcover',
    'Manual en alemán · 302 págs.': 'Handbook · 302 pages', 'Guía en inglés · 234 págs.': 'Guide · 234 pages',
    'Guía en inglés · 260 págs.': 'Guide · 260 pages · paperback or hardcover',
    'Cuaderno 6×9 · 200 págs.': 'Log book 6×9 · 200 pages', 'Cuaderno 6×9': 'Log book 6×9', 'Cuaderno de bolsillo': 'Pocket log book', 'Cuaderno de bolsillo 4×6': 'Pocket log book 4×6',
    'Cuaderno 6×9 en inglés': 'Log book 6×9', 'Cuaderno de bolsillo en inglés': 'Pocket log book', 'Cuaderno de bolsillo en alemán': 'Pocket log book', 'Cuaderno de bolsillo en francés': 'Pocket log book',
    'La biblia de la fotografía analógica': 'The film photography bible',
    'Fotografía de calle en película: historia, oficio y memoria': 'Street photography on film: history, craft and memory',
    'Película, ISO, cámara, luz y resultados de cada carrete': 'Film, ISO, camera, light and results for every roll',
    'Edición roja': 'Red edition', 'Edición 35 mm': '35mm edition', 'Edición ISO': 'ISO edition', 'Edición naranja': 'Orange edition', 'Edición azul': 'Blue edition',
    'Edición hoja de contactos': 'Contact sheet edition', 'Edición crema': 'Cream edition', 'Edición morada': 'Purple edition', 'Edición 20 °C': '20 °C edition',
    'Pequeño, para la bolsa de la cámara': 'Small, for your camera bag', 'El mismo registro, en 4×6': 'The same log, in 4×6',
    'Cada carrete y cada sesión, disparo a disparo': 'Every roll and every session, shot by shot',
    'Del carrete al negativo: película, químico, dilución y tiempo': 'From roll to negative: film, chemistry, dilution and time',
    'Revelador, dilución, tiempo, temperatura y resultados': 'Developer, dilution, time, temperature and results',
    'Tiras de prueba, tiempos, papel y filtros': 'Test strips, times, paper and filters',
    'Químicos, diluciones y resultados de cada sesión': 'Chemistry, dilutions and results for every session',
    'La guía completa del revelado de película': 'The complete guide to film developing',
    'La guía de la copia en papel': 'The guide to darkroom printing', 'Exposición y medición de la luz': 'Exposure and light metering',
    'Emulsiones, formatos y conservación': 'Emulsions, formats and storage', 'Cómo funcionan, cómo comprarlas y cuidarlas': 'How they work, how to buy and look after them',
    'Fotografía para niños de 8 a 12 años': 'Photography for children aged 8 to 12',
    // ropa
    'Sudaderas': 'Hoodies', 'Camisetas': 'T-shirts', 'Tazas': 'Mugs', 'Pegatinas e imanes': 'Stickers and magnets', 'Casa': 'Home', 'Láminas técnicas': 'Technical prints',
    'Sudadera con capucha': 'Hoodie', 'Camiseta negra': 'Black T-shirt', 'Camiseta blanca': 'White T-shirt', 'Camiseta': 'T-shirt', 'Taza': 'Mug',
    'Pegatina': 'Sticker', 'Pegatina transparente': 'Clear sticker', 'Pegatina para el carrete': 'Sticker for the film canister', 'Pegatina para la nevera': 'Fridge sticker', 'Imán': 'Magnet',
    'Lámina · serie I de III': 'Art print · series I of III', 'Lámina · serie II de III': 'Art print · series II of III', 'Lámina · serie III de III': 'Art print · series III of III',
    'Lámina · cámara plegable': 'Art print · folding camera', 'Lámina · cámara de prensa': 'Art print · press camera', 'Lámina · cámara telemétrica': 'Art print · rangefinder camera',
    'Lámina · réflex de dos objetivos': 'Art print · twin-lens reflex', 'Manta': 'Throw blanket', 'Cojín': 'Cushion', 'Sunny 16 · chuleta': 'Sunny 16 · cheat sheet',
  };
  const t = x => T[x] || x;

  // Libros. Categorías de la versión inglesa: primero los libros en inglés.
  const IDIOMAS = { es: 'in Spanish', de: 'in German', fr: 'in French' };
  const CAT = { 'Manuales y guías': 'In Spanish · Handbooks and guides', 'Diarios de carretes': 'In Spanish · Film log books', 'Cuadernos de laboratorio': 'In Spanish · Darkroom log books' };
  DATOS.catsLibros = ['In English', ...Object.values(CAT), 'Other languages'];
  for (const l of DATOS.libros) {
    l.cat = l.idioma === 'en' ? 'In English' : l.idioma === 'es' ? CAT[l.cat] : 'Other languages';
    l.tipo = t(l.tipo) + (IDIOMAS[l.idioma] ? ' · ' + IDIOMAS[l.idioma] : '');
    if (l.idioma === 'es') l.sub = t(l.sub);
    if (l.chapa) l.chapa = t(l.chapa);
    l.precio = '';
  }

  // Ropa: el código de las guías (data-merch) usa el título y el tipo en español.
  for (const m of DATOS.merch) {
    m.es = m.titulo + '|' + m.tipo;
    m.catEs = m.cat;
    m.titulo = t(m.titulo); m.tipo = t(m.tipo); m.cat = t(m.cat);
    m.precio = ''; delete m.alt;
  }

  // Equipo: [título, frase] por ASIN, o por el título en español si la ficha no tiene ASIN. Sin título = se traduce con las reglas de abajo.
  const EQ = {
    B0FZLJ7F6G: ['', 'The color film almost everyone starts with.'],
    B079TK67Z5: ['', 'An all-round color film for sun and shade.'],
    B00DY21Y9W: ['', 'The most affordable color film.'],
    B0DJ1B54LZ: ['', 'The professional one: gentle skin tones and plenty of latitude.'],
    B01N072849: ['', 'Portra for low light.'],
    B0052B65KQ: ['', 'Very fine grain for portraits in good light.'],
    B00L9IVBZA: ['', 'Saturated color and ultra-fine grain for landscapes.'],
    B01B7OED5U: ['', 'For the night and neon lights.'],
    B0BKLMFRL7: ['', 'The CineStill for daylight.'],
    B00JDOZB6C: ['', 'Color for everyday shooting.'],
    'Fujifilm 400': ['', 'A little more speed.'],
    B001RCT9YS: ['', 'Vivid colors, in a 3-pack.'],
    'Lomography Color Negative 800': ['', 'Color for interiors and sunsets.'],
    B0CQD69VTR: ['', 'Harman’s color film: contrast and grain with character.'],
    B072J8FTNF: ['', 'The black-and-white all-rounder: it forgives mistakes.'],
    B00486ANS6: ['', 'So you never run out of film.'],
    B00YGLZHQG: ['', 'The big pack.'],
    B00486EFSK: ['', 'Fine grain for sunny days.'],
    B00009V3CH: ['', 'Maximum detail.'],
    B074QL3FF3: ['', 'For shooting almost in the dark.'],
    B00CDPDGN8: ['', 'Black and white that is developed in C-41, at any lab.'],
    B000I2JI3A: ['', 'The reportage classic.'],
    B000I2JI3K: ['', 'Fine grain at ISO 400.'],
    B07BFH6K7D: ['', 'Budget black and white for practice.'],
    B09Y4V8LDL: ['', 'Affordable, with a classic look.'],
    B0070U1D5O: ['', 'The budget option for low light.'],
    'Kodak Ektachrome E100': ['', 'Color slide film: it is developed in E-6.'],
    B00005MEAI: ['', 'Black and white for medium format.'],
    B004ABHKZ8: ['', 'Professional color for medium format.'],
    B09WY98QRW: ['', 'Affordable color for medium format.'],
    B009DMC18K: ['', 'Black and white for 110 cameras.'],
    B0000C73CQ: ['Instax Mini film', 'Film packs for Instax Mini cameras.'],
    B084SDXVBD: ['', 'Film for today’s Polaroid cameras.'],
    B00083CZCK: ['Kodak disposable camera', '27 shots, flash and zero settings.'],
    B0B1J7SPTP: ['', 'Half frame: 72 shots per roll.'],
    B0CNXKL5VD: ['Kodak Ektar H35 + film', 'The H35, ready to give as a gift.'],
    B0D7C35JK7: ['', 'A brand-new film camera, from 2024.'],
    B0G1XVRB9X: ['', 'A compact film camera, ready to give as a gift.'],
    B0H15N426K: ['', 'You shoot and the photo comes out on the spot.'],
    B0H3TS7N62: ['', 'Reusable 35mm camera with a sliding cover and flash.'],
    B0HLDJS9LV: ['', 'A photo keyring, not a camera. Surprise design.'],
    B0FKBDT8FR: ['', 'The keyring mini camera.'],
    B00AKTSQ98: ['Ilford HP5 single-use camera', 'Single use, in black and white.'],
    B00QJ1AGG2: ['Lomo’Instant + 3 lenses', 'A creative instant camera.'],
    B0DYVSGMT5: ['', 'An Instax Mini with a more polished design.'],
    B0DS4DPJNP: ['', 'The classic Polaroid: big photo, white frame.'],
    B0GXFM5YXS: ['', 'The small Polaroid: it fits in a bag.'],
    B0H62RZ4G9: ['', 'Pokémon edition in the colors of the Poké Ball.'],
    B0H62WBVQN: ['', 'Pokémon edition with a Pikachu design.'],
    B0H634ZC3S: ['', 'Pokémon edition with a Sylveon design.'],
    B096MJ9LYK: ['Polaroid Go film', 'Film for Polaroid Go cameras (i-Type film does not fit).'],
    B093LSCRBL: ['AA alkaline batteries', 'What the Instax Mini 12 and 41 take: alkaline only.'],
    B0D9VFRMV6: ['USB-C 5 V charger', 'For charging the Polaroid Now and Go (5 V / 1 A).'],
    B07DBRCJKR: ['', 'Develop color at home with two baths.'],
    'cinestill-df96': ['', 'Black and white in a single bath.'],
    B0000BZMIH: ['Paterson tank + 2 reels', 'The standard for 35mm and 120.'],
    B0000BZMFJ: ['Paterson 35mm tank', 'The small one: it uses less chemistry.'],
    B003PX4ZFU: ['AP tank with 2 reels', 'The budget alternative.'],
    B07ZKRD1HN: ['', 'Tank and chemistry to get started.'],
    B07NJ5N8BF: ['', 'Chemistry in pre-measured sachets.'],
    B072LP56ZH: ['', 'Developer for black and white.'],
    B00009R6NA: ['', 'No fixer, no negative.'],
    B000KZ7QWK: ['', 'Wetting agent: goodbye to drying marks.'],
    B07WTXFJKM: ['', 'Develop in daylight, with no changing bag.'],
    B005770FA6: ['Paterson changing bag', 'Your portable darkroom.'],
    'Termómetro de laboratorio': ['Darkroom thermometer', 'Exactly 20 °C: temperature is what counts.'],
    'Pinzas para negativos': ['Film clips', 'Weighted, so the film dries straight.'],
    B084NVRHYQ: ['', 'From negative to memory card, with no computer.'],
    B0074H6NLC: ['', 'The serious scanner for 35mm.'],
    B07ZXZRR24: ['', 'It scans whole strips.'],
    'Fundas para negativos': ['Negative sleeves', 'Negatives last for decades if they are stored well.'],
    'Archivador para fundas': ['Binder for sleeves', 'Your whole archive, in date order.'],
    'Pera de aire': ['Air blower', 'Gets the dust off before you scan.'],
    // catalogo.js
    B0CVQW9S11: ['', '36 exposures per roll.'],
    B008UV17YO: ['', 'A single roll to try.'],
    B004RIC11C: ['', 'Professional, 36 exposures.'],
    B004FNRTGG: ['', 'Professional, 36 exposures.'],
    B00EO31ZWQ: ['', 'For landscape and travel.'],
    B008H24I9C: ['', 'A roll of ISO 200 color film.'],
    B07FP4L3PV: ['', 'ISO 400 color, 36 exposures.'],
    B001RCT9YI: ['', 'Color for sunny days.'],
    B00JZQX1YM: ['', 'It turns greens into purples.'],
    B0849PQWPN: ['', 'Muted colors and plenty of contrast.'],
    B00008R9MJ: ['', 'A single roll.'],
    B00IWU5MRQ: ['', '36 exposures per roll.'],
    B0000YPGWS: ['', 'Fine grain at ISO 400.'],
    B0047VBJ08: ['', '36 exposures per roll.'],
    B0000AE6B4: ['', 'Ilford’s finest-grained film.'],
    B007VN2CVY: ['', 'Budget black and white.'],
    B007VN2JRG: ['', 'Affordable, for good light.'],
    B000E0RCMU: ['', 'Very fine grain for good light.'],
    B00IXQORU2: ['', 'Affordable, 36 exposures.'],
    B09Y5F6HDC: ['', '36 exposures per roll.'],
    B011YKY7WQ: ['', 'ISO 400 black and white.'],
    B006KEGJH8: ['', 'Very fine grain and high contrast.'],
    B000OSZ38M: ['', 'For landscape and architecture.'],
    B085R9RN6F: ['', 'Deep blacks and ultra-fine grain.'],
    B07KB3YLB5: ['', 'Classic cinema black and white.'],
    B000SQK588: ['', 'Intensely colored slide film for landscapes.'],
    B00FZYKP24: ['', 'Saturated slide film, a little faster.'],
    B000U5A7O4: ['', 'Slide film in medium format.'],
    B000JLM1K2: ['', 'Color for low light in medium format.'],
    B004868NZG: ['', 'Black and white for medium format.'],
    B0000AE6AR: ['', 'Fine grain in medium format.'],
    B00WGTBOLM: ['', 'Black and white for the C-41 process.'],
    B0DHG3QKZS: ['', 'Color with character in medium format.'],
    B06ZZ2T741: ['', 'Cinema film for the night.'],
    B0B7G5DVGJ: ['', 'Cinema film for daylight.'],
    B0CL5SQ5FQ: ['', 'Color for 110 cameras.'],
    B083MCN3QB: ['', 'Four packs of 10.'],
    B071XTN4BL: ['', 'Square format, white border.'],
    B08C7FLLQX: ['', 'Square format in black and white.'],
    B084TDB4HK: ['', 'Double pack.'],
    B084GXXLM7: ['', 'Five packs.'],
    B018E6KHTA: ['', 'For classic Polaroid cameras.'],
    B09P44B6G6: ['Kodak Tri-X 400 single-use camera', 'Single use, in black and white.'],
    B073ZHBXMB: ['Lomography Simple Use B&W', 'It comes loaded and can be reloaded.'],
    B084VFBWF7: ['', 'Loaded with LomoChrome Metropolis.'],
    B09BNK9YM3: ['', 'Reusable, with flash. The simplest one.'],
    B09GNDCS7B: ['', 'Reusable, with flash and a retro look.'],
    B08X1HCTRB: ['', 'Reusable with flash, very light.'],
    B0CBBYM88X: ['', 'Half frame with a star filter and bulb mode.'],
    B004B93S28: ['', 'A panoramic camera that exposes the sprocket holes.'],
    B001CIU9BO: ['', 'Plastic medium format, with flash.'],
    B0031G8XJ0: ['', 'Medium format with a colored flash.'],
    B0BV37WZJL: ['', 'The best-selling instant camera.'],
    B08Y5YBCY1: ['', 'Like the Mini, with a classic look.'],
    B0CWLVF7WC: ['', 'With color effects and manual control.'],
    B0C5JPYF86: ['', 'Square photos, classic look.'],
    B0D5J4749K: ['', 'Photos twice as wide.'],
    B0964PSHGK: ['', 'The smallest Polaroid.'],
    B09H5FP3VB: ['SmallRig genuine leather strap', 'Vintage brown, with a soft lining and metal rings.'],
    B09CV36B5G: ['MegaGear Sierra genuine leather strap', 'For shoulder or neck, adjustable.'],
    B07Z8H5LZ2: ['Skaard dark brown strap', '140 cm long and 4 cm wide, with rings.'],
    B0BXPR3LPW: ['AMIJOUX vintage strap · 95 cm', 'Short and slim: the camera sits high on your chest.'],
    B0792T5WYR: ['Bronkey Tokyo 103 strap · 120 cm', 'Vintage, in leather; longer than the others.'],
    B0B4VNHGTD: ['xlwen 30 cm wrist strap', 'Genuine leather, for carrying the camera in your hand.'],
    B0000BZMGT: ['Paterson tank for 3 reels', 'Reels sold separately.'],
    B0000BZMHN: ['Paterson tank for 5 reels', 'For developing lots of rolls at once.'],
    B0000BZKZB: ['AP compact tank + 1 reel', 'For a single roll.'],
    B095SGZJ36: ['Multi-format reel', 'A spare: 35mm, 127 and 120.'],
    B006WY07QU: ['', 'Developing and printing: tank, trays and safelight.'],
    B077T7CVP4: ['', 'Black-and-white chemistry to get started.'],
    B07Q4Y8PQ4: ['CineStill Cs41 powder', 'The color kit, to mix yourself.'],
    B00009R6AD: ['', 'Powder developer, the classic.'],
    B00IDZTO6K: ['', 'The benchmark developer.'],
    B00009R7SE: ['', 'Fine-grain powder developer.'],
    B07JP6K2J5: ['', 'A concentrate that lasts for years.'],
    B01FSX40GI: ['', 'The same formula as Rodinal.'],
    B000KZAORO: ['', 'Stop bath.'],
    B0000BZMA6: ['Paterson 600 ml graduate', 'For measuring dilutions.'],
    B0000BZMAG: ['Paterson 1200 ml graduate', 'For large tanks.'],
    B000L9RQ3O: ['', 'Paper for small prints.'],
    B00009R6FK: ['', 'Variable-contrast paper.'],
    B00009V3C5: ['', 'The big box.'],
    B0056BZS5K: ['', 'Flatbed scanner: 35mm and medium format.'],
  };
  // Títulos que solo cambian en el pack o el formato.
  const titulo = s => s.replace(/pack de (\d+)/, '$1-pack').replace(/ en (120|110)\b/, ' in $1').replace(/(\d+) fotos/, '$1 shots')
    .replace(/(\d+) hojas/, '$1 sheets').replace(/(\d+) carretes/, '$1 rolls').replace(/\b35 mm\b/, '35mm');
  DATOS.catsEquipo = DATOS.catsEquipo.map(t);
  DATOS.catsMerch = DATOS.catsMerch.map(t);
  DATOS.sinTraducir = [];
  for (const p of DATOS.equipo) {
    p.es = p.titulo;
    const f = EQ[p.asin] || EQ[p.titulo];
    if (!f) DATOS.sinTraducir.push(p.asin || p.titulo);
    p.titulo = f && f[0] || titulo(p.titulo);
    if (f) p.frase = f[1];
    p.grupo = t(p.grupo);
    for (const k of ['marca', 'corto', 'dato']) if (p[k]) p[k] = t(p[k]);
  }
})();

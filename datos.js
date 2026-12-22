// Todos los enlaces y fichas de la web. Para actualizar un enlace, un precio o un sitio, se cambia AQUI y nada mas.
// Los enlaces de Amazon llevan el ID de afiliado (TAG).
// PRECIOS: libros = precio de lista de las fichas del negocio (Amazon no se pudo abrir el 8 dic 2026). Ropa = precio sin descuento leído en Redbubble el 8 dic 2026.
// Equipo de afiliado: sin precio a propósito (cambia a diario y Amazon no deja mostrar precios que no estén al día).
const TAG = 'analogweb-21';
const amazon = asin => `https://www.amazon.es/dp/${asin}?tag=${TAG}`;
const busca = q => `https://www.amazon.es/s?k=${encodeURIComponent(q)}&tag=${TAG}`;
const rb = id => `https://www.redbubble.com/shop/ap/${id}`;
const rbi = (tipo, slug, id, cod) => `https://www.redbubble.com/es/i/${tipo}/${slug}-de-ANALOGEDITIONS/${id}/${cod}`;
// Cuaderno ya publicado: la portada se llama como su ASIN.
const cuad = (asin, titulo, sub, tipo, cat, temas, precio = '', idioma = 'es') => ({ id: asin, titulo, sub, tipo, cat, temas, precio, asin, img: `img/libros/${asin}.jpg`, estado: 'venta', idioma });

const DATOS = {
  enlaces: {
    redbubble: 'https://www.redbubble.com/people/ANALOGEDITIONS/shop',
    amazonAutor: `https://www.amazon.es/s?k=%22Analog+Editions%22&i=stripbooks&tag=${TAG}`,
    newsletter: 'https://analogeditions.substack.com/subscribe',
    instagram: 'https://www.instagram.com/cuadernosanalogicos/',
    pinterest: 'https://www.pinterest.com/analogeditions/',
    tiktok: 'https://www.tiktok.com/@cuadernos.analogicos',
  },

  // Qué libros salen en la portada, en este orden (por id).
  portadaLibros: ['analogico', 'analog-en', 'B0GVKDLKFF', 'B0GT8MYM4X', 'B0GVSNMJG2', 'B0GKV26WL3', 'revelar', 'street'],
  catsLibros: ['Manuales y guías', 'Diarios de carretes', 'Cuadernos de laboratorio', 'In English', 'Otros idiomas'],

  // estado: 'venta' (en Amazon) o 'pronto' (terminado, sin subir a KDP: sin enlace). chapa: etiqueta sobre la portada.
  // idioma: es | en | de | fr (datos en libros-por-idioma.md). Cada versión de la web enseña primero los de su idioma.
  // En la versión inglesa, los que no son en español enlazan a su tienda (amazon.com, .de, .fr) sin etiqueta de afiliado; 'asinCom' es la tapa blanda en Amazon.com.
  libros: [
    { id: 'analogico', titulo: 'ANALÓGICO', sub: 'La biblia de la fotografía analógica', tipo: 'Manual · 286 págs.', cat: 'Manuales y guías', precio: 'desde 22,95 €', img: 'img/libros/analogico.jpg', asin: 'B0HT8Y822W', estado: 'venta', chapa: 'Más vendido', idioma: 'es', temas: ['general'] },
    { id: 'street', titulo: 'STREET', sub: 'Fotografía de calle en película: historia, oficio y memoria', tipo: 'Guía · 254 págs.', cat: 'Manuales y guías', precio: 'desde 19,95 €', img: 'img/libros/street.jpg', asin: 'B0HVVJXBWX', estado: 'venta', idioma: 'es', temas: ['general'] },
    { id: 'analog-en', titulo: 'ANALOG', sub: 'The Film Photography Bible', tipo: 'Manual en inglés · 280 págs.', cat: 'In English', precio: '29,99 €', img: 'img/libros/analog-en.jpg', asin: 'B0HT93SB9H', estado: 'venta', chapa: 'Más vendido', idioma: 'en', asinCom: 'B0HT93Q24L', temas: ['general'] },
    { id: 'street-en', titulo: 'STREET', sub: 'Street Photography on Film: History, Craft and Memory', tipo: 'Guía en inglés · 260 págs.', cat: 'In English', precio: '', img: 'img/libros/street-en.jpg', asin: 'B0HX24HTHG', estado: 'venta', chapa: 'Nuevo', idioma: 'en', temas: ['general'] },
    { ...cuad('B0GVKDLKFF', 'Diario de Carretes', 'Película, ISO, cámara, luz y resultados de cada carrete', 'Cuaderno 6×9 · 200 págs.', 'Diarios de carretes', ['disparar'], '12,00 €'), chapa: 'Más vendido' },
    cuad('B0GJF2DB3V', 'Diario de Carretes', 'Edición roja', 'Cuaderno 6×9', 'Diarios de carretes', ['disparar']),
    cuad('B0GJMTXWSC', 'Diario de Carretes', 'Edición 35 mm', 'Cuaderno 6×9', 'Diarios de carretes', ['disparar']),
    cuad('B0GJMCBRZM', 'Diario de Carretes', 'Edición ISO', 'Cuaderno 6×9', 'Diarios de carretes', ['disparar']),
    cuad('B0GVSXWJ19', 'Diario de Carretes: Registro', 'Edición naranja', 'Cuaderno 6×9', 'Diarios de carretes', ['disparar']),
    cuad('B0GVKLVTRP', 'Diario de Carretes: Registro', 'Edición azul', 'Cuaderno 6×9', 'Diarios de carretes', ['disparar']),
    cuad('B0HQ7BBQHW', 'Diario de Carretes de Bolsillo', 'Pequeño, para la bolsa de la cámara', 'Cuaderno de bolsillo', 'Diarios de carretes', ['disparar']),
    { id: 'diario-bolsillo', titulo: 'Diario de Carretes de Bolsillo', sub: 'El mismo registro, en 4×6', tipo: 'Cuaderno de bolsillo 4×6', cat: 'Diarios de carretes', precio: '9,99 €', img: 'img/libros/B0HQ1T2HWX.jpg', asin: 'B0HQ1T2HWX', estado: 'venta', idioma: 'es', temas: ['disparar'] },
    cuad('B0GKV26WL3', 'Diario de Fotografía Analógica', 'Cada carrete y cada sesión, disparo a disparo', 'Cuaderno 6×9', 'Diarios de carretes', ['disparar']),
    cuad('B0GKV9X8TS', 'Diario de Fotografía Analógica', 'Edición azul', 'Cuaderno 6×9', 'Diarios de carretes', ['disparar']),
    cuad('B0GKVB7PH1', 'Diario de Fotografía Analógica', 'Edición hoja de contactos', 'Cuaderno 6×9', 'Diarios de carretes', ['disparar']),
    cuad('B0GKV2S5NX', 'Diario de Fotografía Analógica', 'Edición crema', 'Cuaderno 6×9', 'Diarios de carretes', ['disparar']),
    cuad('B0GT8MYM4X', 'Diario de Carretes y Revelados', 'Del carrete al negativo: película, químico, dilución y tiempo', 'Cuaderno 6×9', 'Cuadernos de laboratorio', ['revelar']),
    cuad('B0GT8KC9CK', 'Diario de Carretes y Revelados', 'Edición crema', 'Cuaderno 6×9', 'Cuadernos de laboratorio', ['revelar']),
    cuad('B0GT98L9QH', 'Diario de Carretes y Revelados', 'Edición morada', 'Cuaderno 6×9', 'Cuadernos de laboratorio', ['revelar']),
    cuad('B0GVSNMJG2', 'Libro de Revelados Analógicos', 'Revelador, dilución, tiempo, temperatura y resultados', 'Cuaderno 6×9', 'Cuadernos de laboratorio', ['revelar']),
    cuad('B0GVKJCZ7Z', 'Libro de Revelados Analógicos', 'Edición 20 °C', 'Cuaderno 6×9', 'Cuadernos de laboratorio', ['revelar']),
    cuad('B0GM8GM25W', 'Cuaderno de Pruebas Analógicas', 'Tiras de prueba, tiempos, papel y filtros', 'Cuaderno 6×9', 'Cuadernos de laboratorio', ['copiar']),
    cuad('B0GM85VQ22', 'Diario de Laboratorio Analógico', 'Químicos, diluciones y resultados de cada sesión', 'Cuaderno 6×9', 'Cuadernos de laboratorio', ['copiar']),
    { ...cuad('B0HQX67M1Q', 'Film Photography Log Book', 'Roll by roll, for 35mm and 120', 'Cuaderno 6×9 en inglés', 'In English', ['disparar'], '', 'en'), img: 'img/libros/B0HQX67M1Q-plana.jpg' },
    cuad('B0HQXJCM11', 'Pocket Film Photography Log Book', 'Pocket size, for your camera bag', 'Cuaderno de bolsillo en inglés', 'In English', ['disparar'], '', 'en'),
    cuad('B0HRSJC1PS', 'Darkroom Print Log Book', 'Every print: test strips, times, paper and filters', 'Cuaderno 6×9 en inglés', 'In English', ['copiar'], '', 'en'),
    cuad('B0HRSL1TJD', 'Contact Sheet Log Book', 'Mark your best frames, roll by roll', 'Cuaderno 6×9 en inglés', 'In English', ['copiar'], '', 'en'),
    cuad('B0HSM2VK1Z', 'Film-Logbuch', 'Für analoge Fotografie im Taschenformat', 'Cuaderno de bolsillo en alemán', 'Otros idiomas', ['disparar'], '', 'de'),
    cuad('B0HSLWZ25L', 'Carnet de pellicules', 'Photo argentique, format poche', 'Cuaderno de bolsillo en francés', 'Otros idiomas', ['disparar'], '', 'fr'),
    { id: 'revelar', titulo: 'REVELAR', sub: 'La guía completa del revelado de película', tipo: 'Guía · 238 págs.', cat: 'Manuales y guías', precio: '19,95 €', img: 'img/libros/revelar.jpg', asin: 'B0HV5M3WSP', estado: 'venta', idioma: 'es', temas: ['revelar'] },
    { id: 'cuarto-oscuro', titulo: 'CUARTO OSCURO', sub: 'La guía de la copia en papel', tipo: 'Guía · 278 págs.', cat: 'Manuales y guías', precio: '', img: 'img/libros/cuarto-oscuro.jpg', asin: '', estado: 'pronto', idioma: 'es', temas: ['copiar'] },
    { id: 'exponer', titulo: 'EXPONER', sub: 'Exposición y medición de la luz', tipo: 'Guía · 266 págs.', cat: 'Manuales y guías', precio: '', img: 'img/libros/exponer.jpg', asin: '', estado: 'pronto', idioma: 'es', temas: ['disparar'] },
    { id: 'pelicula', titulo: 'PELÍCULA', sub: 'Emulsiones, formatos y conservación', tipo: 'Guía · 270 págs.', cat: 'Manuales y guías', precio: '', img: 'img/libros/pelicula.jpg', asin: '', estado: 'pronto', idioma: 'es', temas: ['comprar'] },
    { id: 'camaras', titulo: 'CÁMARAS', sub: 'Cómo funcionan, cómo comprarlas y cuidarlas', tipo: 'Guía · 288 págs.', cat: 'Manuales y guías', precio: '', img: 'img/libros/camaras.jpg', asin: '', estado: 'pronto', idioma: 'es', temas: ['reparar', 'comprar'] },
    { id: 'clic', titulo: '¡CLIC!', sub: 'Fotografía para niños de 8 a 12 años', tipo: 'Libro infantil · 108 págs.', cat: 'Manuales y guías', precio: '12,95 €', img: 'img/libros/clic.jpg', asin: 'B0HVY3W85T', estado: 'venta', chapa: 'Nuevo', idioma: 'es', temas: ['general'] },
  ],

  // Ropa y regalos: Redbubble (tienda ANALOGEDITIONS). Diseños en inglés. Los 6 primeros de cada categoría con 'portada: true' salen en la portada.
  catsMerch: ['Sudaderas', 'Camisetas', 'Tazas', 'Pegatinas e imanes', 'Casa'],
  merch: [
    { titulo: 'Darkroom Club', tipo: 'Sudadera con capucha', cat: 'Sudaderas', precio: '49,74 €', img: 'img/merch/sudadera-darkroom.jpg', url: rbi('sudadera-capucha', 'Darkroom-Club-Film-Camera-Analog-Photography', 185724098, '2j5j'), portada: true },
    { titulo: 'Late Developers Club', tipo: 'Sudadera con capucha', cat: 'Sudaderas', precio: '49,74 €', img: 'img/merch/sudadera-late.jpg', url: rbi('sudadera-capucha', 'Late-Developers-Club-Film-Camera-Analog-Photography', 185723956, '2j5j'), portada: true },
    { titulo: 'Expired Film Club', tipo: 'Sudadera con capucha', cat: 'Sudaderas', precio: '49,74 €', img: 'img/merch/sudadera-expired.jpg', url: rbi('sudadera-capucha', 'Expired-Film-Club-Film-Camera-Analog-Photography', 185723997, '2j5j'), portada: true },
    { titulo: 'Light Leak Club', tipo: 'Sudadera con capucha', cat: 'Sudaderas', precio: '49,74 €', img: 'img/merch/club-LIGHT_LEAK_CLUB-oscura.jpg', url: rbi('sudadera-capucha', 'Light-Leak-Club-Film-Camera-Analog-Photography', 185724033, '2j5j') },
    { titulo: 'Slow Film Club', tipo: 'Sudadera con capucha', cat: 'Sudaderas', precio: '49,74 €', img: 'img/merch/club-SLOW_FILM_CLUB-oscura.jpg', url: rbi('sudadera-capucha', 'Slow-Film-Club-Film-Camera-Analog-Photography', 185724066, '2j5j') },
    { titulo: 'Waiting for my scans', tipo: 'Sudadera con capucha', cat: 'Sudaderas', precio: '49,74 €', img: 'img/merch/frase-WAITING_FOR_MY_SCANS-oscura.jpg', url: rb(185736759) },

    { titulo: 'Which roll was that?', tipo: 'Camiseta negra', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/camiseta-which-roll.jpg', url: rb(185736492), portada: true },
    { titulo: 'Sunny 16', tipo: 'Camiseta negra', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/frase-SUNNY_16-oscura.jpg', url: rb(185736633), portada: true },
    { titulo: 'Darkroom Club', tipo: 'Camiseta blanca', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/camiseta-darkroom.jpg', url: rb(185724082), portada: true },
    { titulo: 'Grain is not noise', tipo: 'Camiseta', cat: 'Camisetas', precio: '19,39 €', img: 'img/merch/nuevo-GRAIN-clara.jpg', url: rb(185930643), portada: true },
    { titulo: 'Trust the process', tipo: 'Camiseta', cat: 'Camisetas', precio: '19,39 €', img: 'img/merch/nuevo-TRUST-clara.jpg', url: rb(185930702) },
    { titulo: 'Film Rules', tipo: 'Camiseta', cat: 'Camisetas', precio: '19,39 €', img: 'img/merch/nuevo-FILM_RULES-oscura.jpg', url: rb(185960923) },
    { titulo: 'Darkroom Log', tipo: 'Camiseta', cat: 'Camisetas', precio: '19,39 €', img: 'img/merch/nuevo-DARKROOM_LOG-oscura.jpg', url: rb(185961275) },
    { titulo: 'Ways to say I shoot film', tipo: 'Camiseta', cat: 'Camisetas', precio: '19,39 €', img: 'img/merch/nuevo-WAYS-oscura.jpg', url: rb(185961472) },
    { titulo: 'Load. Shoot. Log it.', tipo: 'Camiseta negra', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/frase-LOAD_SHOOT_LOG_IT-oscura.jpg', url: rb(185737065) },
    { titulo: '36 exposures · no retakes', tipo: 'Camiseta negra', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/frase-36_EXPOSURES_NO_RETAKES-oscura.jpg', url: rb(185736905) },
    { titulo: 'Darkroom Club', tipo: 'Camiseta negra', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/club-DARKROOM_CLUB-oscura.jpg', url: rb(185724098) },
    { titulo: 'Late Developers Club', tipo: 'Camiseta negra', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/club-LATE_DEVELOPERS_CLUB-oscura.jpg', url: rb(185723956) },
    { titulo: 'Late Developers Club', tipo: 'Camiseta blanca', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/club-LATE_DEVELOPERS_CLUB-clara.jpg', url: rb(185723933) },
    { titulo: 'Expired Film Club', tipo: 'Camiseta negra', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/club-EXPIRED_FILM_CLUB-oscura.jpg', url: rb(185723997) },
    { titulo: 'Expired Film Club', tipo: 'Camiseta blanca', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/club-EXPIRED_FILM_CLUB-clara.jpg', url: rb(185723980) },
    { titulo: 'Light Leak Club', tipo: 'Camiseta negra', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/club-LIGHT_LEAK_CLUB-oscura.jpg', url: rb(185724033) },
    { titulo: 'Light Leak Club', tipo: 'Camiseta blanca', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/club-LIGHT_LEAK_CLUB-clara.jpg', url: rb(185724016) },
    { titulo: 'Slow Film Club', tipo: 'Camiseta negra', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/club-SLOW_FILM_CLUB-oscura.jpg', url: rb(185724066) },
    { titulo: 'Slow Film Club', tipo: 'Camiseta blanca', cat: 'Camisetas', precio: '21,14 €', img: 'img/merch/club-SLOW_FILM_CLUB-clara.jpg', url: rb(185724054) },

    { titulo: 'Late Developers Club', tipo: 'Taza', cat: 'Tazas', precio: '', img: 'img/merch/taza-late.jpg', url: rbi('taza', 'Late-Developers-Club-Film-Photography-Retro-Camera', 185723933, '7yqg'), portada: true },
    { titulo: 'Rewind before opening', tipo: 'Taza', cat: 'Tazas', precio: '14,75 €', img: 'img/merch/nuevo-REWIND.jpg', url: rb(185930299) },
    { titulo: 'Sunny 16', tipo: 'Taza', cat: 'Tazas', precio: '16,10 €', img: 'img/merch/frase-SUNNY_16-clara.jpg', url: rbi('taza', 'Sunny-16-Rule-Film-Photography-Retro-Camera', 185736694, '7yqg') },
    { titulo: 'Load. Shoot. Log it.', tipo: 'Taza', cat: 'Tazas', precio: '16,10 €', img: 'img/merch/frase-LOAD_SHOOT_LOG_IT-clara.jpg', url: rbi('taza', 'Load-Shoot-Log-It-Film-Photography-Retro-Camera', 185737133, '7yqg') },

    { titulo: 'Film inside · Do not X-ray', tipo: 'Pegatina', cat: 'Pegatinas e imanes', precio: '2,66 €', img: 'img/merch/pegatina-FILM_INSIDE.jpg', url: rb(186157664), portada: true },
    { titulo: 'Sunny 16 · chuleta', tipo: 'Pegatina transparente', cat: 'Pegatinas e imanes', precio: '3,33 €', img: 'img/merch/pegatina-SUNNY_16_CHULETA.jpg', url: rb(186157694) },
    { titulo: 'This roll is…', tipo: 'Pegatina para el carrete', cat: 'Pegatinas e imanes', precio: '3,00 €', img: 'img/merch/pegatina-THIS_ROLL_IS.jpg', url: rb(186157722) },
    { titulo: 'Film lives here · Keep cold', tipo: 'Pegatina para la nevera', cat: 'Pegatinas e imanes', precio: '2,66 €', img: 'img/merch/pegatina-FILM_LIVES_HERE.jpg', url: rb(186157741) },
    { titulo: '36 exposures · no retakes', tipo: 'Pegatina', cat: 'Pegatinas e imanes', precio: '2,90 €', img: 'img/merch/pegatina-36_EXPOSURES_NO_RETAKES.jpg', url: rbi('pegatina', '36-Exposures-No-Retakes-Film-Photography-Retro-Camera', 185736978, '7sgk') },
    { titulo: 'Hand check please', tipo: 'Imán', cat: 'Pegatinas e imanes', precio: '8,43 €', img: 'img/merch/pegatina-HAND_CHECK.jpg', url: rb(185930168) },

    // Láminas técnicas (13 dic 2026). No van en catsMerch: salen en su propio bloque de ropa.html (#laminas) y en guia-laminas-de-fotografia-analogica-para-regalar.
    { titulo: 'Engineering 35 mm I · The Mechanical SLR', tipo: 'Lámina · serie I de III', cat: 'Láminas técnicas', precio: '', img: 'img/merch/lamina-engineering-35-I-reflex.webp', url: rb(186748761), alt: 'Lámina técnica: despiece de una cámara réflex mecánica de 35 mm con pentaprisma, espejo y obturador numerados, sobre papel crema' },
    { titulo: 'Engineering 35 mm II · The 50 mm f/1.4 Lens', tipo: 'Lámina · serie II de III', cat: 'Láminas técnicas', precio: '', img: 'img/merch/lamina-engineering-35-II-objetivo.webp', url: rb(186748823), alt: 'Lámina técnica: corte de un objetivo de 50 mm f/1.4 con sus lentes, el diafragma y la montura de bayoneta numerados' },
    { titulo: 'Engineering 35 mm III · The 35 mm Film Cassette', tipo: 'Lámina · serie III de III', cat: 'Láminas técnicas', precio: '', img: 'img/merch/lamina-engineering-35-III-carrete.webp', url: rb(186748842), alt: 'Lámina técnica: corte de un chasis de película de 35 mm con la bobina, la trampa de luz de terciopelo y la película con perforaciones' },
    { titulo: 'Camera design · U.S. Patent D105,973 (1937)', tipo: 'Lámina · cámara plegable', cat: 'Láminas técnicas', precio: '', img: 'img/merch/lamina-patente-1937-plegable.webp', url: rb(186748857), alt: 'Lámina con el dibujo de la patente de diseño de 1937 de una cámara plegable de carrete, vista de frente abierta y vista superior' },
    { titulo: 'Camera design · U.S. Patent D117,155 (1939)', tipo: 'Lámina · cámara de prensa', cat: 'Láminas técnicas', precio: '', img: 'img/merch/lamina-patente-1939-prensa.webp', url: rb(186748876), alt: 'Lámina con el dibujo de la patente de diseño de 1939 de una cámara de prensa cerrada, con visor superior y asa lateral' },
    { titulo: 'Camera design · U.S. Patent D130,202 (1941)', tipo: 'Lámina · cámara telemétrica', cat: 'Láminas técnicas', precio: '', img: 'img/merch/lamina-patente-1941-telemetrica.webp', url: rb(186748896), alt: 'Lámina con el dibujo de la patente de diseño de 1941 de una cámara telemétrica de 35 mm, vista delantera y trasera' },
    { titulo: 'Camera design · U.S. Patent D157,848 (1950)', tipo: 'Lámina · réflex de dos objetivos', cat: 'Láminas técnicas', precio: '', img: 'img/merch/lamina-patente-1950-bireflex.webp', url: rb(186748918), alt: 'Lámina con el dibujo de la patente de diseño de 1950 de una cámara réflex de dos objetivos, vistas delantera, trasera y lateral' },

    { titulo: 'Which roll was that?', tipo: 'Manta', cat: 'Casa', precio: '49,51 €', img: 'img/merch/frase-WHICH_ROLL_WAS_THAT-clara.jpg', url: rb(185736580) },
    { titulo: 'Waiting for my scans', tipo: 'Cojín', cat: 'Casa', precio: '19,39 €', img: 'img/merch/frase-WAITING_FOR_MY_SCANS-clara.jpg', url: rb(185736826) },
  ],

  // Equipo recomendado: enlaces de afiliado de Amazon.
  // Con 'asin' va a la ficha del producto; con 'q' va a la búsqueda de Amazon (mismo ID de afiliado). Cuando se sepa el ASIN, se cambia 'q' por 'asin'.
  // Sin 'img' se dibuja una caja con marca + nombre + dato. tono: color | byn | sage.
  catsEquipo: ['Película en color', 'Película en blanco y negro', 'Diapositiva, 120 e instantánea', 'Cámaras', 'Revelar en casa', 'Escanear y archivar'],
  equipo: [
    { titulo: 'Kodak Gold 200', frase: 'El carrete de color con el que empieza casi todo el mundo.', grupo: 'Película en color', img: 'img/equipo/kodak-gold-200.jpg', asin: 'B0FZLJ7F6G', portada: true },
    { titulo: 'Kodak Ultramax 400 · pack de 3', frase: 'Color todoterreno para sol y sombra.', grupo: 'Película en color', img: 'img/equipo/kodak-ultramax-400.jpg', asin: 'B079TK67Z5', portada: true },
    { titulo: 'Kodak ColorPlus 200 · pack de 3', frase: 'La de color más económica.', grupo: 'Película en color', marca: 'Kodak', corto: 'ColorPlus', dato: 'ISO 200', tono: 'color', asin: 'B00DY21Y9W', portada: true },
    { titulo: 'Kodak Portra 400', frase: 'La profesional: tonos de piel suaves y mucha latitud.', grupo: 'Película en color', marca: 'Kodak', corto: 'Portra', dato: 'ISO 400', tono: 'color', asin: 'B0DJ1B54LZ', portada: true },
    { titulo: 'Kodak Portra 800', frase: 'Portra para poca luz.', grupo: 'Película en color', marca: 'Kodak', corto: 'Portra', dato: 'ISO 800', tono: 'color', asin: 'B01N072849' },
    { titulo: 'Kodak Portra 160', frase: 'Grano muy fino para retrato con buena luz.', grupo: 'Película en color', marca: 'Kodak', corto: 'Portra', dato: 'ISO 160', tono: 'color', q: 'Kodak Portra 160 35mm' },
    { titulo: 'Kodak Ektar 100', frase: 'Color saturado y grano finísimo para paisaje.', grupo: 'Película en color', marca: 'Kodak', corto: 'Ektar', dato: 'ISO 100', tono: 'color', q: 'Kodak Ektar 100 35mm' },
    { titulo: 'CineStill 800T', frase: 'Para la noche y las luces de neón.', grupo: 'Película en color', img: 'img/equipo/cinestill-800t.jpg', asin: 'B01B7OED5U', portada: true },
    { titulo: 'CineStill 400D', frase: 'La CineStill para luz de día.', grupo: 'Película en color', marca: 'CineStill', corto: '400D', dato: 'ISO 400', tono: 'color', q: 'CineStill 400D 35mm' },
    { titulo: 'Fujifilm 200', frase: 'Color para el día a día.', grupo: 'Película en color', marca: 'Fujifilm', corto: 'Fuji 200', dato: 'ISO 200', tono: 'color', q: 'Fujifilm 200 pelicula 35mm' },
    { titulo: 'Fujifilm 400', frase: 'Un punto más de sensibilidad.', grupo: 'Película en color', marca: 'Fujifilm', corto: 'Fuji 400', dato: 'ISO 400', tono: 'color', q: 'Fujifilm 400 pelicula 35mm' },
    { titulo: 'Lomography Color Negative 400', frase: 'Colores vivos, en pack de 3.', grupo: 'Película en color', marca: 'Lomography', corto: 'Color 400', dato: 'ISO 400', tono: 'color', q: 'Lomography Color Negative 400 35mm' },
    { titulo: 'Lomography Color Negative 800', frase: 'Color para interiores y atardeceres.', grupo: 'Película en color', marca: 'Lomography', corto: 'Color 800', dato: 'ISO 800', tono: 'color', q: 'Lomography Color Negative 800 35mm' },
    { titulo: 'Harman Phoenix 200', frase: 'La película de color de Harman: contraste y grano con carácter.', grupo: 'Película en color', marca: 'Harman', corto: 'Phoenix', dato: 'ISO 200', tono: 'color', q: 'Harman Phoenix 200 35mm' },

    { titulo: 'Ilford HP5 Plus 400 · pack de 2', frase: 'La todoterreno en blanco y negro: perdona errores.', grupo: 'Película en blanco y negro', marca: 'Ilford', corto: 'HP5 Plus', dato: 'ISO 400', tono: 'byn', asin: 'B072J8FTNF', portada: true },
    { titulo: 'Ilford HP5 Plus 400 · pack de 5', frase: 'Para no quedarte sin carrete.', grupo: 'Película en blanco y negro', marca: 'Ilford', corto: 'HP5 ×5', dato: 'ISO 400', tono: 'byn', asin: 'B00486ANS6' },
    { titulo: 'Ilford HP5 Plus 400 · pack de 10', frase: 'El pack grande.', grupo: 'Película en blanco y negro', marca: 'Ilford', corto: 'HP5 ×10', dato: 'ISO 400', tono: 'byn', asin: 'B00YGLZHQG' },
    { titulo: 'Ilford FP4 Plus 125', frase: 'Grano fino para días de sol.', grupo: 'Película en blanco y negro', marca: 'Ilford', corto: 'FP4 Plus', dato: 'ISO 125', tono: 'byn', q: 'Ilford FP4 Plus 125 35mm' },
    { titulo: 'Ilford Delta 100', frase: 'Máximo detalle.', grupo: 'Película en blanco y negro', marca: 'Ilford', corto: 'Delta', dato: 'ISO 100', tono: 'byn', q: 'Ilford Delta 100 35mm' },
    { titulo: 'Ilford Delta 3200', frase: 'Para disparar casi a oscuras.', grupo: 'Película en blanco y negro', marca: 'Ilford', corto: 'Delta', dato: 'ISO 3200', tono: 'byn', q: 'Ilford Delta 3200 35mm' },
    { titulo: 'Ilford XP2 Super 400', frase: 'Blanco y negro que se revela en C-41, en cualquier laboratorio.', grupo: 'Película en blanco y negro', marca: 'Ilford', corto: 'XP2 Super', dato: 'ISO 400', tono: 'byn', q: 'Ilford XP2 Super 400 35mm' },
    { titulo: 'Kodak Tri-X 400', frase: 'El clásico del reportaje.', grupo: 'Película en blanco y negro', marca: 'Kodak', corto: 'Tri-X', dato: 'ISO 400', tono: 'byn', q: 'Kodak Tri-X 400 35mm', portada: true },
    { titulo: 'Kodak T-Max 400', frase: 'Grano fino a ISO 400.', grupo: 'Película en blanco y negro', marca: 'Kodak', corto: 'T-Max', dato: 'ISO 400', tono: 'byn', q: 'Kodak T-Max 400 35mm' },
    { titulo: 'Kentmere Pan 400', frase: 'Blanco y negro económico para practicar.', grupo: 'Película en blanco y negro', marca: 'Kentmere', corto: 'Pan 400', dato: 'ISO 400', tono: 'byn', q: 'Kentmere Pan 400 35mm' },
    { titulo: 'Fomapan 100', frase: 'Económica y de aire clásico.', grupo: 'Película en blanco y negro', marca: 'Foma', corto: 'Fomapan', dato: 'ISO 100', tono: 'byn', q: 'Fomapan 100 35mm' },
    { titulo: 'Fomapan 400', frase: 'La económica para poca luz.', grupo: 'Película en blanco y negro', marca: 'Foma', corto: 'Fomapan', dato: 'ISO 400', tono: 'byn', q: 'Fomapan 400 35mm' },

    { titulo: 'Kodak Ektachrome E100', frase: 'Diapositiva en color: se revela en E-6.', grupo: 'Diapositiva, 120 e instantánea', marca: 'Kodak', corto: 'Ektachrome', dato: 'E-6', tono: 'sage', q: 'Kodak Ektachrome E100 35mm' },
    { titulo: 'Ilford HP5 Plus 400 en 120', frase: 'Blanco y negro para formato medio.', grupo: 'Diapositiva, 120 e instantánea', marca: 'Ilford', corto: 'HP5 Plus', dato: '120', tono: 'byn', q: 'Ilford HP5 Plus 400 120' },
    { titulo: 'Kodak Portra 400 en 120', frase: 'Color profesional para formato medio.', grupo: 'Diapositiva, 120 e instantánea', marca: 'Kodak', corto: 'Portra', dato: '120', tono: 'color', q: 'Kodak Portra 400 120 pack 5' },
    { titulo: 'Kodak Gold 200 en 120', frase: 'Color asequible para formato medio.', grupo: 'Diapositiva, 120 e instantánea', marca: 'Kodak', corto: 'Gold', dato: '120', tono: 'color', q: 'Kodak Gold 200 120' },
    { titulo: 'Lomography Orca 110', frase: 'Blanco y negro para cámaras de 110.', grupo: 'Diapositiva, 120 e instantánea', marca: 'Lomography', corto: 'Orca', dato: '110', tono: 'byn', asin: 'B009DMC18K' },
    { titulo: 'Fujifilm Instax Mini', img: 'img/equipo/fujifilm-instax-mini.jpg', frase: 'Cartuchos para las Instax Mini.', grupo: 'Diapositiva, 120 e instantánea', marca: 'Fujifilm', corto: 'Instax Mini', dato: 'Instantánea', tono: 'sage', q: 'Fujifilm Instax Mini pelicula' },
    { titulo: 'Polaroid i-Type', frase: 'Película para las Polaroid actuales.', grupo: 'Diapositiva, 120 e instantánea', marca: 'Polaroid', corto: 'i-Type', dato: 'Instantánea', tono: 'sage', q: 'Polaroid i-Type film color' },

    { titulo: 'Cámara desechable Kodak', frase: '27 fotos, flash y cero ajustes.', grupo: 'Cámaras', img: 'img/equipo/kodak-desechable.jpg', asin: 'B00083CZCK', portada: true },
    { titulo: 'Kodak Ektar H35', frase: 'Medio fotograma: 72 fotos por carrete.', grupo: 'Cámaras', img: 'img/equipo/kodak-ektar-h35.jpg', asin: 'B0B1J7SPTP', portada: true },
    { titulo: 'Kodak Ektar H35 + carrete', frase: 'La H35 lista para regalar.', grupo: 'Cámaras', marca: 'Kodak', corto: 'H35 + film', dato: 'Regalo', tono: 'sage', asin: 'B0CNXKL5VD' },
    { titulo: 'Pentax 17', frase: 'Una cámara de película nueva, de 2024.', grupo: 'Cámaras', img: 'img/equipo/pentax-17.jpg', asin: 'B0D7C35JK7' },
    { titulo: 'Kodak Snapic A1', frase: 'Compacta de película, lista para regalar.', grupo: 'Cámaras', img: 'img/equipo/kodak-snapic-a1.jpg', asin: 'B0G1XVRB9X' },
    { titulo: 'Instax Mini 13', frase: 'Disparas y la foto sale en el momento.', grupo: 'Cámaras', img: 'img/equipo/instax-mini-13.jpg', asin: 'B0H15N426K' },
    { titulo: 'Kodak EC35', frase: 'Reutilizable de 35 mm, con tapa deslizante y flash.', grupo: 'Cámaras', img: 'img/equipo/kodak-ec35.jpg', asin: 'B0H3TS7N62' },
    { titulo: 'Kodak SlideTag', frase: 'Llavero con foto, no es una cámara. Diseño sorpresa.', grupo: 'Cámaras', img: 'img/equipo/kodak-slidetag.jpg', asin: 'B0HLDJS9LV' },
    { titulo: 'Kodak Charmera', frase: 'La minicámara llavero.', grupo: 'Cámaras', img: 'img/equipo/kodak-charmera.jpg', asin: 'B0FKBDT8FR' },
    { titulo: 'Desechable Ilford HP5', frase: 'De un solo uso, en blanco y negro.', grupo: 'Cámaras', marca: 'Ilford', corto: 'HP5 un uso', dato: 'B/N', tono: 'byn', asin: 'B00AKTSQ98' },
    { titulo: "Lomo'Instant + 3 lentes", frase: 'Instantánea creativa.', grupo: 'Cámaras', marca: 'Lomography', corto: "Lomo'Instant", dato: 'Instantánea', tono: 'sage', asin: 'B00QJ1AGG2' },
    { titulo: 'Fujifilm Instax Mini 41', img: 'img/equipo/fujifilm-instax-mini-41.jpg', frase: 'Instax Mini con diseño más cuidado.', grupo: 'Cámaras', marca: 'Fujifilm', corto: 'Instax Mini 41', dato: 'Instantánea', tono: 'sage', asin: 'B0DYVSGMT5' },
    { titulo: 'Polaroid Now Generation 3', img: 'img/equipo/polaroid-now-generation-3.jpg', frase: 'La Polaroid de siempre: foto grande y marco blanco.', grupo: 'Cámaras', marca: 'Polaroid', corto: 'Now Gen 3', dato: 'Instantánea', tono: 'sage', asin: 'B0DS4DPJNP' },
    { titulo: 'Polaroid Go Generation 3', img: 'img/equipo/polaroid-go-generation-3.jpg', frase: 'La Polaroid pequeña: cabe en el bolso.', grupo: 'Cámaras', marca: 'Polaroid', corto: 'Go Gen 3', dato: 'Instantánea', tono: 'sage', asin: 'B0GXFM5YXS' },
    { titulo: 'Polaroid Now Pokémon Poké Ball', img: 'img/equipo/polaroid-now-pokemon-poke-ball.jpg', frase: 'Edición Pokémon con los colores de la Poké Ball.', grupo: 'Cámaras', marca: 'Polaroid x Pokémon', corto: 'Now · Poké Ball', dato: 'Edición especial', tono: 'sage', asin: 'B0H62RZ4G9' },
    { titulo: 'Polaroid Go Pokémon Pikachu', img: 'img/equipo/polaroid-go-pokemon-pikachu.jpg', frase: 'Edición Pokémon con diseño de Pikachu.', grupo: 'Cámaras', marca: 'Polaroid x Pokémon', corto: 'Go · Pikachu', dato: 'Edición especial', tono: 'sage', asin: 'B0H62WBVQN' },
    { titulo: 'Polaroid Go Pokémon Sylveon', img: 'img/equipo/polaroid-go-pokemon-sylveon.jpg', frase: 'Edición Pokémon con diseño de Sylveon.', grupo: 'Cámaras', marca: 'Polaroid x Pokémon', corto: 'Go · Sylveon', dato: 'Edición especial', tono: 'sage', asin: 'B0H634ZC3S' },
    { titulo: 'Película Polaroid Go', img: 'img/equipo/pelicula-polaroid-go.jpg', frase: 'Película para las Polaroid Go (no vale la i-Type).', grupo: 'Diapositiva, 120 e instantánea', marca: 'Polaroid', corto: 'Go', dato: 'Instantánea', tono: 'sage', asin: 'B096MJ9LYK' },
    { titulo: 'Pilas AA alcalinas', frase: 'Las que usan las Instax Mini 12 y 41: solo alcalinas.', grupo: 'Diapositiva, 120 e instantánea', marca: 'Pilas', corto: 'AA alcalinas', dato: 'Instax', tono: 'sage', asin: 'B093LSCRBL' },
    { titulo: 'Cargador USB-C 5 V', frase: 'Para cargar las Polaroid Now y Go (5 V / 1 A).', grupo: 'Diapositiva, 120 e instantánea', marca: 'Cargador', corto: 'USB-C 5 V', dato: 'Polaroid', tono: 'sage', asin: 'B0D9VFRMV6' },

    { titulo: 'CineStill Cs41', frase: 'Revela color en casa con dos baños.', grupo: 'Revelar en casa', img: 'img/equipo/cinestill-cs41.jpg', asin: 'B07DBRCJKR' },
    { titulo: 'CineStill Df96', frase: 'Blanco y negro en un solo baño.', grupo: 'Revelar en casa', img: 'img/equipo/cinestill-df96.jpg', asin: 'B07RK52MZ9' },
    { titulo: 'Tanque Paterson + 2 espirales', frase: 'El estándar para 35 mm y 120.', grupo: 'Revelar en casa', marca: 'Paterson', corto: 'Tanque', dato: '35 mm · 120', tono: 'sage', asin: 'B0000BZMIH' },
    { titulo: 'Tanque Paterson 35 mm', frase: 'El pequeño: gasta menos químico.', grupo: 'Revelar en casa', marca: 'Paterson', corto: 'Tanque', dato: '35 mm', tono: 'sage', asin: 'B0000BZMFJ' },
    { titulo: 'Tanque AP con 2 espirales', frase: 'La alternativa económica.', grupo: 'Revelar en casa', marca: 'AP', corto: 'Tanque', dato: '2 espirales', tono: 'sage', asin: 'B003PX4ZFU' },
    { titulo: 'Ilford + Paterson Starter Kit', frase: 'Tanque y químicos para empezar.', grupo: 'Revelar en casa', marca: 'Ilford · Paterson', corto: 'Starter Kit', dato: 'Todo en uno', tono: 'sage', asin: 'B07ZKRD1HN' },
    { titulo: 'Ilford Simplicity', frase: 'Químicos en sobres ya medidos.', grupo: 'Revelar en casa', marca: 'Ilford', corto: 'Simplicity', dato: 'Kit', tono: 'byn', asin: 'B07NJ5N8BF' },
    { titulo: 'Ilford Ilfosol 3', frase: 'Revelador para blanco y negro.', grupo: 'Revelar en casa', marca: 'Ilford', corto: 'Ilfosol 3', dato: 'Revelador', tono: 'byn', asin: 'B072LP56ZH' },
    { titulo: 'Ilford Rapid Fixer', frase: 'Sin fijador no hay negativo.', grupo: 'Revelar en casa', marca: 'Ilford', corto: 'Rapid Fixer', dato: 'Fijador', tono: 'byn', asin: 'B00009R6NA' },
    { titulo: 'Ilford Ilfotol', frase: 'Humectante: adiós a las marcas de agua.', grupo: 'Revelar en casa', marca: 'Ilford', corto: 'Ilfotol', dato: 'Humectante', tono: 'byn', asin: 'B000KZ7QWK' },
    { titulo: 'Ars-Imago Lab-Box', frase: 'Revelar a plena luz, sin bolsa de carga.', grupo: 'Revelar en casa', marca: 'Ars-Imago', corto: 'Lab-Box', dato: 'A plena luz', tono: 'sage', asin: 'B07WTXFJKM' },
    { titulo: 'Bolsa de carga', frase: 'Tu cuarto oscuro portátil.', grupo: 'Revelar en casa', marca: 'Accesorio', corto: 'Bolsa de carga', dato: 'Imprescindible', tono: 'sage', q: 'bolsa de carga pelicula fotografia' },
    { titulo: 'Termómetro de laboratorio', frase: '20 °C exactos: la temperatura manda.', grupo: 'Revelar en casa', marca: 'Accesorio', corto: 'Termómetro', dato: '20 °C', tono: 'sage', q: 'termometro revelado fotografia' },
    { titulo: 'Pinzas para negativos', frase: 'Con peso, para que sequen rectos.', grupo: 'Revelar en casa', marca: 'Accesorio', corto: 'Pinzas', dato: 'Secado', tono: 'sage', q: 'pinzas pelicula revelado secado' },

    { titulo: 'Kodak Slide N Scan', frase: 'Del negativo a la tarjeta, sin ordenador.', grupo: 'Escanear y archivar', marca: 'Kodak', corto: 'Slide N Scan', dato: 'Escáner', tono: 'color', img: 'img/equipo/kodak-slide-n-scan.jpg', asin: 'B084NVRHYQ' },
    { titulo: 'Plustek OpticFilm 8100', frase: 'El escáner serio para 35 mm.', grupo: 'Escanear y archivar', marca: 'Plustek', corto: 'OpticFilm 8100', dato: '7200 ppp', tono: 'sage', asin: 'B0074H6NLC' },
    { titulo: 'Plustek OpticFilm 135i', frase: 'Escanea tiras enteras.', grupo: 'Escanear y archivar', marca: 'Plustek', corto: 'OpticFilm 135i', dato: 'Escáner', tono: 'sage', asin: 'B07ZXZRR24' },
    { titulo: 'Fundas para negativos', frase: 'Los negativos duran décadas si se guardan bien.', grupo: 'Escanear y archivar', marca: 'Archivo', corto: 'Fundas', dato: '35 mm', tono: 'sage', q: 'fundas negativos 35mm' },
    { titulo: 'Archivador para fundas', frase: 'Todo el archivo ordenado por fecha.', grupo: 'Escanear y archivar', marca: 'Archivo', corto: 'Archivador', dato: 'Negativos', tono: 'sage', q: 'archivador negativos fotografia' },
    { titulo: 'Pera de aire', frase: 'Quita el polvo antes de escanear.', grupo: 'Escanear y archivar', marca: 'Accesorio', corto: 'Pera de aire', dato: 'Limpieza', tono: 'sage', q: 'pera de aire limpieza camara' },
  ],

  // Directorio. tipo: revelar | comprar | reparar (puede llevar varios).
  // 'fuente' es donde se comprobó el 8 dic 2026. Sin 'web' = web oficial aún sin confirmar: no inventar.
  sitios: [
    { destacado: true, nombre: 'RevelATL (ATL Colormatic)', ciudad: 'Sedaví (Valencia)', pais: 'España', tipo: ['revelar', 'comprar'], nota: 'C/ Séquia Calvera, 32. 35 mm, medio fotograma, 120 y desechables, color C-41 y blanco y negro. Escaneado, copias y tienda. Revelan carretes de toda España por correo.', web: 'https://www.revelatl.es', fuente: 'web propia (14 dic 2026) y datos del laboratorio' },
    { nombre: 'Carmencita Film Lab', ciudad: 'Valencia', pais: 'España', tipo: ['revelar'], nota: 'Revelado, escaneado y copias. Trabaja por correo.', web: 'https://carmencitafilmlab.com', fuente: 'web propia' },
    { nombre: 'La Química Film Lab', ciudad: 'Granada', pais: 'España', tipo: ['revelar', 'comprar'], nota: 'C/ Moral de la Magdalena, 6. Revelado de color, blanco y negro y diapositivas (E-6), con escaneado. Recibe carretes por correo. También vende película y cámaras de segunda mano revisadas.', web: 'https://laquimicafilmlab.com', fuente: 'web propia' },
    { nombre: '1826 Film Lab', ciudad: 'Madrid', pais: 'España', tipo: ['revelar'], nota: '35 mm y 120. Calle El Escorial, 14.', web: 'https://1826filmlab.com', fuente: 'directorio TrustLocal' },
    { nombre: 'Lab 35', ciudad: 'Madrid', pais: 'España', tipo: ['revelar'], nota: 'Malasaña. Revelado químico manual, color y blanco y negro.', web: '', fuente: 'guía Neo2' },
    { nombre: 'Sales de Plata', ciudad: 'Madrid', pais: 'España', tipo: ['comprar'], nota: 'Tienda y talleres de fotografía química.', web: '', fuente: 'guía Neo2' },
    { nombre: 'La Peliculera', ciudad: 'Madrid', pais: 'España', tipo: ['comprar'], nota: 'Cámaras, instantánea y película de todos los formatos.', web: '', fuente: 'esmadrid.com' },
    { nombre: 'Fotocasión', ciudad: 'Madrid', pais: 'España', tipo: ['comprar'], nota: 'Cámaras nuevas y de segunda mano, repuestos y accesorios.', web: '', fuente: 'Time Out Madrid' },
    { nombre: 'Leica Customer Care Iberia', ciudad: 'Madrid', pais: 'España', tipo: ['reparar'], nota: 'Servicio oficial Leica. Solo con cita previa.', web: 'https://leica-camera.com/es-ES/customer-care-iberia', fuente: 'web propia' },
    { nombre: 'Casanova Foto', ciudad: 'Barcelona y Madrid', pais: 'España', tipo: ['comprar', 'revelar', 'reparar'], nota: 'Tienda, segunda mano, laboratorio y servicio técnico.', web: 'https://www.casanovafoto.com', fuente: 'web propia' },
    { nombre: 'Revelab Studio', ciudad: 'Barcelona', pais: 'España', tipo: ['revelar', 'comprar'], nota: 'Aragó 381 y Valldonzella 50. Revelado, escaneado, cámaras y carretes.', web: '', fuente: 'ma.to' },
    { nombre: 'VM Foto', ciudad: 'Barcelona', pais: 'España', tipo: ['revelar'], nota: 'Revelado, escaneado y copias desde el año 2000. Trabaja por correo y en su sede en Barcelona.', web: 'https://www.vmfoto.com', fuente: 'Time Out Barcelona' },
    { nombre: 'Dubblelab', ciudad: 'Barcelona', pais: 'España', tipo: ['revelar'], nota: 'Laboratorio de Dubblefilm. Dirección por confirmar (dato de 2023).', web: 'https://dubblefilm.com', fuente: '35mmc' },
    { nombre: 'Nostàlgic', ciudad: 'Barcelona', pais: 'España', tipo: ['comprar', 'reparar'], nota: 'Gràcia. Cámaras clásicas, película y reparación.', web: '', fuente: 'Time Out Barcelona' },
    { nombre: 'Tot Foto', ciudad: 'Palma', pais: 'España', tipo: ['revelar'], nota: 'Carrer de Miquel Capllonch, 6. 35 mm con escaneado.', web: '', fuente: 'mallorca.com' },
    { nombre: 'Foto Ruano Oms', ciudad: 'Palma', pais: 'España', tipo: ['revelar', 'comprar'], nota: 'Laboratorio analógico, cámaras y accesorios.', web: '', fuente: 'mallorca.com' },
    { nombre: 'Dispara', ciudad: 'Tienda online', pais: 'España', tipo: ['comprar'], nota: 'Película, químicos y material de revelado.', web: 'https://dispara.org/tienda/', fuente: 'web propia' },
  ],
};

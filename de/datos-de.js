// Versión alemana: traduce los textos de DATOS (libros, equipo y ropa). Se carga DESPUÉS de datos.js y catalogo.js y ANTES de comun.js.
// Los enlaces, los ASIN y las fotos siguen saliendo de datos.js: aquí solo hay textos. Lo que no tenga traducción sale en español.
// Sin precios: los de datos.js son en euros y de Amazon.es o Redbubble España.
(() => {
  // Textos cortos que se repiten (categorías, tipo de libro, recuadros sin foto).
  const T = {
    'Manual en alemán · 302 págs.': 'Handbuch auf Deutsch · 302 Seiten', 'Guía en inglés · 234 págs.': 'Ratgeber auf Englisch · 234 Seiten',
    // equipo: grupos
    'Película en color': 'Farbfilm', 'Película en blanco y negro': 'Schwarzweißfilm', 'Diapositiva, 120 e instantánea': 'Diafilm, 120 und Sofortbild',
    'Cámaras': 'Kameras', 'Correas de cuero': 'Lederriemen', 'Revelar en casa': 'Zu Hause entwickeln', 'Escanear y archivar': 'Scannen und Archivieren',
    // equipo: recuadros sin foto (marca, corto, dato)
    'Instantánea': 'Sofortbild', 'Regalo': 'Geschenk', 'Edición especial': 'Sonderedition', 'Revelador': 'Entwickler', 'Fijador': 'Fixierer', 'Humectante': 'Netzmittel',
    'A plena luz': 'Bei Tageslicht', 'Imprescindible': 'Unverzichtbar', 'Secado': 'Trocknen', 'Escáner': 'Scanner', 'Limpieza': 'Reinigung', 'Negativos': 'Negative',
    'Todo en uno': 'Alles in einem', 'Cine': 'Kino', '40 fotos': '40 Aufnahmen', '72 fotos': '72 Aufnahmen', 'Panorámica': 'Panorama', 'Cuero genuino': 'Echtes Leder', 'Cuero': 'Leder',
    '1 espiral': '1 Spirale', '2 espirales': '2 Spiralen', '3 espirales': '3 Spiralen', '5 espirales': '5 Spiralen', 'Revelado y copia': 'Entwickeln und Vergrößern', 'Paro': 'Stoppbad',
    'Papel 10 × 15': 'Papier 10 × 15', 'Papel 20 × 25': 'Papier 20 × 25', '100 hojas': '100 Blatt', 'B/N': 'S/W', '7200 ppp': '7200 dpi',
    'Tanque': 'Entwicklungsdose', 'Probeta': 'Messzylinder', 'Bolsa de carga': 'Wechselsack', 'Termómetro': 'Thermometer', 'Pinzas': 'Filmklammern', 'Fundas': 'Negativhüllen', 'Archivador': 'Ordner',
    'Pera de aire': 'Blasebalg', 'Espiral': 'Spirale', 'Kit completo': 'Komplettset', 'Cs41 polvo': 'Cs41 Pulver', 'Tri-X un uso': 'Tri-X Einweg', 'HP5 un uso': 'HP5 Einweg',
    'Muñeca 30 cm': 'Handgelenk 30 cm', 'Correa de cuello': 'Nackengurt', 'Correa Sierra': 'Sierra-Gurt', 'Correa 95 cm': 'Gurt 95 cm', 'Correa 140 cm': 'Gurt 140 cm', 'Correa 120 cm': 'Gurt 120 cm',
    'Accesorio': 'Zubehör', 'Archivo': 'Archiv', 'Pilas': 'Batterien', 'AA alcalinas': 'AA Alkaline', 'Cargador': 'Ladegerät', 'Square B/N': 'Square S/W',
    // libros
    'Top ventas': 'Bestseller', 'Más vendido': 'Bestseller', 'Nuevo': 'Neu',
    'Manual · 286 págs.': 'Handbuch auf Spanisch · 286 Seiten', 'Guía · 254 págs.': 'Ratgeber auf Spanisch · 254 Seiten', 'Guía · 238 págs.': 'Ratgeber auf Spanisch · 238 Seiten', 'Libro infantil · 108 págs.': 'Kinderbuch auf Spanisch · 108 Seiten',
    'Guía · 278 págs.': 'Ratgeber auf Spanisch · 278 Seiten', 'Guía · 266 págs.': 'Ratgeber auf Spanisch · 266 Seiten', 'Guía · 270 págs.': 'Ratgeber auf Spanisch · 270 Seiten', 'Guía · 288 págs.': 'Ratgeber auf Spanisch · 288 Seiten',
    'Manual en inglés · 280 págs.': 'Handbuch auf Englisch · 280 Seiten',
    'Guía en inglés · 260 págs.': 'Ratgeber auf Englisch · 260 Seiten',
    'Cuaderno 6×9 · 200 págs.': 'Notizbuch 6×9 auf Spanisch · 200 Seiten', 'Cuaderno 6×9': 'Notizbuch 6×9 auf Spanisch', 'Cuaderno de bolsillo': 'Notizbuch im Taschenformat auf Spanisch', 'Cuaderno de bolsillo 4×6': 'Notizbuch im Taschenformat 4×6 auf Spanisch',
    'Cuaderno 6×9 en inglés': 'Notizbuch 6×9 auf Englisch', 'Cuaderno de bolsillo en inglés': 'Notizbuch im Taschenformat auf Englisch', 'Cuaderno de bolsillo en alemán': 'Logbuch im Taschenformat', 'Cuaderno de bolsillo en francés': 'Notizbuch im Taschenformat auf Französisch',
    'La biblia de la fotografía analógica': 'Die Bibel der analogen Fotografie',
    'Fotografía de calle en película: historia, oficio y memoria': 'Straßenfotografie auf Film: Geschichte, Handwerk und Erinnerung',
    'Película, ISO, cámara, luz y resultados de cada carrete': 'Film, ISO, Kamera, Licht und Ergebnisse zu jedem Film',
    'Edición roja': 'Rote Ausgabe', 'Edición 35 mm': '35-mm-Ausgabe', 'Edición ISO': 'ISO-Ausgabe', 'Edición naranja': 'Orange Ausgabe', 'Edición azul': 'Blaue Ausgabe',
    'Edición hoja de contactos': 'Kontaktbogen-Ausgabe', 'Edición crema': 'Cremefarbene Ausgabe', 'Edición morada': 'Violette Ausgabe', 'Edición 20 °C': '20-°C-Ausgabe',
    'Pequeño, para la bolsa de la cámara': 'Klein, für die Kameratasche', 'El mismo registro, en 4×6': 'Dasselbe Logbuch, in 4×6',
    'Cada carrete y cada sesión, disparo a disparo': 'Jeder Film und jede Session, Aufnahme für Aufnahme',
    'Del carrete al negativo: película, químico, dilución y tiempo': 'Vom Film zum Negativ: Film, Chemie, Verdünnung und Zeit',
    'Revelador, dilución, tiempo, temperatura y resultados': 'Entwickler, Verdünnung, Zeit, Temperatur und Ergebnisse',
    'Tiras de prueba, tiempos, papel y filtros': 'Probestreifen, Zeiten, Papier und Filter',
    'Químicos, diluciones y resultados de cada sesión': 'Chemie, Verdünnungen und Ergebnisse jeder Session',
    'La guía completa del revelado de película': 'Der komplette Ratgeber zur Filmentwicklung',
    'La guía de la copia en papel': 'Der Ratgeber zum Vergrößern auf Papier', 'Exposición y medición de la luz': 'Belichtung und Lichtmessung',
    'Emulsiones, formatos y conservación': 'Emulsionen, Formate und Lagerung', 'Cómo funcionan, cómo comprarlas y cuidarlas': 'Wie sie funktionieren, wie man sie kauft und pflegt',
    'Fotografía para niños de 8 a 12 años': 'Fotografie für Kinder von 8 bis 12 Jahren',
    // ropa
    'Sudaderas': 'Kapuzenpullover', 'Camisetas': 'T-Shirts', 'Tazas': 'Tassen', 'Pegatinas e imanes': 'Sticker und Magnete', 'Casa': 'Zuhause', 'Láminas técnicas': 'Technische Kunstdrucke',
    'Sudadera con capucha': 'Kapuzenpullover', 'Camiseta negra': 'Schwarzes T-Shirt', 'Camiseta blanca': 'Weißes T-Shirt', 'Camiseta': 'T-Shirt', 'Taza': 'Tasse',
    'Pegatina': 'Sticker', 'Pegatina transparente': 'Transparenter Sticker', 'Pegatina para el carrete': 'Sticker für die Filmpatrone', 'Pegatina para la nevera': 'Sticker für den Kühlschrank', 'Imán': 'Magnet',
    'Lámina · serie I de III': 'Kunstdruck · Serie I von III', 'Lámina · serie II de III': 'Kunstdruck · Serie II von III', 'Lámina · serie III de III': 'Kunstdruck · Serie III von III',
    'Lámina · cámara plegable': 'Kunstdruck · Klappkamera', 'Lámina · cámara de prensa': 'Kunstdruck · Pressekamera', 'Lámina · cámara telemétrica': 'Kunstdruck · Messsucherkamera',
    'Lámina · réflex de dos objetivos': 'Kunstdruck · zweiäugige Spiegelreflex', 'Manta': 'Decke', 'Cojín': 'Kissen', 'Sunny 16 · chuleta': 'Sunny 16 · Spickzettel',
  };
  const t = x => T[x] || x;

  // Libros. Categorías de la versión alemana: primero los libros en alemán. El idioma del libro va dentro del tipo (T), no se añade aquí.
  const CAT = { 'Manuales y guías': 'Handbücher und Ratgeber', 'Diarios de carretes': 'Film-Logbücher', 'Cuadernos de laboratorio': 'Labor-Notizbücher' };
  DATOS.catsLibros = ['Auf Deutsch', ...Object.values(CAT), 'Auf Englisch', 'Weitere Sprachen'];
  for (const l of DATOS.libros) {
    l.cat = l.idioma === 'de' ? 'Auf Deutsch' : l.idioma === 'en' ? 'Auf Englisch' : l.idioma === 'es' ? CAT[l.cat] : 'Weitere Sprachen';
    l.tipo = t(l.tipo);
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
    B0FZLJ7F6G: ['', 'Der Farbfilm, mit dem fast alle anfangen.'],
    B079TK67Z5: ['', 'Farb-Allrounder für Sonne und Schatten.'],
    B00DY21Y9W: ['', 'Der günstigste Farbfilm.'],
    B0DJ1B54LZ: ['', 'Der Profifilm: sanfte Hauttöne und viel Belichtungsspielraum.'],
    B01N072849: ['', 'Portra für wenig Licht.'],
    B0052B65KQ: ['', 'Sehr feines Korn für Porträts bei gutem Licht.'],
    B00L9IVBZA: ['', 'Satte Farben und feinstes Korn für Landschaften.'],
    B01B7OED5U: ['', 'Für die Nacht und Neonlicht.'],
    B0BKLMFRL7: ['', 'Der CineStill für Tageslicht.'],
    B00JDOZB6C: ['', 'Farbe für jeden Tag.'],
    'Fujifilm 400': ['', 'Eine Stufe mehr Empfindlichkeit.'],
    B001RCT9YS: ['', 'Kräftige Farben, im 3er-Pack.'],
    'Lomography Color Negative 800': ['', 'Farbe für Innenräume und Sonnenuntergänge.'],
    B0CQD69VTR: ['', 'Der Farbfilm von Harman: Kontrast und Korn mit Charakter.'],
    B072J8FTNF: ['', 'Der Schwarzweiß-Allrounder: verzeiht Fehler.'],
    B00486ANS6: ['', 'Damit dir der Film nicht ausgeht.'],
    B00YGLZHQG: ['', 'Die große Packung.'],
    B00486EFSK: ['', 'Feines Korn für sonnige Tage.'],
    B00009V3CH: ['', 'Maximale Detailschärfe.'],
    B074QL3FF3: ['', 'Zum Fotografieren fast im Dunkeln.'],
    B00CDPDGN8: ['', 'Schwarzweiß, das in C-41 entwickelt wird, in jedem Labor.'],
    B000I2JI3A: ['', 'Der Klassiker der Reportage.'],
    B000I2JI3K: ['', 'Feines Korn bei ISO 400.'],
    B07BFH6K7D: ['', 'Günstiger Schwarzweißfilm zum Üben.'],
    B09Y4V8LDL: ['', 'Günstig, mit klassischem Look.'],
    B0070U1D5O: ['', 'Der Günstige für wenig Licht.'],
    'Kodak Ektachrome E100': ['', 'Farbdiafilm: wird in E-6 entwickelt.'],
    B00005MEAI: ['', 'Schwarzweiß für Mittelformat.'],
    B004ABHKZ8: ['', 'Profi-Farbfilm für Mittelformat.'],
    B09WY98QRW: ['', 'Erschwingliche Farbe für Mittelformat.'],
    B009DMC18K: ['', 'Schwarzweiß für 110er-Kameras.'],
    B0000C73CQ: ['Instax-Mini-Film', 'Filmkassetten für Instax-Mini-Kameras.'],
    B084SDXVBD: ['', 'Film für die aktuellen Polaroid-Kameras.'],
    B00083CZCK: ['Kodak Einwegkamera', '27 Aufnahmen, Blitz und null Einstellungen.'],
    B0B1J7SPTP: ['', 'Halbformat: 72 Aufnahmen pro Film.'],
    B0CNXKL5VD: ['Kodak Ektar H35 + Film', 'Die H35, fertig zum Verschenken.'],
    B0D7C35JK7: ['', 'Eine neue Filmkamera, von 2024.'],
    B0G1XVRB9X: ['', 'Kompakte Filmkamera, fertig zum Verschenken.'],
    B0H15N426K: ['', 'Auslösen, und das Foto kommt sofort heraus.'],
    B0H3TS7N62: ['', 'Wiederverwendbare 35-mm-Kamera mit Schiebeabdeckung und Blitz.'],
    B0HLDJS9LV: ['', 'Schlüsselanhänger mit Foto, keine Kamera. Überraschungsdesign.'],
    B0FKBDT8FR: ['', 'Die Minikamera als Schlüsselanhänger.'],
    B00AKTSQ98: ['Ilford HP5 Einwegkamera', 'Einwegkamera in Schwarzweiß.'],
    B00QJ1AGG2: ['Lomo’Instant + 3 Objektive', 'Kreative Sofortbildkamera.'],
    B0DYVSGMT5: ['', 'Instax Mini mit edlerem Design.'],
    B0DS4DPJNP: ['', 'Die klassische Polaroid: großes Foto, weißer Rahmen.'],
    B0GXFM5YXS: ['', 'Die kleine Polaroid: passt in die Tasche.'],
    B0H62RZ4G9: ['', 'Pokémon-Edition in den Farben des Pokéballs.'],
    B0H62WBVQN: ['', 'Pokémon-Edition im Pikachu-Design.'],
    B0H634ZC3S: ['', 'Pokémon-Edition im Design von Sylveon (Feelinara).'],
    B096MJ9LYK: ['Polaroid-Go-Film', 'Film für Polaroid-Go-Kameras (i-Type passt nicht).'],
    B093LSCRBL: ['AA-Alkaline-Batterien', 'Die brauchen Instax Mini 12 und 41: nur Alkaline.'],
    B0D9VFRMV6: ['USB-C-Ladegerät 5 V', 'Zum Laden der Polaroid Now und Go (5 V / 1 A).'],
    B07DBRCJKR: ['', 'Farbe zu Hause entwickeln, mit zwei Bädern.'],
    'cinestill-df96': ['', 'Schwarzweiß in einem einzigen Bad.'],
    B0000BZMIH: ['Paterson Entwicklungsdose + 2 Spiralen', 'Der Standard für 35 mm und 120.'],
    B0000BZMFJ: ['Paterson Entwicklungsdose 35 mm', 'Die Kleine: braucht weniger Chemie.'],
    B003PX4ZFU: ['AP Entwicklungsdose mit 2 Spiralen', 'Die günstige Alternative.'],
    B07ZKRD1HN: ['', 'Dose und Chemie für den Einstieg.'],
    B07NJ5N8BF: ['', 'Chemie in fertig abgemessenen Beuteln.'],
    B072LP56ZH: ['', 'Entwickler für Schwarzweiß.'],
    B00009R6NA: ['', 'Ohne Fixierer kein Negativ.'],
    B000KZ7QWK: ['', 'Netzmittel: Schluss mit Wasserflecken.'],
    B07WTXFJKM: ['', 'Bei Tageslicht entwickeln, ohne Wechselsack.'],
    B005770FA6: ['Paterson Wechselsack', 'Deine tragbare Dunkelkammer.'],
    'Termómetro de laboratorio': ['Laborthermometer', 'Genau 20 °C: Die Temperatur entscheidet.'],
    'Pinzas para negativos': ['Filmklammern', 'Mit Gewicht, damit der Film gerade trocknet.'],
    B084NVRHYQ: ['', 'Vom Negativ auf die Speicherkarte, ohne Computer.'],
    B0074H6NLC: ['', 'Der ernsthafte Scanner für 35 mm.'],
    B07ZXZRR24: ['', 'Scannt ganze Streifen.'],
    'Fundas para negativos': ['Negativhüllen', 'Negative halten Jahrzehnte, wenn man sie gut aufbewahrt.'],
    'Archivador para fundas': ['Ordner für Negativhüllen', 'Das ganze Archiv, nach Datum sortiert.'],
    'Pera de aire': ['Blasebalg', 'Entfernt den Staub vor dem Scannen.'],
    // catalogo.js
    B0CVQW9S11: ['', '36 Aufnahmen pro Film.'],
    B008UV17YO: ['', 'Ein einzelner Film zum Ausprobieren.'],
    B004RIC11C: ['', 'Profifilm, 36 Aufnahmen.'],
    B004FNRTGG: ['', 'Profifilm, 36 Aufnahmen.'],
    B00EO31ZWQ: ['', 'Für Landschaft und Reise.'],
    B008H24I9C: ['', 'Ein Farbfilm mit ISO 200.'],
    B07FP4L3PV: ['', 'Farbe mit ISO 400, 36 Aufnahmen.'],
    B001RCT9YI: ['', 'Farbe für sonnige Tage.'],
    B00JZQX1YM: ['', 'Macht aus Grün Violett.'],
    B0849PQWPN: ['', 'Gedämpfte Farben und viel Kontrast.'],
    B00008R9MJ: ['', 'Ein einzelner Film.'],
    B00IWU5MRQ: ['', '36 Aufnahmen pro Film.'],
    B0000YPGWS: ['', 'Feines Korn bei ISO 400.'],
    B0047VBJ08: ['', '36 Aufnahmen pro Film.'],
    B0000AE6B4: ['', 'Der feinkörnigste Film von Ilford.'],
    B007VN2CVY: ['', 'Günstiger Schwarzweißfilm.'],
    B007VN2JRG: ['', 'Günstig, für gutes Licht.'],
    B000E0RCMU: ['', 'Sehr feines Korn für gutes Licht.'],
    B00IXQORU2: ['', 'Günstig, 36 Aufnahmen.'],
    B09Y5F6HDC: ['', '36 Aufnahmen pro Film.'],
    B011YKY7WQ: ['', 'Schwarzweiß mit ISO 400.'],
    B006KEGJH8: ['', 'Sehr feines Korn und viel Kontrast.'],
    B000OSZ38M: ['', 'Für Landschaft und Architektur.'],
    B085R9RN6F: ['', 'Tiefes Schwarz und feinstes Korn.'],
    B07KB3YLB5: ['', 'Schwarzweiß wie im klassischen Kino.'],
    B000SQK588: ['', 'Diafilm mit intensiven Farben für Landschaften.'],
    B00FZYKP24: ['', 'Satter Diafilm, etwas empfindlicher.'],
    B000U5A7O4: ['', 'Diafilm im Mittelformat.'],
    B000JLM1K2: ['', 'Farbe für wenig Licht im Mittelformat.'],
    B004868NZG: ['', 'Schwarzweiß für Mittelformat.'],
    B0000AE6AR: ['', 'Feines Korn im Mittelformat.'],
    B00WGTBOLM: ['', 'Schwarzweiß für den C-41-Prozess.'],
    B0DHG3QKZS: ['', 'Farbe mit Charakter im Mittelformat.'],
    B06ZZ2T741: ['', 'Kinofilm für die Nacht.'],
    B0B7G5DVGJ: ['', 'Kinofilm für Tageslicht.'],
    B0CL5SQ5FQ: ['', 'Farbe für 110er-Kameras.'],
    B083MCN3QB: ['', 'Vier Kassetten mit je 10 Aufnahmen.'],
    B071XTN4BL: ['', 'Quadratisches Format, weißer Rand.'],
    B08C7FLLQX: ['', 'Quadratisches Format in Schwarzweiß.'],
    B084TDB4HK: ['', 'Doppelpack.'],
    B084GXXLM7: ['', 'Fünf Kassetten.'],
    B018E6KHTA: ['', 'Für die klassischen Polaroid-Kameras.'],
    B09P44B6G6: ['Kodak Tri-X 400 Einwegkamera', 'Einwegkamera in Schwarzweiß.'],
    B073ZHBXMB: ['Lomography Simple Use Schwarzweiß', 'Kommt mit Film und lässt sich neu laden.'],
    B084VFBWF7: ['', 'Geladen mit LomoChrome Metropolis.'],
    B09BNK9YM3: ['', 'Wiederverwendbar, mit Blitz. Die einfachste.'],
    B09GNDCS7B: ['', 'Wiederverwendbar, mit Blitz und Retro-Look.'],
    B08X1HCTRB: ['', 'Wiederverwendbar mit Blitz, sehr leicht.'],
    B0CBBYM88X: ['', 'Halbformat mit Sternfilter und Bulb-Modus.'],
    B004B93S28: ['', 'Panoramakamera, die auch die Perforation belichtet.'],
    B001CIU9BO: ['', 'Mittelformat aus Kunststoff, mit Blitz.'],
    B0031G8XJ0: ['', 'Mittelformat mit Farbblitz.'],
    B0BV37WZJL: ['', 'Die meistverkaufte Sofortbildkamera.'],
    B08Y5YBCY1: ['', 'Wie die Mini, im klassischen Look.'],
    B0CWLVF7WC: ['', 'Mit Farbeffekten und manueller Kontrolle.'],
    B0C5JPYF86: ['', 'Quadratische Fotos, klassischer Look.'],
    B0D5J4749K: ['', 'Doppelt so breite Fotos.'],
    B0964PSHGK: ['', 'Die kleinste Polaroid.'],
    B09H5FP3VB: ['SmallRig Kameragurt aus echtem Leder', 'Vintage-Braun, mit weichem Futter und Metallringen.'],
    B09CV36B5G: ['MegaGear Sierra Kameragurt aus echtem Leder', 'Für Schulter oder Nacken, verstellbar.'],
    B07Z8H5LZ2: ['Skaard Kameragurt dunkelbraun', '140 cm lang und 4 cm breit, mit Ringen.'],
    B0BXPR3LPW: ['AMIJOUX Vintage-Kameragurt · 95 cm', 'Kurz und schmal: Die Kamera sitzt hoch auf der Brust.'],
    B0792T5WYR: ['Bronkey Tokyo 103 Kameragurt · 120 cm', 'Vintage, aus Leder; länger als die anderen.'],
    B0B4VNHGTD: ['xlwen Handschlaufe 30 cm', 'Echtes Leder, um die Kamera in der Hand zu tragen.'],
    B0000BZMGT: ['Paterson Entwicklungsdose für 3 Spiralen', 'Spiralen separat erhältlich.'],
    B0000BZMHN: ['Paterson Entwicklungsdose für 5 Spiralen', 'Um viele Filme auf einmal zu entwickeln.'],
    B0000BZKZB: ['AP Kompakt-Entwicklungsdose + 1 Spirale', 'Für einen einzelnen Film.'],
    B095SGZJ36: ['Multiformat-Spirale', 'Als Ersatz: 35 mm, 127 und 120.'],
    B006WY07QU: ['', 'Entwickeln und Vergrößern: Dose, Schalen und Dunkelkammerlampe.'],
    B077T7CVP4: ['', 'Schwarzweiß-Chemie für den Einstieg.'],
    B07Q4Y8PQ4: ['CineStill Cs41 Pulver', 'Das Farb-Kit zum Selbstansetzen.'],
    B00009R6AD: ['', 'Pulverentwickler, der Klassiker.'],
    B00IDZTO6K: ['', 'Der Referenz-Entwickler.'],
    B00009R7SE: ['', 'Feinkorn-Entwickler in Pulverform.'],
    B07JP6K2J5: ['', 'Konzentrat, das jahrelang hält.'],
    B01FSX40GI: ['', 'Dieselbe Rezeptur wie Rodinal.'],
    B000KZAORO: ['', 'Stoppbad.'],
    B0000BZMA6: ['Paterson Messzylinder 600 ml', 'Zum Abmessen von Verdünnungen.'],
    B0000BZMAG: ['Paterson Messzylinder 1200 ml', 'Für große Dosen.'],
    B000L9RQ3O: ['', 'Papier für kleine Abzüge.'],
    B00009R6FK: ['', 'Papier mit variablem Kontrast.'],
    B00009V3C5: ['', 'Die große Schachtel.'],
    B0056BZS5K: ['', 'Flachbettscanner: 35 mm und Mittelformat.'],
  };
  // Títulos que solo cambian en el pack o el formato.
  const titulo = s => s.replace(/pack de (\d+)/, '$1er-Pack').replace(/ en (120|110)\b/, ' im Format $1').replace(/(\d+) fotos/, '$1 Aufnahmen')
    .replace(/(\d+) hojas/, '$1 Blatt').replace(/(\d+) carretes/, '$1 Filme').replace(/\b35 ?mm\b/, '35 mm');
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

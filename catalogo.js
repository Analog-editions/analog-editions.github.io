// Ampliación del catálogo de afiliados. Se carga DESPUÉS de datos.js y ANTES de comun.js: completa DATOS.equipo.
// 1) Pone ASIN a las fichas de datos.js que solo tenían búsqueda (q). 2) Añade productos nuevos, sin repetir ASIN.
// ASIN sacados de fichas de Amazon.es vistas en un buscador el 8 dic 2026: precio, stock y formato sin comprobar en la tienda.
(() => {
  // título en datos.js -> [ASIN, título nuevo si la ficha es un pack]
  const ASIN_PARA = {
    'Kodak Portra 160': ['B0052B65KQ'],
    'Kodak Ektar 100': ['B00L9IVBZA'],
    'CineStill 400D': ['B0BKLMFRL7', 'CineStill 400D · pack de 3'],
    'Fujifilm 200': ['B00JDOZB6C', 'Fujifilm 200 · pack de 3'],
    'Lomography Color Negative 400': ['B001RCT9YS', 'Lomography Color Negative 400 · pack de 3'],
    'Harman Phoenix 200': ['B0CQD69VTR'],
    'Ilford FP4 Plus 125': ['B00486EFSK', 'Ilford FP4 Plus 125 · pack de 5'],
    'Ilford Delta 100': ['B00009V3CH'],
    'Ilford Delta 3200': ['B074QL3FF3', 'Ilford Delta 3200 · pack de 2'],
    'Ilford XP2 Super 400': ['B00CDPDGN8', 'Ilford XP2 Super 400 · pack de 3'],
    'Kodak Tri-X 400': ['B000I2JI3A'],
    'Kodak T-Max 400': ['B000I2JI3K'],
    'Kentmere Pan 400': ['B07BFH6K7D'],
    'Fomapan 100': ['B09Y4V8LDL', 'Fomapan 100 · pack de 3'],
    'Fomapan 400': ['B0070U1D5O'],
    'Ilford HP5 Plus 400 en 120': ['B00005MEAI'],
    'Kodak Portra 400 en 120': ['B004ABHKZ8', 'Kodak Portra 400 en 120 · pack de 5'],
    'Kodak Gold 200 en 120': ['B09WY98QRW', 'Kodak Gold 200 en 120 · pack de 5'],
    'Fujifilm Instax Mini': ['B0000C73CQ', 'Película Instax Mini'],
    'Polaroid i-Type': ['B084SDXVBD', 'Polaroid i-Type color · 8 fotos'],
    'Bolsa de carga': ['B005770FA6', 'Bolsa de carga Paterson'],
  };

  // grupo -> filas [título, frase, ASIN, marca, corto, dato, tono]. tono: color | byn | sage (recuadro sin foto).
  const NUEVOS = {
    'Película en color': [
      ['Kodak Gold 200 · pack de 5', '36 exposiciones por carrete.', 'B0CVQW9S11', 'Kodak', 'Gold ×5', 'ISO 200', 'color'],
      ['Kodak ColorPlus 200 · 24 exp.', 'Un carrete suelto para probar.', 'B008UV17YO', 'Kodak', 'ColorPlus', '24 exp.', 'color'],
      ['Kodak Portra 160 · pack de 5', 'Profesional, 36 exposiciones.', 'B004RIC11C', 'Kodak', 'Portra ×5', 'ISO 160', 'color'],
      ['Kodak Portra 400 · pack de 5', 'Profesional, 36 exposiciones.', 'B004FNRTGG', 'Kodak', 'Portra ×5', 'ISO 400', 'color'],
      ['Kodak Ektar 100 · pack de 5', 'Para paisaje y viaje.', 'B00EO31ZWQ', 'Kodak', 'Ektar ×5', 'ISO 100', 'color'],
      ['Fujicolor C200', 'Un carrete de color ISO 200.', 'B008H24I9C', 'Fujifilm', 'C200', 'ISO 200', 'color'],
      ['Fujifilm Superia X-TRA 400 · pack de 3', 'Color ISO 400, 36 exposiciones.', 'B07FP4L3PV', 'Fujifilm', 'Superia', 'ISO 400', 'color'],
      ['Lomography Color Negative 100 · pack de 3', 'Color para días de sol.', 'B001RCT9YI', 'Lomography', 'Color 100', 'ISO 100', 'color'],
      ['LomoChrome Purple', 'Cambia los verdes por morados.', 'B00JZQX1YM', 'Lomography', 'Purple', 'Experimental', 'color'],
      ['LomoChrome Metropolis', 'Colores apagados y mucho contraste.', 'B0849PQWPN', 'Lomography', 'Metropolis', 'Experimental', 'color'],
    ],
    'Película en blanco y negro': [
      ['Ilford FP4 Plus 125 · 24 exp.', 'Un carrete suelto.', 'B00008R9MJ', 'Ilford', 'FP4 Plus', '24 exp.', 'byn'],
      ['Ilford Delta 100 · pack de 3', '36 exposiciones por carrete.', 'B00IWU5MRQ', 'Ilford', 'Delta ×3', 'ISO 100', 'byn'],
      ['Ilford Delta 400', 'Grano fino a ISO 400.', 'B0000YPGWS', 'Ilford', 'Delta', 'ISO 400', 'byn'],
      ['Ilford Delta 400 · pack de 5', '36 exposiciones por carrete.', 'B0047VBJ08', 'Ilford', 'Delta ×5', 'ISO 400', 'byn'],
      ['Ilford Pan F Plus 50', 'La de grano más fino de Ilford.', 'B0000AE6B4', 'Ilford', 'Pan F Plus', 'ISO 50', 'byn'],
      ['Kentmere 400 · pack de 3', 'Blanco y negro económico.', 'B007VN2CVY', 'Kentmere', '400 ×3', 'ISO 400', 'byn'],
      ['Kentmere 100 · pack de 5', 'Económico, para buena luz.', 'B007VN2JRG', 'Kentmere', '100 ×5', 'ISO 100', 'byn'],
      ['Kodak T-Max 100', 'Grano muy fino para buena luz.', 'B000E0RCMU', 'Kodak', 'T-Max', 'ISO 100', 'byn'],
      ['Fomapan 200 · pack de 5', 'Económica, 36 exposiciones.', 'B00IXQORU2', 'Foma', 'Fomapan ×5', 'ISO 200', 'byn'],
      ['Fomapan Action 400 · pack de 3', '36 exposiciones por carrete.', 'B09Y5F6HDC', 'Foma', 'Action ×3', 'ISO 400', 'byn'],
      ['Rollei RPX 400', 'Blanco y negro ISO 400.', 'B011YKY7WQ', 'Rollei', 'RPX', 'ISO 400', 'byn'],
      ['Rollei Retro 80S · 2 carretes', 'Grano muy fino y mucho contraste.', 'B006KEGJH8', 'Rollei', 'Retro 80S', 'ISO 80', 'byn'],
      ['AgfaPhoto APX 100', 'Para paisaje y arquitectura.', 'B000OSZ38M', 'AgfaPhoto', 'APX', 'ISO 100', 'byn'],
      ['Fujifilm Neopan Acros II 100', 'Negros profundos y grano finísimo.', 'B085R9RN6F', 'Fujifilm', 'Acros II', 'ISO 100', 'byn'],
      ['CineStill BwXX', 'Blanco y negro de cine clásico.', 'B07KB3YLB5', 'CineStill', 'BwXX', 'Cine', 'byn'],
    ],
    'Diapositiva, 120 e instantánea': [
      ['Fujifilm Velvia 50', 'Diapositiva de color intenso para paisaje.', 'B000SQK588', 'Fujifilm', 'Velvia', 'ISO 50 · E-6', 'color'],
      ['Fujifilm Velvia 100', 'Diapositiva saturada, algo más rápida.', 'B00FZYKP24', 'Fujifilm', 'Velvia', 'ISO 100 · E-6', 'color'],
      ['Fujifilm Velvia 50 en 120 · pack de 5', 'Diapositiva en formato medio.', 'B000U5A7O4', 'Fujifilm', 'Velvia ×5', '120', 'color'],
      ['Kodak Portra 800 en 120 · pack de 5', 'Color para poca luz en formato medio.', 'B000JLM1K2', 'Kodak', 'Portra 800', '120', 'color'],
      ['Ilford HP5 Plus 400 en 120 · pack de 5', 'Blanco y negro para formato medio.', 'B004868NZG', 'Ilford', 'HP5 ×5', '120', 'byn'],
      ['Ilford FP4 Plus 125 en 120', 'Grano fino en formato medio.', 'B0000AE6AR', 'Ilford', 'FP4 Plus', '120', 'byn'],
      ['Ilford XP2 Super en 120 · pack de 3', 'Blanco y negro de proceso C-41.', 'B00WGTBOLM', 'Ilford', 'XP2 ×3', '120', 'byn'],
      ['Harman Phoenix 200 en 120', 'Color con carácter en formato medio.', 'B0DHG3QKZS', 'Harman', 'Phoenix', '120', 'color'],
      ['CineStill 800T en 120', 'Película de cine para la noche.', 'B06ZZ2T741', 'CineStill', '800T', '120', 'color'],
      ['CineStill 400D en 120', 'Película de cine para luz de día.', 'B0B7G5DVGJ', 'CineStill', '400D', '120', 'color'],
      ['LomoChrome Color \'92 en 110', 'Color para cámaras de 110.', 'B0CL5SQ5FQ', 'Lomography', 'Color \'92', '110', 'color'],
      ['Fujifilm Instax Mini · 40 fotos', 'Cuatro cartuchos de 10.', 'B083MCN3QB', 'Fujifilm', 'Instax Mini', '40 fotos', 'sage'],
      ['Fujifilm Instax Square · 10 fotos', 'Formato cuadrado, borde blanco.', 'B071XTN4BL', 'Fujifilm', 'Instax Square', 'Instantánea', 'sage'],
      ['Fujifilm Instax Square Monochrome', 'Formato cuadrado en blanco y negro.', 'B08C7FLLQX', 'Fujifilm', 'Square B/N', 'Instantánea', 'byn'],
      ['Polaroid i-Type color · 16 fotos', 'Pack doble.', 'B084TDB4HK', 'Polaroid', 'i-Type ×2', 'Instantánea', 'sage'],
      ['Polaroid i-Type color · 40 fotos', 'Cinco cartuchos.', 'B084GXXLM7', 'Polaroid', 'i-Type ×5', 'Instantánea', 'sage'],
      ['Polaroid 600 color · 8 fotos', 'Para las Polaroid clásicas.', 'B018E6KHTA', 'Polaroid', '600', 'Instantánea', 'sage'],
    ],
    'Cámaras': [
      ['Desechable Kodak Tri-X 400', 'De un solo uso, en blanco y negro.', 'B09P44B6G6', 'Kodak', 'Tri-X un uso', 'B/N', 'byn'],
      ['Lomography Simple Use B/N', 'Viene cargada y se puede recargar.', 'B073ZHBXMB', 'Lomography', 'Simple Use', 'B/N', 'byn'],
      ['Lomography Simple Use Metropolis', 'Cargada con LomoChrome Metropolis.', 'B084VFBWF7', 'Lomography', 'Simple Use', 'Metropolis', 'sage'],
      ['Kodak M35', 'Reutilizable, con flash. La más sencilla.', 'B09BNK9YM3', 'Kodak', 'M35', '35 mm', 'color'],
      ['Kodak Ultra F9', 'Reutilizable con flash y aire retro.', 'B09GNDCS7B', 'Kodak', 'Ultra F9', '35 mm', 'color'],
      ['Ilford Sprite 35-II', 'Reutilizable con flash, muy ligera.', 'B08X1HCTRB', 'Ilford', 'Sprite 35-II', '35 mm', 'byn'],
      ['Kodak Ektar H35N', 'Medio fotograma con filtro estrella y modo B.', 'B0CBBYM88X', 'Kodak', 'H35N', '72 fotos', 'color'],
      ['Lomography Sprocket Rocket', 'Panorámica que expone las perforaciones.', 'B004B93S28', 'Lomography', 'Sprocket Rocket', 'Panorámica', 'sage'],
      ['Lomography Diana F+', 'Formato medio de plástico, con flash.', 'B001CIU9BO', 'Lomography', 'Diana F+', '120', 'sage'],
      ['Holga 120 GCFN', 'Formato medio con flash de colores.', 'B0031G8XJ0', 'Holga', '120 GCFN', '120', 'sage'],
      ['Instax Mini 12', 'La instantánea más vendida.', 'B0BV37WZJL', 'Fujifilm', 'Instax Mini 12', 'Instantánea', 'sage'],
      ['Instax Mini 40', 'Como la Mini, con aspecto clásico.', 'B08Y5YBCY1', 'Fujifilm', 'Instax Mini 40', 'Instantánea', 'sage'],
      ['Instax Mini 99', 'Con efectos de color y control manual.', 'B0CWLVF7WC', 'Fujifilm', 'Instax Mini 99', 'Instantánea', 'sage'],
      ['Instax Square SQ40', 'Fotos cuadradas, aspecto clásico.', 'B0C5JPYF86', 'Fujifilm', 'Instax SQ40', 'Instantánea', 'sage'],
      ['Instax Wide 400', 'Fotos el doble de anchas.', 'B0D5J4749K', 'Fujifilm', 'Instax Wide 400', 'Instantánea', 'sage'],
      ['Polaroid Go', 'La Polaroid más pequeña.', 'B0964PSHGK', 'Polaroid', 'Go', 'Instantánea', 'sage'],
    ],
    'Correas de cuero': [
      ['Correa SmallRig de cuero genuino', 'Marrón vintage, con forro suave y anillas metálicas.', 'B09H5FP3VB', 'SmallRig', 'Correa de cuello', 'Cuero genuino', 'sage'],
      ['Correa MegaGear Sierra de cuero genuino', 'Para hombro o cuello, ajustable.', 'B09CV36B5G', 'MegaGear', 'Correa Sierra', 'Cuero genuino', 'sage'],
      ['Correa Skaard marrón oscuro', 'De 140 cm y 4 cm de ancho, con anillas.', 'B07Z8H5LZ2', 'Skaard', 'Correa 140 cm', 'Cuero', 'sage'],
      ['Correa AMIJOUX vintage · 95 cm', 'Corta y fina: la cámara queda alta en el pecho.', 'B0BXPR3LPW', 'AMIJOUX', 'Correa 95 cm', 'Cuero', 'sage'],
      ['Correa Bronkey Tokyo 103 · 120 cm', 'Vintage, de piel; más larga que las demás.', 'B0792T5WYR', 'Bronkey', 'Correa 120 cm', 'Cuero', 'sage'],
      ['Correa de muñeca xlwen de 30 cm', 'Cuero genuino, para llevarla en la mano.', 'B0B4VNHGTD', 'xlwen', 'Muñeca 30 cm', 'Cuero genuino', 'sage'],
    ],
    'Revelar en casa': [
      ['Tanque Paterson para 3 espirales', 'Espirales aparte.', 'B0000BZMGT', 'Paterson', 'Tanque', '3 espirales', 'sage'],
      ['Tanque Paterson para 5 espirales', 'Para revelar muchos carretes a la vez.', 'B0000BZMHN', 'Paterson', 'Tanque', '5 espirales', 'sage'],
      ['Tanque AP compacto + 1 espiral', 'Para un solo carrete.', 'B0000BZKZB', 'AP', 'Tanque', '1 espiral', 'sage'],
      ['Espiral multiformato', 'De repuesto: 35 mm, 127 y 120.', 'B095SGZJ36', 'Accesorio', 'Espiral', '35 mm · 120', 'sage'],
      ['Paterson Processing and Printing Kit', 'Revelado y copia: tanque, cubetas y luz de seguridad.', 'B006WY07QU', 'Paterson', 'Kit completo', 'Revelado y copia', 'sage'],
      ['Adox Starter Kit', 'Químicos de blanco y negro para empezar.', 'B077T7CVP4', 'Adox', 'Starter Kit', 'Kit', 'byn'],
      ['CineStill Cs41 en polvo', 'El kit de color, para mezclar.', 'B07Q4Y8PQ4', 'CineStill', 'Cs41 polvo', 'C-41', 'color'],
      ['Ilford ID-11 · 1 l', 'Revelador en polvo, el clásico.', 'B00009R6AD', 'Ilford', 'ID-11', 'Revelador', 'byn'],
      ['Kodak D-76 · 1 l', 'El revelador de referencia.', 'B00IDZTO6K', 'Kodak', 'D-76', 'Revelador', 'byn'],
      ['Kodak XTOL · 5 l', 'Revelador en polvo de grano fino.', 'B00009R7SE', 'Kodak', 'XTOL', 'Revelador', 'byn'],
      ['Adox Rodinal · 500 ml', 'Concentrado que dura años.', 'B07JP6K2J5', 'Adox', 'Rodinal', 'Revelador', 'byn'],
      ['Adox Adonal · 500 ml', 'La misma fórmula del Rodinal.', 'B01FSX40GI', 'Adox', 'Adonal', 'Revelador', 'byn'],
      ['Ilford Ilfostop · 500 ml', 'Baño de paro.', 'B000KZAORO', 'Ilford', 'Ilfostop', 'Paro', 'byn'],
      ['Probeta Paterson 600 ml', 'Para medir diluciones.', 'B0000BZMA6', 'Paterson', 'Probeta', '600 ml', 'sage'],
      ['Probeta Paterson 1200 ml', 'Para tanques grandes.', 'B0000BZMAG', 'Paterson', 'Probeta', '1200 ml', 'sage'],
      ['Ilford Multigrade RC 10 × 15 · 100 hojas', 'Papel para copias pequeñas.', 'B000L9RQ3O', 'Ilford', 'Multigrade RC', 'Papel 10 × 15', 'byn'],
      ['Ilford Multigrade RC 20 × 25 · 25 hojas', 'Papel de contraste variable.', 'B00009R6FK', 'Ilford', 'Multigrade RC', 'Papel 20 × 25', 'byn'],
      ['Ilford Multigrade RC 20 × 25 · 100 hojas', 'La caja grande.', 'B00009V3C5', 'Ilford', 'Multigrade RC', '100 hojas', 'byn'],
    ],
    'Escanear y archivar': [
      ['Epson Perfection V600 Photo', 'Escáner plano: 35 mm y formato medio.', 'B0056BZS5K', 'Epson', 'V600 Photo', 'Escáner', 'sage'],
    ],
  };

  const eq = DATOS.equipo;
  if (!DATOS.catsEquipo.includes('Correas de cuero')) DATOS.catsEquipo.splice(DATOS.catsEquipo.indexOf('Revelar en casa'), 0, 'Correas de cuero');
  for (const p of eq) {
    const f = !p.asin && ASIN_PARA[p.titulo];
    if (f) { p.asin = f[0]; if (f[1]) p.titulo = f[1]; }
  }
  const ya = new Set(eq.map(p => p.asin).filter(Boolean));
  for (const [grupo, filas] of Object.entries(NUEVOS))
    for (const [titulo, frase, asin, marca, corto, dato, tono] of filas)
      if (!ya.has(asin)) { ya.add(asin); eq.push({ titulo, frase, grupo, marca, corto, dato, tono, asin }); }
})();

// Piezas que comparten todas las páginas: cabecera, pie, tarjetas, catálogo por categorías y directorio.
const $ = id => document.getElementById(id);
const E = DATOS.enlaces;
const fuera = 'target="_blank" rel="noopener sponsored"';
const AVISO_AFILIADO = 'Enlaces de afiliado: en calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables.';

// Idioma de la página (lang del <html>). Las páginas en inglés están en /en/, con el mismo nombre de archivo,
// y cargan antes en/datos-en.js, que traduce DATOS. R es la raíz de la web vista desde la página.
const IDIOMA = document.documentElement.lang || 'es';
const EN = IDIOMA === 'en';
const DE = IDIOMA === 'de';
// Texto según el idioma de la página: L('español', 'English', 'Deutsch').
const L = (es, en, de) => DE ? de : EN ? en : es;
const R = EN || DE ? '../' : '';
// Páginas que tienen traducción. La lista la escribe construir_en.py: no tocar a mano.
const TRADUCIDAS = ['directorio.html', 'entrevista-bjorn-joachimsen.html', 'entrevista-julian-ochoa.html', 'entrevista-markus-kirchhofer.html', 'entrevista-sean-lotman.html', 'entrevistas.html', 'equipo.html', 'guia-blanco-y-negro-o-color-que-elegir.html', 'guia-camaras-analogicas-para-principiantes.html', 'guia-carretes-caducados.html', 'guia-cinestill-800t.html', 'guia-como-cargar-un-carrete-de-35-mm.html', 'guia-como-escanear-negativos-en-casa.html', 'guia-como-guardar-negativos-y-carretes.html', 'guia-como-guardar-y-cuidar-la-pelicula-instantanea.html', 'guia-como-llevar-un-diario-de-carretes.html', 'guia-como-poner-la-pelicula-en-una-instax-mini.html', 'guia-como-poner-la-pelicula-en-una-polaroid.html', 'guia-como-revelar-un-carrete-en-casa.html', 'guia-compatibilidades-instax-mini.html', 'guia-donde-revelar-carretes-en-espana.html', 'guia-errores-comunes-en-fotografia-analogica.html', 'guia-flic-film-pelicula-y-quimica-de-canada.html', 'guia-formatos-de-pelicula-35-mm-120-110.html', 'guia-foto-instantanea-en-blanco-o-negro.html', 'guia-fotografia-de-calle-en-analogico.html', 'guia-fujifilm-400.html', 'guia-ilford-hp5-plus-400.html', 'guia-instax-o-polaroid.html', 'guia-kodak-charmera.html', 'guia-kodak-colorplus-200.html', 'guia-kodak-desechable.html', 'guia-kodak-ektar-h35.html', 'guia-kodak-gold-200-o-colorplus-200.html', 'guia-kodak-gold-200-o-ultramax-400.html', 'guia-kodak-gold-200.html', 'guia-kodak-portra-400.html', 'guia-kodak-portra-800.html', 'guia-kodak-snapic-a1.html', 'guia-kodak-ultramax-400-o-fujifilm-400.html', 'guia-kodak-ultramax-400.html', 'guia-laminas-de-fotografia-analogica-para-regalar.html', 'guia-luz-roja-parpadea-instax.html', 'guia-pentax-17-o-kodak-ektar-h35.html', 'guia-pentax-17.html', 'guia-pilas-de-las-camaras-instantaneas.html', 'guia-polaroid-pokemon.html', 'guia-portra-400-o-ultramax-400.html', 'guia-que-carrete-comprar-para-empezar.html', 'guia-que-significa-el-iso-en-fotografia-analogica.html', 'guia-regalar-camara-instantanea-instax-polaroid.html', 'guia-regalos-para-un-fotografo-analogico.html', 'guia-regla-sunny-16.html', 'guia-te-han-regalado-una-camara-analogica-por-donde-empezar.html', 'guia-viajar-en-avion-con-carretes-rayos-x.html', 'guias.html', 'index.html', 'libros.html', 'privacidad.html', 'quienes-somos.html', 'recomendador-de-carretes.html', 'ropa.html'];
// Lo mismo para la versión alemana (/de/). La escribe construir_de.py: no tocar a mano.
const TRADUCIDAS_DE = ['buch-analog.html', 'directorio.html', 'equipo.html', 'film-logbuch.html', 'geschenke.html', 'guia-blanco-y-negro-o-color-que-elegir.html', 'guia-camaras-analogicas-para-principiantes.html', 'guia-carretes-caducados.html', 'guia-cinestill-800t.html', 'guia-como-cargar-un-carrete-de-35-mm.html', 'guia-como-escanear-negativos-en-casa.html', 'guia-como-guardar-negativos-y-carretes.html', 'guia-como-guardar-y-cuidar-la-pelicula-instantanea.html', 'guia-como-llevar-un-diario-de-carretes.html', 'guia-como-poner-la-pelicula-en-una-instax-mini.html', 'guia-como-poner-la-pelicula-en-una-polaroid.html', 'guia-como-revelar-un-carrete-en-casa.html', 'guia-compatibilidades-instax-mini.html', 'guia-donde-revelar-carretes-en-espana.html', 'guia-errores-comunes-en-fotografia-analogica.html', 'guia-flic-film-pelicula-y-quimica-de-canada.html', 'guia-formatos-de-pelicula-35-mm-120-110.html', 'guia-foto-instantanea-en-blanco-o-negro.html', 'guia-fotografia-de-calle-en-analogico.html', 'guia-fujifilm-400.html', 'guia-ilford-hp5-plus-400.html', 'guia-instax-o-polaroid.html', 'guia-kodak-charmera.html', 'guia-kodak-colorplus-200.html', 'guia-kodak-desechable.html', 'guia-kodak-ektar-h35.html', 'guia-kodak-gold-200-o-colorplus-200.html', 'guia-kodak-gold-200-o-ultramax-400.html', 'guia-kodak-gold-200.html', 'guia-kodak-portra-400.html', 'guia-kodak-portra-800.html', 'guia-kodak-snapic-a1.html', 'guia-kodak-ultramax-400-o-fujifilm-400.html', 'guia-kodak-ultramax-400.html', 'guia-laminas-de-fotografia-analogica-para-regalar.html', 'guia-luz-roja-parpadea-instax.html', 'guia-pentax-17-o-kodak-ektar-h35.html', 'guia-pentax-17.html', 'guia-pilas-de-las-camaras-instantaneas.html', 'guia-polaroid-pokemon.html', 'guia-portra-400-o-ultramax-400.html', 'guia-que-carrete-comprar-para-empezar.html', 'guia-que-significa-el-iso-en-fotografia-analogica.html', 'guia-regalar-camara-instantanea-instax-polaroid.html', 'guia-regalos-para-un-fotografo-analogico.html', 'guia-regla-sunny-16.html', 'guia-te-han-regalado-una-camara-analogica-por-donde-empezar.html', 'guia-viajar-en-avion-con-carretes-rayos-x.html', 'guias.html', 'index.html', 'libros.html', 'newsletter.html', 'privacidad.html', 'quienes-somos.html', 'recomendador-de-carretes.html', 'ropa.html'];
const ARCHIVO = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') + '.html';
// Adónde lleva el selector de idioma: a la misma página en ese idioma o, si no está traducida, a su portada.
// Una página puede decir sus equivalentes con OTRA_PAGINA antes de cargar este archivo: un texto (la pareja español/inglés,
// relativa a la página) o un objeto { es, en, de } con direcciones desde la raíz.
const SIN = a => a === 'index.html' ? '' : a.replace(/\.html$/, '');
const RAIZ = { es: '/', en: '/en/', de: '/de/' };
const HAY = { es: a => !DE || a === 'index.html' || TRADUCIDAS.includes(a), en: a => TRADUCIDAS.includes(a), de: a => TRADUCIDAS_DE.includes(a) };
const propia = i => typeof OTRA_PAGINA === 'object' ? OTRA_PAGINA[i] : typeof OTRA_PAGINA === 'string' && !DE && i !== 'de' ? OTRA_PAGINA : null;
const otra = i => propia(i) != null ? propia(i) : RAIZ[i] + (HAY[i](ARCHIVO) ? SIN(ARCHIVO) : '');
// Recuerda el idioma elegido en el selector: al abrir una página que existe en ese idioma, lleva a ella.
try {
  // En las fichas de libro no: quien pulsa un libro quiere ver ese libro, en el idioma que sea.
  const elegido = /^(libro-|book-|buch-|film-logbuch)/.test(ARCHIVO) ? null : localStorage.getItem('ae-idioma');
  if (elegido && elegido !== IDIOMA && RAIZ[elegido] && (propia(elegido) != null || HAY[elegido](ARCHIVO))) location.replace(otra(elegido) + location.hash);
} catch (e) {}

function cabecera(actual) {
  const menu = L(
    [['libros', 'Libros'], ['directorio#revelar', 'Dónde revelar'], ['directorio#comprar', 'Tiendas y talleres'], ['equipo', 'Equipo'], ['ropa', 'Ropa'], ['guias', 'Guías'], ['entrevistas', 'Entrevistas']],
    [['libros', 'Books'], ['equipo', 'Gear'], ['ropa', 'Apparel'], ['guias', 'Guides'], ['entrevistas', 'Interviews'], ['directorio', 'Directory']],
    [['libros', 'Bücher'], ['equipo', 'Ausrüstung'], ['ropa', 'Bekleidung'], ['guias', 'Ratgeber'], ['directorio', 'Verzeichnis']]);
  const idioma = `<span class="idioma" id="idioma">${[['es', 'ES', 'Español'], ['en', 'EN', 'English'], ['de', 'DE', 'Deutsch']].map(([i, t, n]) => i === IDIOMA ? `<b title="${n}">${t}</b>` : `<a href="${otra(i)}" data-i="${i}" lang="${i}" hreflang="${i}" title="${n}">${t}</a>`).join('<i>|</i>')}</span>`;
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="ancho barra">
    <a class="marca" href="./"><img src="${R}img/marca/avatar.png" alt=""><span class="logo">ANALOG<br>EDITIONS</span></a>
    <nav>${menu.map(([h, t]) => `<a href="${h}"${h.startsWith(SIN(actual)) ? ' class="aqui"' : ''}>${t}</a>`).join('')}</nav>
    <div class="acciones">
      ${idioma}
      <button type="button" class="boton mini claro" id="compartir" aria-label="${L('Compartir esta página', 'Share this page', 'Diese Seite teilen')}"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg><span>${EN ? 'Share' : 'Compartir'}</span></button>
      <a class="boton mini" href="libros">${L('Tienda', 'Shop', 'Shop')}</a>
    </div>
  </div>
  <div class="ancho movil">${menu.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div></header>`);

/* Aviso de rebajas en la ropa. Sin porcentaje ni fecha: cambian en Redbubble. Poner false para quitarlo. */
const REBAJAS = true;
if (REBAJAS) document.documentElement.classList.add('rebajas');
if (REBAJAS && /\/(index|ropa)?(\.html)?$/.test(location.pathname)) {
  const cab = document.querySelector('header');
  if (cab) cab.insertAdjacentHTML('afterend', '<p style="margin:0;padding:12px 16px;text-align:center;background:#c4451c;color:#fff;font-weight:600">'
    + L('La ropa y las láminas suelen tener rebajas en Redbubble. ', 'Our apparel and prints are often on sale at Redbubble. ', 'Kleidung und Drucke gibt es bei Redbubble oft im Angebot. ')
    + '<a href="https://www.redbubble.com/people/ANALOGEDITIONS/shop" target="_blank" rel="noopener" style="color:#fff;text-decoration:underline">'
    + L('Mira el precio de hoy', 'See today\'s price', 'Heutigen Preis ansehen') + '</a></p>');
}
  $('compartir').onclick = comparte;
  $('idioma').querySelectorAll('a').forEach(a => a.onclick = e => { try { localStorage.setItem('ae-idioma', e.currentTarget.dataset.i); } catch (x) {} });
}

// Abre el menú de compartir del móvil; donde no existe, copia el enlace.
async function comparte() {
  const c = document.querySelector('link[rel="canonical"]');
  const url = (c ? c.href : location.origin + location.pathname) + location.hash;
  if (navigator.share) {
    try { await navigator.share({ title: document.title, url }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); } catch (e) { prompt(L('Copia este enlace:', 'Copy this link:', 'Kopiere diesen Link:'), url); return; }
  document.body.insertAdjacentHTML('beforeend', `<div class="copiado" role="status">${L('¡Enlace copiado!', 'Link copied!', 'Link kopiert!')}</div>`);
  const aviso = document.body.lastElementChild;
  setTimeout(() => aviso.remove(), 2000);
}

function pie() {
  if (EN) return pieEn();
  if (DE) return pieDe();
  document.body.insertAdjacentHTML('beforeend', `<div class="ancho"><div class="suscribe">
    <img src="img/marca/mascota.png" alt="">
    <div><b>Recibe El Revelado del Domingo</b><span>Nuestro boletín semanal: noticias del mundo analógico, un consejo y lo nuevo de Analog Editions, cada domingo. Al suscribirte te regalamos un PDF: la chuleta Sunny 16 y tu primer carrete. Gratis, y te das de baja cuando quieras.</span></div>
    <a class="boton" href="${E.newsletter}" target="_blank" rel="noopener">Suscríbete gratis</a>
  </div></div>
  <footer><div class="ancho">
    <div class="cols">
      <div><span class="logo" style="font-size:1.7rem">ANALOG<br>EDITIONS</span><p style="margin-top:12px;opacity:.75">Libros, cuadernos y recursos de fotografía analógica.</p><p style="opacity:.75">Comparte tus fotos en película con <b>#analogeditions</b>.</p></div>
      <div><h4>Tienda</h4><a href="libros">Libros y cuadernos</a><a href="equipo">Equipo recomendado</a><a href="ropa">Ropa y regalos</a><a href="guias">Guías</a><a href="entrevistas">Entrevistas</a><a href="herramientas">Herramientas gratis</a></div>
      <div><h4>Directorio</h4><a href="directorio#revelar">Dónde revelar</a><a href="directorio#comprar">Tiendas</a><a href="directorio#reparar">Talleres de reparación</a></div>
      <div><h4>Síguenos</h4><a href="${E.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${E.pinterest}" target="_blank" rel="noopener">Pinterest</a><a href="${E.newsletter}" target="_blank" rel="noopener">Newsletter</a></div>
    </div>
    <p class="legal">
      <a href="boletin">El Revelado del Domingo</a><br>
      <a href="quienes-somos">Quiénes somos</a><br>
      <a href="privacidad">Privacidad y cookies</a><br>
      © 2026 Analog Editions. En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables. Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus afiliados. Las marcas citadas pertenecen a sus dueños y se nombran solo para identificar sus productos. Esta web no vende directamente: las compras se hacen en Amazon y Redbubble. Los precios son orientativos y pueden cambiar; el válido es el de la tienda. Los datos del directorio son informativos; confirma horarios y servicios con cada negocio.
    </p>
  </div></footer>`);
}

// Pie de la versión inglesa. El boletín y el directorio solo están en español: se avisa.
function pieEn() {
  document.body.insertAdjacentHTML('beforeend', `<div class="ancho"><div class="suscribe">
    <img src="${R}img/marca/mascota.png" alt="">
    <div><b>El Revelado del Domingo, our Sunday newsletter</b><span>Film photography news, one tip and what is new at Analog Editions, every Sunday. It is written in Spanish. Free, and you can unsubscribe whenever you like.</span></div>
    <a class="boton" href="${E.newsletter}" target="_blank" rel="noopener">Subscribe for free</a>
  </div></div>
  <footer><div class="ancho">
    <div class="cols">
      <div><span class="logo" style="font-size:1.7rem">ANALOG<br>EDITIONS</span><p style="margin-top:12px;opacity:.75">Film photography books, log books and resources.</p></div>
      <div><h4>Shop</h4><a href="libros">Books and log books</a><a href="equipo">Recommended gear</a><a href="ropa">Apparel and gifts</a><a href="recomendador-de-carretes">Which film should I buy</a><a href="guias">Guides</a><a href="entrevistas">Interviews</a></div>
      <div><h4>Directory</h4><a href="guia-donde-revelar-carretes-en-espana">Film labs in Spain</a><a href="directorio">Full directory</a></div>
      <div><h4>Follow us</h4><a href="${E.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${E.pinterest}" target="_blank" rel="noopener">Pinterest</a><a href="${E.newsletter}" target="_blank" rel="noopener">Newsletter (in Spanish)</a></div>
    </div>
    <p class="legal">
      <a href="quienes-somos">About us</a><br>
      <a href="privacidad">Privacy and cookies</a><br>
      © 2026 Analog Editions. As an Amazon Associate we earn from qualifying purchases made through the Amazon.es links on our Spanish pages. Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates. The brands mentioned belong to their owners and are named only to identify their products. This site does not sell directly: purchases are made on Amazon and Redbubble. Prices are indicative and may change; the valid price is the one shown by the store. Directory details are for information only; confirm opening hours and services with each business.
    </p>
  </div></footer>`);
}

// Pie de la versión alemana. El boletín solo está en español: se avisa. Sin entrevistas (no hay permiso para traducirlas).
function pieDe() {
  document.body.insertAdjacentHTML('beforeend', `<div class="ancho"><div class="suscribe">
    <img src="${R}img/marca/mascota.png" alt="">
    <div><b>El Revelado del Domingo, unser Sonntags-Newsletter</b><span>Neuigkeiten aus der analogen Fotografie, ein Tipp und das Neueste von Analog Editions, jeden Sonntag. Er erscheint auf Spanisch. Kostenlos und jederzeit kündbar.</span></div>
    <a class="boton" href="${E.newsletter}" target="_blank" rel="noopener">Kostenlos abonnieren</a>
  </div></div>
  <footer><div class="ancho">
    <div class="cols">
      <div><span class="logo" style="font-size:1.7rem">ANALOG<br>EDITIONS</span><p style="margin-top:12px;opacity:.75">Bücher, Logbücher und Wissen für die analoge Fotografie.</p></div>
      <div><h4>Shop</h4><a href="libros">Bücher und Logbücher</a><a href="buch-analog">ANALOG, das Handbuch</a><a href="film-logbuch">Film-Logbuch</a><a href="equipo">Empfohlene Ausrüstung</a><a href="ropa">Bekleidung und Geschenke</a><a href="geschenke">Geschenke für Analog-Fotografen</a></div>
      <div><h4>Wissen</h4><a href="guias">Ratgeber</a><a href="recomendador-de-carretes">Welchen Film soll ich kaufen?</a><a href="directorio">Labore und Läden in Spanien</a></div>
      <div><h4>Folge uns</h4><a href="${E.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${E.pinterest}" target="_blank" rel="noopener">Pinterest</a><a href="newsletter">Newsletter (auf Spanisch)</a></div>
    </div>
    <p class="legal">
      <a href="quienes-somos">Über uns</a><br>
      <a href="privacidad">Datenschutz und Cookies</a><br>
      © 2026 Analog Editions. ${TAGS.de ? 'Als Amazon-Partner verdienen wir an qualifizierten Verkäufen. ' : ''}Amazon und das Amazon-Logo sind Marken von Amazon.com, Inc. oder seinen verbundenen Unternehmen. Die genannten Marken gehören ihren Inhabern und werden nur genannt, um ihre Produkte zu bezeichnen. Diese Website verkauft nicht selbst: Gekauft wird bei Amazon und Redbubble. Preise sind Richtwerte und können sich ändern; es gilt der Preis im jeweiligen Shop. Die Angaben im Verzeichnis dienen nur der Information; bitte Öffnungszeiten und Leistungen direkt beim jeweiligen Geschäft erfragen.
    </p>
  </div></footer>`);
}

// Libros para la página: primero los de su idioma, después los ingleses y luego el resto.
// Si en el idioma de la página no hay ninguno, salen los de inglés con un aviso corto.
function librosDeLaPagina(lista) {
  const orden = l => l.idioma === IDIOMA ? 0 : l.idioma === 'en' ? 1 : l.idioma === 'es' ? 2 : 3;
  return { lista: [...lista].sort((a, b) => orden(a) - orden(b)), aviso: lista.some(l => l.idioma === IDIOMA) ? '' : 'No books in this language yet: these are our books in English.' };
}
// Cada idioma lleva a su tienda de Amazon (Jorge, 22 dic 2026): español a Amazon.es, inglés a Amazon.com y alemán a Amazon.de.
// Etiquetas de afiliado por tienda: hoy solo hay cuenta en Amazon.es. Cuando Jorge tenga las de .com y .de, se escriben aquí
// y los enlaces de esas tiendas pasan solos a llevar etiqueta y rel="sponsored".
const TAGS = { es: TAG, com: '', de: '', fr: '' };
const DOM = L('es', 'com', 'de');
const conTag = (url, dom) => TAGS[dom] ? url + (url.includes('?') ? '&' : '?') + 'tag=' + TAGS[dom] : url;
const relTienda = dom => `target="_blank" rel="noopener${TAGS[dom] ? ' sponsored' : ''}"`;
// Libros: son de KDP y tienen el mismo ASIN en todas las tiendas. Los que están en alemán o francés van siempre a su tienda.
const TIENDA = { de: 'de', fr: 'fr' };
const tiendaLibro = l => DOM === 'es' ? 'es' : TIENDA[l.idioma] || DOM;
const enlaceLibro = l => { const t = tiendaLibro(l); return `href="${conTag(`https://www.amazon.${t}/dp/${t === 'com' && l.asinCom || l.asin}`, t)}" ${relTienda(t)}`; };
// Equipo: en español, la ficha de Amazon.es. En las otras tiendas no hemos podido comprobar ficha por ficha, así que
// el enlace busca el producto por su nombre en la tienda del idioma.
const enlaceEquipo = p => DOM === 'es' ? `href="${p.asin ? amazon(p.asin) : busca(p.q)}" ${fuera}`
  : `href="${conTag(`https://www.amazon.${DOM}/s?k=${encodeURIComponent((p.titulo || '').replace(/[,·:]/g, ' ').replace(/\s+/g, ' '))}`, DOM)}" ${relTienda(DOM)}`;

const FICHAS = { es: { B0HT8Y822W: 'libro-analogico', B0HVVJXBWX: 'libro-street', B0HV5M3WSP: 'libro-revelar', B0HVY3W85T: 'libro-clic',
  B0HT93Q24L: 'en/book-analog', B0HT93SB9H: 'en/book-analog', B0HX24HTHG: 'en/book-street', B0HXZZD5T3: 'en/book-develop', B0HXZLCN37: 'de/buch-analog' },
  en: { B0HT93Q24L: 'book-analog', B0HT93SB9H: 'book-analog', B0HX24HTHG: 'book-street', B0HXZZD5T3: 'book-develop' } };
function tarjetaLibro(l) {
  const venta = l.estado === 'venta';
  const chapa = venta ? (l.chapa ? `<span class="chapa roja">${l.chapa}</span>` : '') : `<span class="chapa">${L('Muy pronto', 'Coming soon', 'Demnächst')}</span>`;
  const boton = L(l.precio ? 'Ver en Amazon' : 'Ver precio en Amazon', `See on Amazon.${tiendaLibro(l)}`, `Bei Amazon.${tiendaLibro(l)} ansehen`);
  // Si el libro tiene ficha nuestra, la tarjeta lleva allí (29 dic 2026); el botón de Amazon está arriba de la ficha.
  const propia = venta && (DOM === 'es' ? FICHAS.es[l.asin] && R + FICHAS.es[l.asin] : DOM === 'com' && FICHAS.en[l.asin] && R + 'en/' + FICHAS.en[l.asin]);
  const dentro = `<div class="marco">${chapa}<img src="${R}${l.img}" alt="${L('Portada de', 'Cover of', 'Cover von')} ${l.titulo}" loading="lazy"></div>
    <small>${l.tipo}</small><b>${l.titulo}</b><p>${l.sub}</p>
    <div class="pie"><span class="precio">${l.precio}</span>${venta ? `<span class="boton mini">${propia ? L('Ver el libro', 'See the book', '') : boton}</span>` : ''}</div>`;
  return venta ? `<a class="tarjeta" ${propia ? `href="${propia}"` : enlaceLibro(l)}>${dentro}</a>` : `<div class="tarjeta">${dentro}</div>`;
}

// Foto de un producto: la de datos.js o, si no, la que haya en img/equipo con su ASIN (lista en fotos.js, la genera fotos_equipo.py).
// 'es' es el título en español, que en/datos-en.js guarda antes de traducirlo: así el código no cambia con el idioma.
const idEquipo = p => p.asin || clave(p.es || p.titulo);
const fotoEquipo = p => p.img || (typeof FOTOS !== 'undefined' && FOTOS.includes(idEquipo(p)) ? `img/equipo/${idEquipo(p)}.jpg` : '');

function tarjetaEquipo(p) {
  const foto = fotoEquipo(p);
  const marco = foto
    ? `<div class="marco blanco"><img src="${R}${foto}" alt="${p.titulo}" loading="lazy"></div>`
    : `<div class="marco caja ${p.tono}"><em>${p.marca}</em><strong>${p.corto}</strong><span>${p.dato}</span></div>`;
  return `<a class="tarjeta" ${enlaceEquipo(p)}>${marco}
    <small>${p.grupo}</small><b>${p.titulo}</b><p>${p.frase}</p>
    <div class="pie"><span></span><span class="boton mini claro">${L('Ver precio en Amazon', 'See on Amazon.com', 'Bei Amazon.de ansehen')}</span></div></a>`;
}

function tarjetaMerch(m) {
  return `<a class="tarjeta" href="${m.url}" target="_blank" rel="noopener">
    <div class="marco${(m.catEs || m.cat) === 'Láminas técnicas' ? '' : ' lleno'}"><img src="${R}${m.img}" alt="${m.alt || m.tipo + ' ' + m.titulo}" loading="lazy"></div>
    <small>${m.tipo}</small><b>${m.titulo}</b>
    <div class="pie"><span class="precio">${m.precio}</span><span class="boton mini claro">${L('Ver en Redbubble', 'See on Redbubble', 'Bei Redbubble ansehen')}</span></div></a>`;
}

// Catálogo: botones de categoría arriba y un bloque por categoría. La categoría elegida va en la dirección (#camisetas) para poder enlazarla.
const clave = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');
function catalogo(items, campo, cats, tarjeta, extra) {
  // Buscador y filtro extra (idioma en libros, tipo en equipo): los crea el JS encima de los botones de categoría,
  // así funciona igual con las tarjetas que prerender.py deja escritas en el HTML. 'extra' = { nombre, opciones: [[etiqueta, x => bool], ...] }.
  const sin = t => (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const texto = x => sin([x.titulo, x.sub, x.tipo, x.marca, x.frase, x.corto, x.dato, x.es, x[campo]].join(' '));
  let q = '', ex = -1;
  document.querySelectorAll('.buscacat').forEach(x => x.remove()); // el que dejó escrito prerender.py
  $('cats').insertAdjacentHTML('beforebegin', `<div class="filtros buscacat"><input id="busca-cat" type="search" aria-label="${L('Buscar', 'Search', 'Suchen')}" placeholder="${L('Busca por título, marca o palabra…', 'Search by title, brand or word…', 'Suche nach Titel, Marke oder Stichwort…')}">`
    + (extra ? `<span class="extra" id="extra-cat" role="group" aria-label="${extra.nombre}"><button data-x="-1" class="activo">${L('Todos', 'All', 'Alle')}</button>${extra.opciones.map((o, i) => `<button data-x="${i}">${o[0]}</button>`).join('')}</span>` : '') + '</div>');
  const pinta = () => {
    const h = location.hash.slice(1);
    const sel = cats.find(c => clave(c) === h) || '';
    const pal = sin(q).split(/\s+/).filter(Boolean);
    const vis = items.filter(x => (ex < 0 || extra.opciones[ex][1](x)) && pal.every(w => texto(x).includes(w)));
    const de = c => vis.filter(x => x[campo] === c);
    $('cats').innerHTML = `<button data-c="" class="${sel ? '' : 'activo'}">${L('Todo', 'All', 'Alle')}</button>` + cats.map(c => `<button data-c="${clave(c)}" class="${c === sel ? 'activo' : ''}">${c} <i>${de(c).length}</i></button>`).join('');
    $('catalogo').innerHTML = cats.filter(c => (!sel || c === sel) && de(c).length).map(c => `<h3 class="grupo">${c}</h3><div class="fila">${de(c).map(tarjeta).join('')}</div>`).join('')
      || `<p class="nota">${L('No hay nada con esa búsqueda. Prueba con otra palabra o quita los filtros.', 'Nothing matches that search. Try another word or clear the filters.', 'Dazu haben wir nichts gefunden. Versuch es mit einem anderen Wort oder setz die Filter zurück.')}</p>`;
  };
  $('busca-cat').addEventListener('input', e => { q = e.target.value; pinta(); });
  if (extra) $('extra-cat').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ex = +b.dataset.x; $('extra-cat').querySelectorAll('button').forEach(x => x.classList.toggle('activo', x === b)); pinta(); });
  $('cats').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { history.replaceState(null, '', '#' + b.dataset.c); pinta(); } });
  addEventListener('hashchange', pinta);
  pinta();
}
// Filtros extra de los catálogos (buscador y filtros, 21 dic 2026).
const FILTRO_IDIOMA = { nombre: L('Idioma', 'Language', 'Sprache'), opciones: L(
  [['Español', l => l.idioma === 'es'], ['English', l => l.idioma === 'en'], ['Otros', l => l.idioma !== 'en' && l.idioma !== 'es']],
  [['English', l => l.idioma === 'en'], ['Spanish', l => l.idioma === 'es'], ['Other', l => l.idioma !== 'en' && l.idioma !== 'es']],
  [['Deutsch', l => l.idioma === 'de'], ['Englisch', l => l.idioma === 'en'], ['Spanisch', l => l.idioma === 'es'], ['Französisch', l => l.idioma === 'fr']]) };
const tipoEquipo = p => { const g = (p.grupo || '').toLowerCase(); return /c[aá]mara|camera|kamera|correa|strap|riemen|gurt/.test(g) ? 'camara' : /revel|develop|entwick/.test(g) ? 'revelado' : /escan|scan/.test(g) ? 'escaneo' : 'pelicula'; };
const FILTRO_TIPO = { nombre: L('Tipo', 'Type', 'Art'), opciones: [[L('Película', 'Film', 'Film'), 'pelicula'], [L('Cámaras', 'Cameras', 'Kameras'), 'camara'], [L('Revelado', 'Developing', 'Entwicklung'), 'revelado'], [L('Escaneo', 'Scanning', 'Scannen'), 'escaneo']].map(([n, t]) => [n, p => tipoEquipo(p) === t]) };

// Directorio: filtro por texto y por tipo. Debajo, el libro que encaja con lo que se busca. 'max' limita cuántos salen (portada).
const NOMBRE = { revelar: 'Revelar', comprar: 'Comprar', reparar: 'Reparar' };
function directorio(max) {
  let tipo = NOMBRE[location.hash.slice(1)] ? location.hash.slice(1) : '';
  const pinta = () => {
    const q = $('busca').value.trim().toLowerCase();
    document.querySelectorAll('.filtros button').forEach(x => x.classList.toggle('activo', x.dataset.t === tipo));
    const lista = [...DATOS.sitios].sort((a, b) => (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0)).filter(s => (!tipo || s.tipo.includes(tipo)) && (!q || (s.nombre + ' ' + s.ciudad + ' ' + s.pais).toLowerCase().includes(q)));
    $('sitios').innerHTML = lista.slice(0, max || 999).map(s => `<div class="sitio${s.destacado ? ' destacado' : ''}">${s.destacado ? '<span class="sello">Recomendado</span>' : ''}<span class="lugar">${s.ciudad}</span><br><b>${s.nombre}</b><p>${s.nota}</p>
      <div class="etqs">${s.tipo.map(t => `<span class="etq ${t}">${NOMBRE[t]}</span>`).join('')}${s.web ? `<a href="${s.web}" target="_blank" rel="noopener${s.destacado ? '' : ' nofollow'}">Web →</a>` : ''}</div></div>`).join('')
      || '<p>No tenemos nada todavía en esa zona.</p>';
    const tema = tipo || 'revelar';
    const l = DATOS.libros.find(x => x.img && x.temas.includes(tema)) || DATOS.libros[0];
    const venta = l.estado === 'venta';
    $('recomienda').innerHTML = `<img src="${l.img}" alt=""><div><small class="sobre">Nuestro libro para esto</small><br><b>${l.titulo}</b><br><span>${l.sub}</span></div>
      ${venta ? `<a class="boton mini" href="${amazon(l.asin)}" ${fuera}>Ver en Amazon</a>` : '<span class="boton mini claro">Muy pronto</span>'}`;
  };
  $('busca').addEventListener('input', pinta);
  document.querySelectorAll('.filtros button').forEach(b => b.addEventListener('click', () => { tipo = b.dataset.t; pinta(); }));
  addEventListener('hashchange', () => { if (NOMBRE[location.hash.slice(1)]) { tipo = location.hash.slice(1); pinta(); } });
  pinta();
}
const BUSCADOR = `<div class="buscador">
  <div class="filtros">
    <input id="busca" type="search" placeholder="Busca por ciudad o nombre: Madrid, Palma, Carmencita…">
    <button data-t="">Todo</button><button data-t="revelar">Revelar</button><button data-t="comprar">Comprar</button><button data-t="reparar">Reparar</button>
  </div>
  <div class="sitios" id="sitios"></div>
  <div class="recomienda" id="recomienda"></div>
</div>`;

// Guías: pinta los productos que el artículo pide por código (ver construir_guias.py).
function incrusta() {
  const pon = (attr, sep, busca, tarjeta) => document.querySelectorAll(`[${attr}]`).forEach(d => {
    d.innerHTML = d.getAttribute(attr).split(sep).map(k => { const x = busca(k.trim()); if (!x) console.error('Guía: no existe', attr, k); return x ? tarjeta(x) : ''; }).join('');
  });
  pon('data-equipo', ',', k => DATOS.equipo.find(p => idEquipo(p) === k), tarjetaEquipo);
  pon('data-libros', ',', k => DATOS.libros.find(l => l.id === k && l.img), tarjetaLibro);
  pon('data-merch', ';', k => DATOS.merch.find(m => (m.es || m.titulo + '|' + m.tipo) === k), tarjetaMerch);
  const n = $('news-guia'); if (n) n.href = E.newsletter;
}
// App instalable (PWA): registra el service worker y muestra el botón «Instalar app».
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
(function () {
  const yaApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (yaApp || localStorage.getItem('ae-sin-app')) return;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  let evento = null;
  const pon = () => {
    if (document.getElementById('instala')) return;
    document.body.insertAdjacentHTML('beforeend', `<div id="instala"><button type="button" id="instala-ok">📲 ${L('Instalar la app', 'Install the app', 'App installieren')}</button><button type="button" id="instala-no" aria-label="${L('Cerrar', 'Close', 'Schließen')}">×</button></div>`);
    document.getElementById('instala-ok').onclick = async () => {
      if (evento) { evento.prompt(); await evento.userChoice; evento = null; document.getElementById('instala').remove(); }
      else alert(L('Para instalar la app: pulsa el botón Compartir de Safari y elige «Añadir a pantalla de inicio».', 'To install the app: tap the Share button in Safari and choose "Add to Home Screen".', 'So installierst du die App: Tippe in Safari auf „Teilen“ und wähle „Zum Home-Bildschirm“.'));
    };
    document.getElementById('instala-no').onclick = () => { localStorage.setItem('ae-sin-app', '1'); document.getElementById('instala').remove(); };
  };
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); evento = e; pon(); });
  window.addEventListener('appinstalled', () => { const b = document.getElementById('instala'); if (b) b.remove(); });
  if (ios) window.addEventListener('load', pon);
})();

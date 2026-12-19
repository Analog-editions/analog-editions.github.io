// Piezas que comparten todas las páginas: cabecera, pie, tarjetas, catálogo por categorías y directorio.
const $ = id => document.getElementById(id);
const E = DATOS.enlaces;
const fuera = 'target="_blank" rel="noopener sponsored"';
const AVISO_AFILIADO = 'Enlaces de afiliado: en calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables.';

// Idioma de la página (lang del <html>). Las páginas en inglés están en /en/, con el mismo nombre de archivo,
// y cargan antes en/datos-en.js, que traduce DATOS. R es la raíz de la web vista desde la página.
const IDIOMA = document.documentElement.lang || 'es';
const EN = IDIOMA === 'en';
const R = EN ? '../' : '';
// Páginas que tienen traducción. La lista la escribe construir_en.py: no tocar a mano.
const TRADUCIDAS = ['equipo.html', 'guia-camaras-analogicas-para-principiantes.html', 'guia-como-revelar-un-carrete-en-casa.html', 'guia-donde-revelar-carretes-en-espana.html', 'guia-flic-film-pelicula-y-quimica-de-canada.html', 'guia-que-carrete-comprar-para-empezar.html', 'guia-regalos-para-un-fotografo-analogico.html', 'guias.html', 'index.html', 'libros.html'];
const ARCHIVO = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') + '.html';
// Adónde lleva el selector de idioma: a la misma página en el otro idioma o, si no está traducida, a la portada en inglés.
const OTRA = EN ? '../' + ARCHIVO : 'en/' + (TRADUCIDAS.includes(ARCHIVO) ? ARCHIVO : 'index.html');
// Recuerda el idioma elegido en el selector: al abrir una página que existe en ese idioma, lleva a ella.
try {
  const elegido = localStorage.getItem('ae-idioma');
  if (elegido && elegido !== IDIOMA && (EN ? elegido === 'es' : elegido === 'en' && TRADUCIDAS.includes(ARCHIVO))) location.replace(OTRA + location.hash);
} catch (e) {}

function cabecera(actual) {
  const menu = EN
    ? [['libros.html', 'Books'], ['equipo.html', 'Gear'], ['./#ropa', 'Apparel'], ['guias.html', 'Guides'], ['guia-donde-revelar-carretes-en-espana.html', 'Film labs in Spain']]
    : [['libros.html', 'Libros'], ['directorio.html#revelar', 'Dónde revelar'], ['directorio.html#comprar', 'Tiendas y talleres'], ['equipo.html', 'Equipo'], ['ropa.html', 'Ropa'], ['guias.html', 'Guías']];
  const idioma = `<span class="idioma" id="idioma">${EN ? `<a href="${OTRA}" data-i="es" lang="es" hreflang="es" title="Español">ES</a><i>|</i><b title="English">EN</b>` : `<b title="Español">ES</b><i>|</i><a href="${OTRA}" data-i="en" lang="en" hreflang="en" title="English">EN</a>`}</span>`;
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="ancho barra">
    <a class="marca" href="index.html"><img src="${R}img/marca/avatar.png" alt=""><span class="logo">ANALOG<br>EDITIONS</span></a>
    <nav>${menu.map(([h, t]) => `<a href="${h}"${h.startsWith(actual) ? ' class="aqui"' : ''}>${t}</a>`).join('')}</nav>
    <div class="acciones">
      ${idioma}
      <button type="button" class="boton mini claro" id="compartir" aria-label="${EN ? 'Share this page' : 'Compartir esta página'}"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg><span>${EN ? 'Share' : 'Compartir'}</span></button>
      <a class="boton mini" href="libros.html">${EN ? 'Shop' : 'Tienda'}</a>
    </div>
  </div>
  <div class="ancho movil">${menu.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div></header>`);
  $('compartir').onclick = comparte;
  $('idioma').querySelector('a').onclick = e => { try { localStorage.setItem('ae-idioma', e.currentTarget.dataset.i); } catch (x) {} };
}

// Abre el menú de compartir del móvil; donde no existe, copia el enlace.
async function comparte() {
  const c = document.querySelector('link[rel="canonical"]');
  const url = (c ? c.href : location.origin + location.pathname) + location.hash;
  if (navigator.share) {
    try { await navigator.share({ title: document.title, url }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); } catch (e) { prompt(EN ? 'Copy this link:' : 'Copia este enlace:', url); return; }
  document.body.insertAdjacentHTML('beforeend', `<div class="copiado" role="status">${EN ? 'Link copied!' : '¡Enlace copiado!'}</div>`);
  const aviso = document.body.lastElementChild;
  setTimeout(() => aviso.remove(), 2000);
}

function pie() {
  if (EN) return pieEn();
  document.body.insertAdjacentHTML('beforeend', `<div class="ancho"><div class="suscribe">
    <img src="img/marca/mascota.png" alt="">
    <div><b>Recibe El Revelado del Domingo</b><span>Nuestro boletín semanal: noticias del mundo analógico, un consejo y lo nuevo de Analog Editions, cada domingo. Al suscribirte te regalamos la chuleta de exposición en PDF. Gratis, y te das de baja cuando quieras.</span></div>
    <a class="boton" href="${E.newsletter}" target="_blank" rel="noopener">Suscríbete gratis</a>
  </div></div>
  <footer><div class="ancho">
    <div class="cols">
      <div><span class="logo" style="font-size:1.7rem">ANALOG<br>EDITIONS</span><p style="margin-top:12px;opacity:.75">Libros, cuadernos y recursos de fotografía analógica.</p></div>
      <div><h4>Tienda</h4><a href="libros.html">Libros y cuadernos</a><a href="equipo.html">Equipo recomendado</a><a href="ropa.html">Ropa y regalos</a><a href="guias.html">Guías</a></div>
      <div><h4>Directorio</h4><a href="directorio.html#revelar">Dónde revelar</a><a href="directorio.html#comprar">Tiendas</a><a href="directorio.html#reparar">Talleres de reparación</a></div>
      <div><h4>Síguenos</h4><a href="${E.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${E.pinterest}" target="_blank" rel="noopener">Pinterest</a><a href="${E.newsletter}" target="_blank" rel="noopener">Newsletter</a></div>
    </div>
    <p class="legal">
      <a href="quienes-somos.html">Quiénes somos</a><br>
      <a href="privacidad.html">Privacidad y cookies</a><br>
      © 2026 Analog Editions. En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables. Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus afiliados. Las marcas citadas pertenecen a sus dueños y se nombran solo para identificar sus productos. Esta web no vende directamente: las compras se hacen en Amazon y Redbubble. Los precios son orientativos y pueden cambiar; el válido es el de la tienda. Los datos del directorio son informativos; confirma horarios y servicios con cada negocio.
    </p>
  </div></footer>`);
}

// Pie de la versión inglesa. El boletín, el directorio, «Quiénes somos» y la privacidad solo están en español: se avisa.
function pieEn() {
  document.body.insertAdjacentHTML('beforeend', `<div class="ancho"><div class="suscribe">
    <img src="${R}img/marca/mascota.png" alt="">
    <div><b>El Revelado del Domingo, our Sunday newsletter</b><span>Film photography news, one tip and what is new at Analog Editions, every Sunday. It is written in Spanish. Free, and you can unsubscribe whenever you like.</span></div>
    <a class="boton" href="${E.newsletter}" target="_blank" rel="noopener">Subscribe for free</a>
  </div></div>
  <footer><div class="ancho">
    <div class="cols">
      <div><span class="logo" style="font-size:1.7rem">ANALOG<br>EDITIONS</span><p style="margin-top:12px;opacity:.75">Film photography books, log books and resources.</p></div>
      <div><h4>Shop</h4><a href="libros.html">Books and log books</a><a href="equipo.html">Recommended gear</a><a href="${E.redbubble}" target="_blank" rel="noopener">Apparel and gifts</a><a href="guias.html">Guides</a></div>
      <div><h4>Directory</h4><a href="guia-donde-revelar-carretes-en-espana.html">Film labs in Spain</a><a href="../directorio.html">Full directory (in Spanish)</a></div>
      <div><h4>Follow us</h4><a href="${E.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${E.pinterest}" target="_blank" rel="noopener">Pinterest</a><a href="${E.newsletter}" target="_blank" rel="noopener">Newsletter (in Spanish)</a></div>
    </div>
    <p class="legal">
      <a href="../quienes-somos.html">About us (in Spanish)</a><br>
      <a href="../privacidad.html">Privacy and cookies (in Spanish)</a><br>
      © 2026 Analog Editions. As an Amazon Associate we earn from qualifying purchases. Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates. The brands mentioned belong to their owners and are named only to identify their products. This site does not sell directly: purchases are made on Amazon and Redbubble. Prices are indicative and may change; the valid price is the one shown by the store. Directory details are for information only; confirm opening hours and services with each business.
    </p>
  </div></footer>`);
}

// Libros para la página: primero los de su idioma, después los ingleses y luego el resto.
// Si en el idioma de la página no hay ninguno, salen los de inglés con un aviso corto.
function librosDeLaPagina(lista) {
  const orden = l => l.idioma === IDIOMA ? 0 : l.idioma === 'en' ? 1 : l.idioma === 'es' ? 2 : 3;
  return { lista: [...lista].sort((a, b) => orden(a) - orden(b)), aviso: lista.some(l => l.idioma === IDIOMA) ? '' : 'No books in this language yet: these are our books in English.' };
}
// En la versión inglesa, los libros que no son en español enlazan a su tienda de Amazon sin etiqueta de afiliado
// (Jorge, 17 dic 2026: en esas tiendas no hace falta afiliación). Los de Amazon.es siguen con la etiqueta y su aviso.
const TIENDA = { en: 'com', de: 'de', fr: 'fr' };
const tiendaLibro = l => EN && l.idioma !== 'es' ? TIENDA[l.idioma] || 'com' : 'es';
const enlaceLibro = l => tiendaLibro(l) === 'es' ? `href="${amazon(l.asin)}" ${fuera}` : `href="https://www.amazon.${tiendaLibro(l)}/dp/${tiendaLibro(l) === 'com' && l.asinCom || l.asin}" target="_blank" rel="noopener"`;

function tarjetaLibro(l) {
  const venta = l.estado === 'venta';
  const chapa = venta ? (l.chapa ? `<span class="chapa roja">${l.chapa}</span>` : '') : `<span class="chapa">${EN ? 'Coming soon' : 'Muy pronto'}</span>`;
  const boton = EN ? `See on Amazon.${tiendaLibro(l)}` : l.precio ? 'Ver en Amazon' : 'Ver precio en Amazon';
  const dentro = `<div class="marco">${chapa}<img src="${R}${l.img}" alt="${EN ? 'Cover of' : 'Portada de'} ${l.titulo}" loading="lazy"></div>
    <small>${l.tipo}</small><b>${l.titulo}</b><p>${l.sub}</p>
    <div class="pie"><span class="precio">${l.precio}</span>${venta ? `<span class="boton mini">${boton}</span>` : ''}</div>`;
  return venta ? `<a class="tarjeta" ${enlaceLibro(l)}>${dentro}</a>` : `<div class="tarjeta">${dentro}</div>`;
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
  return `<a class="tarjeta" href="${p.asin ? amazon(p.asin) : busca(p.q)}" ${fuera}>${marco}
    <small>${p.grupo}</small><b>${p.titulo}</b><p>${p.frase}</p>
    <div class="pie"><span></span><span class="boton mini claro">${EN ? 'See price on Amazon.es' : 'Ver precio en Amazon'}</span></div></a>`;
}

function tarjetaMerch(m) {
  return `<a class="tarjeta" href="${m.url}" target="_blank" rel="noopener">
    <div class="marco${m.cat === 'Láminas técnicas' ? '' : ' lleno'}"><img src="${R}${m.img}" alt="${m.alt || m.tipo + ' ' + m.titulo}" loading="lazy"></div>
    <small>${m.tipo}</small><b>${m.titulo}</b>
    <div class="pie"><span class="precio">${m.precio}</span><span class="boton mini claro">${EN ? 'See on Redbubble' : 'Ver en Redbubble'}</span></div></a>`;
}

// Catálogo: botones de categoría arriba y un bloque por categoría. La categoría elegida va en la dirección (#camisetas) para poder enlazarla.
const clave = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');
function catalogo(items, campo, cats, tarjeta) {
  const pinta = () => {
    const h = location.hash.slice(1);
    const sel = cats.find(c => clave(c) === h) || '';
    $('cats').innerHTML = `<button data-c="" class="${sel ? '' : 'activo'}">${EN ? 'All' : 'Todo'}</button>` + cats.map(c => `<button data-c="${clave(c)}" class="${c === sel ? 'activo' : ''}">${c} <i>${items.filter(x => x[campo] === c).length}</i></button>`).join('');
    $('catalogo').innerHTML = cats.filter(c => !sel || c === sel).map(c => `<h3 class="grupo">${c}</h3><div class="fila">${items.filter(x => x[campo] === c).map(tarjeta).join('')}</div>`).join('');
  };
  $('cats').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { history.replaceState(null, '', '#' + b.dataset.c); pinta(); } });
  addEventListener('hashchange', pinta);
  pinta();
}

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
    document.body.insertAdjacentHTML('beforeend', `<div id="instala"><button type="button" id="instala-ok">📲 ${EN ? 'Install the app' : 'Instalar la app'}</button><button type="button" id="instala-no" aria-label="${EN ? 'Close' : 'Cerrar'}">×</button></div>`);
    document.getElementById('instala-ok').onclick = async () => {
      if (evento) { evento.prompt(); await evento.userChoice; evento = null; document.getElementById('instala').remove(); }
      else alert(EN ? 'To install the app: tap the Share button in Safari and choose "Add to Home Screen".' : 'Para instalar la app: pulsa el botón Compartir de Safari y elige «Añadir a pantalla de inicio».');
    };
    document.getElementById('instala-no').onclick = () => { localStorage.setItem('ae-sin-app', '1'); document.getElementById('instala').remove(); };
  };
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); evento = e; pon(); });
  window.addEventListener('appinstalled', () => { const b = document.getElementById('instala'); if (b) b.remove(); });
  if (ios) window.addEventListener('load', pon);
})();

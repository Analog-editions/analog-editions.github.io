// Piezas que comparten todas las páginas: cabecera, pie, tarjetas, catálogo por categorías y directorio.
const $ = id => document.getElementById(id);
const E = DATOS.enlaces;
const fuera = 'target="_blank" rel="noopener sponsored"';
const AVISO_AFILIADO = 'Enlaces de afiliado: en calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables.';

function cabecera(actual) {
  const menu = [['libros.html', 'Libros'], ['directorio.html#revelar', 'Dónde revelar'], ['directorio.html#comprar', 'Tiendas y talleres'], ['equipo.html', 'Equipo'], ['ropa.html', 'Ropa'], ['guias.html', 'Guías']];
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="ancho barra">
    <a class="marca" href="index.html"><img src="img/marca/avatar.png" alt=""><span class="logo">ANALOG<br>EDITIONS</span></a>
    <nav>${menu.map(([h, t]) => `<a href="${h}"${h.startsWith(actual) ? ' class="aqui"' : ''}>${t}</a>`).join('')}</nav>
    <div class="acciones">
      <button type="button" class="boton mini claro" id="compartir" aria-label="Compartir esta página"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg><span>Compartir</span></button>
      <a class="boton mini" href="libros.html">Tienda</a>
    </div>
  </div>
  <div class="ancho movil">${menu.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div></header>`);
  $('compartir').onclick = comparte;
}

// Abre el menú de compartir del móvil; donde no existe, copia el enlace.
async function comparte() {
  const c = document.querySelector('link[rel="canonical"]');
  const url = (c ? c.href : location.origin + location.pathname) + location.hash;
  if (navigator.share) {
    try { await navigator.share({ title: document.title, url }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); } catch (e) { prompt('Copia este enlace:', url); return; }
  document.body.insertAdjacentHTML('beforeend', '<div class="copiado" role="status">¡Enlace copiado!</div>');
  const aviso = document.body.lastElementChild;
  setTimeout(() => aviso.remove(), 2000);
}

function pie() {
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

function tarjetaLibro(l) {
  const venta = l.estado === 'venta';
  const chapa = venta ? (l.chapa ? `<span class="chapa roja">${l.chapa}</span>` : '') : '<span class="chapa">Muy pronto</span>';
  const dentro = `<div class="marco">${chapa}<img src="${l.img}" alt="Portada de ${l.titulo}" loading="lazy"></div>
    <small>${l.tipo}</small><b>${l.titulo}</b><p>${l.sub}</p>
    <div class="pie"><span class="precio">${l.precio}</span>${venta ? `<span class="boton mini">${l.precio ? 'Ver en Amazon' : 'Ver precio en Amazon'}</span>` : ''}</div>`;
  return venta ? `<a class="tarjeta" href="${amazon(l.asin)}" ${fuera}>${dentro}</a>` : `<div class="tarjeta">${dentro}</div>`;
}

// Foto de un producto: la de datos.js o, si no, la que haya en img/equipo con su ASIN (lista en fotos.js, la genera fotos_equipo.py).
const idEquipo = p => p.asin || clave(p.titulo);
const fotoEquipo = p => p.img || (typeof FOTOS !== 'undefined' && FOTOS.includes(idEquipo(p)) ? `img/equipo/${idEquipo(p)}.jpg` : '');

function tarjetaEquipo(p) {
  const foto = fotoEquipo(p);
  const marco = foto
    ? `<div class="marco blanco"><img src="${foto}" alt="${p.titulo}" loading="lazy"></div>`
    : `<div class="marco caja ${p.tono}"><em>${p.marca}</em><strong>${p.corto}</strong><span>${p.dato}</span></div>`;
  return `<a class="tarjeta" href="${p.asin ? amazon(p.asin) : busca(p.q)}" ${fuera}>${marco}
    <small>${p.grupo}</small><b>${p.titulo}</b><p>${p.frase}</p>
    <div class="pie"><span></span><span class="boton mini claro">Ver precio en Amazon</span></div></a>`;
}

function tarjetaMerch(m) {
  return `<a class="tarjeta" href="${m.url}" target="_blank" rel="noopener">
    <div class="marco${m.cat === 'Láminas técnicas' ? '' : ' lleno'}"><img src="${m.img}" alt="${m.alt || m.tipo + ' ' + m.titulo}" loading="lazy"></div>
    <small>${m.tipo}</small><b>${m.titulo}</b>
    <div class="pie"><span class="precio">${m.precio}</span><span class="boton mini claro">Ver en Redbubble</span></div></a>`;
}

// Catálogo: botones de categoría arriba y un bloque por categoría. La categoría elegida va en la dirección (#camisetas) para poder enlazarla.
const clave = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');
function catalogo(items, campo, cats, tarjeta) {
  const pinta = () => {
    const h = location.hash.slice(1);
    const sel = cats.find(c => clave(c) === h) || '';
    $('cats').innerHTML = `<button data-c="" class="${sel ? '' : 'activo'}">Todo</button>` + cats.map(c => `<button data-c="${clave(c)}" class="${c === sel ? 'activo' : ''}">${c} <i>${items.filter(x => x[campo] === c).length}</i></button>`).join('');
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
  pon('data-merch', ';', k => DATOS.merch.find(m => m.titulo + '|' + m.tipo === k), tarjetaMerch);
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
    document.body.insertAdjacentHTML('beforeend', '<div id="instala"><button type="button" id="instala-ok">📲 Instalar la app</button><button type="button" id="instala-no" aria-label="Cerrar">×</button></div>');
    document.getElementById('instala-ok').onclick = async () => {
      if (evento) { evento.prompt(); await evento.userChoice; evento = null; document.getElementById('instala').remove(); }
      else alert('Para instalar la app: pulsa el botón Compartir de Safari y elige «Añadir a pantalla de inicio».');
    };
    document.getElementById('instala-no').onclick = () => { localStorage.setItem('ae-sin-app', '1'); document.getElementById('instala').remove(); };
  };
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); evento = e; pon(); });
  window.addEventListener('appinstalled', () => { const b = document.getElementById('instala'); if (b) b.remove(); });
  if (ios) window.addEventListener('load', pon);
})();

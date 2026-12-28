// Service worker del sitio.
// scripts/distribuir.mjs sustituye el marcador por el inventario de la compilación.
// La URL publicada debe ser /sw.js (nombre estable, sin hash).
const INVENTARIO = /*__INVENTARIO__*/null;
// Espacio de nombres técnico, igual que las claves de progreso: cambiarlo
// dejaría huérfanas las materias que ya se han guardado sin conexión.
const PREFIJO = 'caminodeclase-';
const CACHE_NUCLEO = PREFIJO + INVENTARIO.version;
const CACHE_MATERIAS = PREFIJO + 'materias';
const ESPERA_RED = 4000;
const HASH_RECURSO = /\.[0-9a-f]{12}\.(?:css|js)$/i;

const urlDe = ruta => new URL(ruta, self.registration.scope).href;

// Clave canónica: sin hash, sin query de versión y con index.html en directorios.
function claveCache(href) {
  const url = new URL(href);
  url.search = '';
  url.hash = '';
  if (url.pathname.endsWith('/')) url.pathname += 'index.html';
  return url.href;
}

// Versión «?v=» de una vista del recorrido, o null si la dirección no es de una vista.
// La clave canónica guarda la del inventario. Otra distinta se pide justo después de
// publicar, con el trabajador anterior aún activo, y se guarda aparte.
function versionDeVista(href) {
  const url = new URL(href);
  const vista = Object.keys(INVENTARIO.versiones ?? {}).find(ruta => urlDe(ruta) === url.origin + url.pathname);
  const pedida = url.searchParams.get('v');
  return vista && pedida ? {pedida, vigente: INVENTARIO.versiones[vista] === pedida} : null;
}

async function buscarEnCaches(clave) {
  for (const nombre of [CACHE_NUCLEO, CACHE_MATERIAS]) {
    if (!(await caches.has(nombre))) continue;
    const cache = await caches.open(nombre);
    const respuesta = await cache.match(clave);
    if (respuesta) return respuesta;
  }
  return null;
}

async function guardarSiValida(cache, clave, respuesta) {
  if (!respuesta || !respuesta.ok || respuesta.type === 'opaque' || respuesta.type === 'error') return;
  const url = new URL(clave);
  if (url.pathname === '/salud') return;
  try {
    await cache.put(clave, respuesta);
  } catch {
    // Sin espacio o sin permiso de caché: la respuesta de red sigue siendo válida.
  }
}

async function fetchConLimite(request, milisegundos) {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), milisegundos);
  try {
    return await fetch(request, {signal: controlador.signal});
  } finally {
    clearTimeout(temporizador);
  }
}

function respuestaSinConexion() {
  const nombre = String(INVENTARIO.nombre || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const ayuda = new URL('ayuda/index.html#sin-acceso', self.registration.scope).href;
  const html = '<!doctype html><html lang="es"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Sin conexión' + (nombre && ' · ' + nombre) + '</title>' +
    '<body style="font:16px/1.5 system-ui;margin:0;padding:32px;background:#101f29;color:#fff8e6">' +
    '<h1>Sin conexión</h1>' +
    '<p>Esta página no está guardada en tu navegador.</p>' +
    '<p><a style="color:#ffcb54" href="' + ayuda + '">Cómo seguir estudiando sin conexión</a></p>' +
    '</body></html>';
  return new Response(html, {
    status: 503,
    headers: {'Content-Type': 'text/html; charset=utf-8'}
  });
}

async function navegacion(event) {
  const request = event.request;
  const clave = claveCache(request.url);
  try {
    const respuesta = await fetchConLimite(request, ESPERA_RED);
    if (respuesta.ok && respuesta.type !== 'opaque') {
      // Se guarda en segundo plano: la página no espera a que termine la copia.
      const copia = respuesta.clone();
      event.waitUntil(caches.open(CACHE_NUCLEO).then(cache => guardarSiValida(cache, clave, copia)));
      return respuesta;
    }
    if (respuesta.status >= 500) {
      const guardada = await buscarEnCaches(clave);
      if (guardada) return guardada;
    }
    return respuesta;
  } catch {
    const guardada = await buscarEnCaches(clave);
    if (guardada) return guardada;
    return respuestaSinConexion();
  }
}

// Los recursos sin hash pueden cambiar de contenido con el mismo nombre (imágenes,
// JSON): se refrescan en segundo plano en cada caché que ya los contiene.
async function refrescar(request, clave) {
  try {
    const respuesta = await fetchConLimite(request, ESPERA_RED);
    if (!respuesta.ok || respuesta.type === 'opaque') return;
    for (const nombre of [CACHE_NUCLEO, CACHE_MATERIAS]) {
      if (!(await caches.has(nombre))) continue;
      const cache = await caches.open(nombre);
      if (await cache.match(clave)) await guardarSiValida(cache, clave, respuesta.clone());
    }
  } catch {
    // Sin red o red colgada: se mantiene lo guardado.
  }
}

async function recursoEstatico(event) {
  const request = event.request;
  const canonica = claveCache(request.url);
  const version = versionDeVista(request.url);
  const otraVersion = version !== null && !version.vigente;
  const clave = otraVersion ? canonica + '?v=' + encodeURIComponent(version.pedida) : canonica;
  const guardada = await buscarEnCaches(clave);
  if (guardada) {
    // Una vista con versión no cambia: refrescarla traería la imagen de otra.
    if (!version && !HASH_RECURSO.test(new URL(request.url).pathname)) event.waitUntil(refrescar(request, clave));
    return guardada;
  }
  // Sin red, una vista de otra versión es mejor que ninguna.
  const alternativa = otraVersion ? await buscarEnCaches(canonica) : null;
  try {
    const respuesta = alternativa ? await fetchConLimite(request, ESPERA_RED) : await fetch(request);
    if (respuesta.ok && respuesta.type !== 'opaque') {
      const cache = await caches.open(CACHE_NUCLEO);
      await guardarSiValida(cache, clave, respuesta.clone());
      return respuesta;
    }
    return alternativa ?? respuesta;
  } catch {
    return alternativa ?? Response.error();
  }
}

// Sin skipWaiting: una versión nueva espera a que no queden pestañas abiertas
// con la anterior, para no borrar recursos que esas páginas aún pueden pedir.
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NUCLEO);
    await Promise.all(INVENTARIO.nucleo.map(async ruta => {
      const url = urlDe(ruta);
      const respuesta = await fetch(url, {cache: 'reload'});
      if (!respuesta.ok || respuesta.type === 'opaque') throw Error('No se ha podido precargar ' + ruta);
      await cache.put(claveCache(url), respuesta);
    }));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const nombres = await caches.keys();
    const obsoletas = nombres.filter(nombre =>
      nombre.startsWith(PREFIJO) && nombre !== CACHE_NUCLEO && nombre !== CACHE_MATERIAS);
    await Promise.all(obsoletas.map(nombre => caches.delete(nombre)));
    // La caché de materias guardadas se conserva: incluye su propia página y
    // los recursos compartidos de la versión en que se guardó.
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/salud') return;
  const aceptaHtml = (request.headers.get('accept') || '').includes('text/html');
  const esNavegacion = request.mode === 'navigate' || aceptaHtml ||
    url.pathname.endsWith('/') || /\.html$/i.test(url.pathname);
  if (esNavegacion) {
    event.respondWith(navegacion(event));
    return;
  }
  // Resto de recursos (con hash, imágenes, fuentes, JSON…): caché primero y luego red;
  // los que no llevan hash se refrescan en segundo plano.
  event.respondWith(recursoEstatico(event));
});

function normalizarHref(href) {
  let ruta = String(href || '').trim();
  if (!ruta) return '';
  if (/^https?:\/\//i.test(ruta)) ruta = new URL(ruta).pathname;
  ruta = ruta.replace(/^\/+/, '').split(/[?#]/)[0];
  if (ruta.endsWith('/')) ruta += 'index.html';
  return ruta;
}

const compartidosMateria = INVENTARIO.nucleo.filter(ruta =>
  /^(?:comun\/|favicon\.svg$|logo\.webp$)/.test(ruta));

async function estadoMateria(href, responder) {
  const clave = normalizarHref(href);
  const lista = INVENTARIO.materias[clave];
  if (!lista) {
    responder({tipo: 'estado-materia', href: clave, guardada: false, hechos: 0, total: 0});
    return;
  }
  const cache = await caches.open(CACHE_MATERIAS);
  let hechos = 0;
  for (const ruta of lista) {
    const guardada = await cache.match(claveCache(urlDe(ruta)));
    if (guardada) hechos++;
  }
  responder({
    tipo: 'estado-materia', href: clave, guardada: lista.length > 0 && hechos === lista.length,
    hechos, total: lista.length
  });
}

async function guardarMateria(href, responder) {
  const clave = normalizarHref(href);
  const lista = INVENTARIO.materias[clave];
  if (!lista) {
    responder({tipo: 'resultado-materia', href: clave, ok: false, error: 'materia-desconocida'});
    return;
  }
  const cache = await caches.open(CACHE_MATERIAS);
  const total = lista.length;
  let hechos = 0;
  responder({tipo: 'progreso-materia', href: clave, hechos, total});
  try {
    for (const ruta of lista) {
      const url = urlDe(ruta);
      const respuesta = await fetch(url, {cache: 'reload'});
      if (!respuesta.ok || respuesta.type === 'opaque' || respuesta.type === 'error')
        throw Error('No se ha podido descargar ' + ruta);
      await cache.put(claveCache(url), respuesta);
      hechos++;
      responder({tipo: 'progreso-materia', href: clave, hechos, total});
    }
    // Copia los recursos compartidos de esta versión a la caché de la materia
    // para que siga funcionando aunque después cambie la versión del sitio.
    const nucleo = await caches.open(CACHE_NUCLEO);
    for (const ruta of compartidosMateria) {
      const url = urlDe(ruta);
      const key = claveCache(url);
      if (await cache.match(key)) continue;
      let respuesta = await nucleo.match(key);
      if (!respuesta) {
        respuesta = await fetch(url, {cache: 'reload'}).catch(() => null);
        if (!respuesta || !respuesta.ok || respuesta.type === 'opaque') continue;
      }
      await cache.put(key, respuesta);
    }
    responder({tipo: 'resultado-materia', href: clave, ok: true, hechos, total});
  } catch (error) {
    responder({
      tipo: 'resultado-materia', href: clave, ok: false, hechos, total,
      error: String(error?.message ?? error)
    });
  }
}

self.addEventListener('message', event => {
  const datos = event.data;
  if (!datos || typeof datos !== 'object' || !datos.tipo) return;
  const puerto = event.ports && event.ports[0];
  const responder = mensaje => {
    if (puerto) puerto.postMessage(mensaje);
    else if (event.source && event.source.postMessage) event.source.postMessage(mensaje);
  };
  if (datos.tipo === 'guardar-materia') {
    event.waitUntil(guardarMateria(datos.href, responder));
  } else if (datos.tipo === 'estado-materia') {
    event.waitUntil(estadoMateria(datos.href, responder));
  }
});

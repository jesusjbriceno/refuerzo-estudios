# Arquitectura y extensibilidad

Camino de Clase reúne varias materias, una página de ayuda y una de privacidad, y comparte recursos por rutas relativas. El navegador ejecuta los cálculos y guarda el progreso. La distribución estática funciona sin un servicio de datos.

## Núcleo y centro

El proyecto es un centro virtual de refuerzo de estudios. Hoy incluye el primer trimestre de Lengua, Matemáticas y Ciencias Sociales de 5.º de Primaria y de varias materias de 2.º y 4.º de ESO, y está pensado para crecer con más cursos y materias. Cualquier docente o centro puede hacer un fork y publicar su propio centro virtual.

El **núcleo** es común a todos los centros:

- El recorrido y el motor: [recorrido.js](../recorrido/recorrido.js), [motor.js](../recorrido/motor.js) y [cuaderno.js](../comun/cuaderno.js). El recorrido lee el plano compilado e incrustado en `index.html`; la geometría del aula vive en los datos del centro y `comun/aula.js` se ha retirado.
- Las plantillas, los layouts y el pie: [plantilla.mjs](../scripts/plantilla.mjs), [src/layouts/](../src/layouts/) y [src/pages/](../src/pages/). La constante `ORIGEN` guarda el nombre y el repositorio del proyecto original. La fuente Kalam vive en el núcleo, en `comun/fuentes/`.
- El progreso y la compatibilidad: [progreso.js](../comun/progreso.js), [cuaderno.js](../comun/cuaderno.js) y [compatibilidad.js](../comun/compatibilidad.js), con adaptadores genéricos que leen la entrada `compatibilidad` del catálogo.
- La derivación del registro académico: [materias.js](../comun/materias.js). No contiene datos de ningún centro: construye entregas, hashes, hrefs, periodos y el orden de la estantería a partir del catálogo y de los puestos.
- Los apuntes de teoría: [apuntes.js](../comun/apuntes.js) y [apuntes.css](../comun/apuntes.css), componente común con la hoja de cuaderno, el post-it y el diálogo «Ver apuntes» que usan las materias con solo aportar sus datos.
- El empaquetado y las comprobaciones: [distribuir.mjs](../scripts/distribuir.mjs), [Dockerfile](../Dockerfile) y las pruebas.

Cada **centro** personaliza:

- [centros/camino-de-clase/centro.json](../centros/camino-de-clase/centro.json): nombre, dirección web, año, autoría, repositorio, descripción e imágenes de portada y materia; `ayuda` y `privacidad` son opcionales. `pieSitio` genera el pie, las metaetiquetas y la ayuda y la privacidad leen los textos de ese archivo.
- El catálogo académico en [centros/camino-de-clase/catalogo.json](../centros/camino-de-clase/catalogo.json) y los puestos espaciales en [centros/camino-de-clase/interacciones.json](../centros/camino-de-clase/interacciones.json). [comun/materias.js](../comun/materias.js) solo deriva el registro a partir de ambos.
- Los contenidos de `4-eso/…`, las imágenes y las vistas.
- [src/pages/ayuda/index.astro](../src/pages/ayuda/index.astro), [src/layouts/Documento.astro](../src/layouts/Documento.astro), [comun/documento.css](../comun/documento.css) y los datos de privacidad en `.env.prod`.

Si `centro.repositorio` no coincide con `ORIGEN.repositorio`, el pie añade el enlace «Basado en Camino de Clase» al repositorio original. Es coherente con [NOTICE](../NOTICE) y la licencia CC BY 4.0. El sitio original no lo muestra. El pie enlaza la autoría, la ayuda, la privacidad, el repositorio y las dos licencias.

Todas las páginas se compilan con Astro: la portada en `src/pages/index.astro`, la ayuda en `src/pages/ayuda/index.astro`, la privacidad en `src/pages/privacidad/index.astro` y los errores en `src/pages/[codigo].astro` con el layout `Error.astro`.

[comun/materias.js](../comun/materias.js) ya no contiene datos de ningún centro: `prepararMaterias(catalogo,puestos)` deriva las entregas, los hashes, los hrefs, los periodos, el `cursoNombre` (desde `catalogo.cursos`) y el orden de la estantería (`orden` de los puestos). En el navegador lee los bloques JSON incrustados `#catalogo` y `#puestos`; en Node lee `centros/<id>/catalogo.json` e `interacciones.json` del centro seleccionado.

## Datos de un centro

Cada centro describe sus datos en `centros/<id>/` con cuatro archivos JSON, y un quinto opcional para la [galería de arte](#galería-de-arte):

- [centro.json](../centros/camino-de-clase/centro.json): identidad del centro (nombre, dirección web, año, autoría y repositorio), `descripcion` e `imagenes` (`portada` y `materia`) obligatorios, y `ayuda` y `privacidad` opcionales.
- [navegacion.json](../centros/camino-de-clase/navegacion.json): plano del recorrido, salas, nodos, vistas, bloqueos y etiquetas de sus salidas.
- [interacciones.json](../centros/camino-de-clase/interacciones.json): dónde se sitúa cada materia en el espacio, los puestos próximos y los pines de navegación.
- [catalogo.json](../centros/camino-de-clase/catalogo.json): cursos, periodos y materias (datos académicos, entregas, compatibilidad del progreso y texto opcional `ayuda` de cada materia, con `ayudaTitulo` y `ayudaOrden` opcionales para la página de ayuda). Los planes didácticos viven junto al contenido, en `4-eso/<materia>/plan.json`, y el catálogo los referencia.

El núcleo (`recorrido/*`, `comun/*` y `scripts/*`) no contiene datos de un centro concreto: los esquemas y el adaptador están en [scripts/esquemas.mjs](../scripts/esquemas.mjs), y `src/content.config.ts` los carga como colección de Astro. [src/pages/index.astro](../src/pages/index.astro) usa `cargarCentro(dirCentro)` y `planoCentro` para incrustar en la portada, dentro de `<script type="application/json" id="plano">`, el motor de `aMotor(navegacion)`, las salas y sus fondos, las salidas con sus etiquetas y retrocesos, las zonas, los pines de navegación y las próximas. El plano escapa `<` y funciona desde `file://` sin `fetch`. `npm run build` rechaza con un mensaje en español que nombra la ruta cualquier dato inválido o incoherente del centro seleccionado. El registro de materias se construye en `comun/materias.js` a partir de `catalogo.json` y de los `puestos` de `interacciones.json`. La portada incrusta el catálogo y los puestos con `bloquesCatalogo(datosCentro)` y el plano con `bloquePlano(plano)`, y el layout `Materia.astro` los incrusta en cada página de entrega; así funcionan también desde `file://` sin `fetch`.

### Galería de arte

`centros/<id>/arte.json` es opcional. Si existe, la compilación genera `/arte/` con [src/pages/[arte]/index.astro](../src/pages/[arte]/index.astro) y el pie de todas las páginas enlaza «Arte de <nombre del centro>». Sin el archivo no hay página ni enlace.

- `introduccion`: lista de párrafos.
- `grupos`: cada sala de la galería, con `id`, `creditos`, `obras` y, si quieres, `componente`. Un grupo indica `materia` (`<curso>/<id>`) y toma de ahí su título y su enlace, o indica `titulo` si no pertenece a ninguna materia.
- `obras`: `archivo`, `titulo` y `alt`. La ruta es relativa a la carpeta de la primera entrega de la materia; en los grupos con `titulo`, a la raíz del repositorio.

[scripts/arte.mjs](../scripts/arte.mjs) valida los datos. La galería solo enseña imágenes que ya se publican: si falta alguna en los `recursos` de su materia o en el plano, la compilación se detiene y la nombra. La página se precarga con el núcleo, pero sus ilustraciones solo se descargan al pulsar **Guardar la galería para verla sin conexión**.

## Compilación con Astro (en transición)

La migración sigue el patrón estrangulador: `node scripts/distribuir.mjs --salida .compilado` copia y versiona los recursos (incluida la fuente Kalam de `comun/fuentes/`) y genera `sw.js`; Astro lee `.compilado` como `publicDir` y compila `src/` en `dist/`, incluida la portada, la ayuda, la privacidad, los errores y las materias; por último, `node scripts/relativizar.mjs dist` reescribe las URL `/_astro/` a rutas relativas para que la distribución funcione abierta desde `file://`. `npm run build` encadena los tres pasos y [astro.config.mjs](../astro.config.mjs) toma la URL del sitio de `centros/<id>/centro.json` a través de [scripts/centro.mjs](../scripts/centro.mjs). La variable `CENTRO` elige el identificador del centro al compilar (`camino-de-clase` por defecto) y debe existir `centros/<id>/centro.json`. `scripts/privacidad.mjs` reúne los datos de la política desde `.env.prod` o el entorno y la compilación falla si faltan.

Astro compila [la ayuda](../src/pages/ayuda/index.astro) con [el layout Documento](../src/layouts/Documento.astro), [la portada](../src/pages/index.astro), [la privacidad](../src/pages/privacidad/index.astro), los errores con [la ruta dinámica](../src/pages/[codigo].astro) y [el layout Error](../src/layouts/Error.astro), y cada entrega del registro con [el layout Materia](../src/layouts/Materia.astro) mediante la ruta dinámica [src/pages/[...materia]/index.astro](../src/pages/[...materia]/index.astro), que toma las rutas de `comun/materias.js`. Cada carpeta de materia guarda dos archivos HTML planos, sin sintaxis de Astro ni cromo del centro:

- `cuerpo.html`: el cuerpo HTML tal cual. Las materias históricas conservan su `<div class="escena-materia">` con la experiencia y sus scripts; las materias con la API declaran plantillas opcionales `<template data-actividad="<id>">` y/o `<template data-escenario>` y sus `<script src>`. No incluye `<head>`, metadatos, cabecera, enlace de volver, panel de progreso, créditos, pie ni scripts comunes. Ninguna materia guarda un `index.html` de origen: la URL publicada `.../index.html` la genera Astro.
- `cabecera.html`: las etiquetas propias del `<head>` de la materia (hojas de estilo, `<style>` y scripts de cabecera si hicieran falta).
- `materia.json`: las actividades con sus ids estables, títulos, tipos y `apaisado` opcional, y el `acento` de la materia. Lo valida `esquemaMateria` en [scripts/esquemas.mjs](../scripts/esquemas.mjs) al compilar y el layout lo incrusta como `<script type="application/json" id="materia">`. La compilación rechaza plantillas `data-actividad` cuyo id no exista en `materia.json` y más de una plantilla `data-escenario`. No va en `entregas[].recursos`.

El layout completa los metadatos (`title`, `canonical`, `description`, `og:*`, favicon), los scripts y hojas comunes con hash y `data-entrega` (incluidos [comun/materia.js](../comun/materia.js), [comun/apuntes.js](../comun/apuntes.js) y [comun/apuntes.css](../comun/apuntes.css)), los bloques `#catalogo` y `#puestos`, el envoltorio común con `cuerpoMateria`, el pie con `pieSitio` y los datos incrustados de la materia antes de sus scripts. El envoltorio es una cabecera en una línea (migas curso / materia / trimestre, `<h1>` y «Volver a la estantería»), un marco fino con el escenario (en las materias actuales, la experiencia dentro de `.escena-materia`; en las de la API, `.escenario` se rellena con la plantilla `data-escenario`), la pestaña lateral «Cuaderno N/M», la hoja `<dialog>` con el progreso y los grupos «En este dispositivo» y «Sin conexión», la región de anuncios `#anuncios-materia`, un cierre con la identificación y el mismo volver, y el pie. Si alguna actividad declara `apaisado: true`, enlaza `comun/movil.css` y añade el `AvisoGiro` solo para esa actividad activa; el resto de materias no lo incluye. Reutiliza `baseMateria`, `volverMateria`, `cierreMateria`, `cuerpoMateria`, `versionarReferencias` y `bloquesCatalogo`, y no emite recursos `/_astro/` para las materias. `scripts/distribuir.mjs` ya no copia ni rellena los `index.html` de las materias: solo copia y versiona sus recursos.

Para previsualizar el sitio con `astro dev` hay que generar antes `.compilado` (con datos de privacidad ficticios o de tu archivo de entorno), porque el servidor sirve los recursos con hash desde `publicDir`. `npm run dev` borra `.compilado`, ejecuta `distribuir.mjs` y arranca Astro; el comando equivalente es:

```sh
npm run dev
# o, paso a paso:
node -e "require('fs').rmSync('.compilado',{recursive:true,force:true})"
PRIVACIDAD_RESPONSABLE=Demo PRIVACIDAD_NIF=X PRIVACIDAD_DOMICILIO=X PRIVACIDAD_EMAIL=a@example.org \
  node scripts/distribuir.mjs --salida .compilado
npx astro dev
```

Abre `http://localhost:4321/` (portada), `/ayuda/`, `/privacidad/` y `/4-eso/fisica/primer-trimestre/` (o la URL de otra entrega). Astro compila todas las páginas también en desarrollo.

Las páginas de error se generan con enlaces absolutos porque Nginx las sirve en cualquier ruta; `relativizar` no las toca. El complemento `astro-relative-links` se descartó (el RFC de Astro sigue cerrado): la reescritura propia es pequeña y comprobable.

## Uso sin conexión

`scripts/distribuir.mjs` genera `sw.js` en la raíz de la salida combinando la plantilla `scripts/sw.template.js` con un inventario incrustado: `version`, `nucleo` (el recorrido, las hojas y los recursos del pasillo, además de la portada, la ayuda, la galería y la privacidad) y `materias` (las imágenes de la galería, y la página de cada entrega y sus recursos declarados, con los nombres con hash de CSS y JS). La versión resume la plantilla, las listas y una huella del contenido de cada archivo, así que cambia aunque se modifique un recurso sin hash. `sw.js` conserva siempre la URL estable `/sw.js` y Nginx la sirve con `Cache-Control: no-cache`.

El service worker (`scope` en la raíz del sitio) precarga `nucleo` en `caminodeclase-<version>` al instalarse, incluidos los recursos compartidos `comun/apuntes.*` y el resto de hojas y scripts del núcleo. Las navegaciones y el HTML usan red primero con un límite de 4 segundos: si la red falla o se queda colgada, abre la copia guardada; sin copia devuelve un aviso mínimo que enlaza a la ayuda. Las hojas y scripts con hash, imágenes, fuentes y JSON usan caché primero y luego red, guardando solo respuestas correctas del mismo origen. No intercepta peticiones de otro origen, métodos distintos de GET ni `/salud`.

Lo visitado se guarda en la caché de la versión actual y se renueva al visitar. Lo que el usuario guarda con **Llevarme la materia para estudiar sin conexión** (en la hoja del cuaderno) vive en `caminodeclase-materias`: esa caché no se borra al activar una versión nueva y conserva también los recursos compartidos de la versión en que se guardó, de modo que la materia sigue disponible sin conexión aunque cambie el sitio; al guardarla de nuevo se actualiza. El mensaje `guardar-materia` descarga la lista completa e informa del progreso, y `estado-materia` responde si todos sus archivos están guardados. La versión nueva no llama a `skipWaiting`: espera a que no queden pestañas abiertas con la anterior para no borrar recursos que esas páginas aún pueden pedir.

El registro (`comun/sinconexion.js`) solo se activa con `serviceWorker` disponible y protocolo HTTP o HTTPS; abierto desde `file://`, el ZIP funciona igual que antes y no muestra el botón. La prueba `tests/camino-de-clase/sinconexion.cjs --dist` cubre la precarga, el guardado, la red colgada, el modo sin conexión y `file://`.

### Procedimiento de emergencia (kill switch)

Si una versión del service worker diera problemas, publica en la raíz un `sw.js` de retirada y compruébalo con una recarga. No edites `scripts/sw.template.js`: `distribuir.mjs` regenera `sw.js` en cada compilación y exige el marcador del inventario. Sustituye el archivo ya compilado, por ejemplo `dist/sw.js` antes de empaquetar, o monta el archivo de retirada sobre `/usr/share/nginx/html/sw.js` en el contenedor. Puede ser un archivo estático como este:

```js
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(claves => Promise.all(claves.filter(k => k.startsWith('caminodeclase-')).map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
  );
});
```

Con `skipWaiting` la retirada se activa en la siguiente navegación sin esperar a que se cierren las pestañas; al terminar borra las cachés del sitio y se desregistra. Si además quieres impedir que vuelva a instalarse, quita `comun/sinconexion.js` de las páginas (en la distribución se publica como `comun/sinconexion.<hash>.js`) en la siguiente compilación. Comprueba después que `/sw.js` devuelve el archivo de retirada y que una recarga normal deja de estar controlada por el service worker.

## Del pasillo a una respuesta

1. [El recorrido](../recorrido/recorrido.js) conecta veinte posiciones con cuatro vistas por posición. La entrada mira al este desde la puerta del patio. El enlace `#pasillo` mantiene el acceso al cruce mirando al norte. El norte apunta a 4.º. El oeste de 1.º lleva al patio. Al este del cruce, el pin «Asomarse» entra solo a mirar en el pasillo de Bachillerato, con «Próximamente» y vuelta al vestíbulo con el mismo rumbo. Al sur se entra en Primaria, con una parada por curso (`primaria` y `prim2` a `prim5`). En el aula de 4.º, el frente da acceso a Lengua, Física y Matemáticas B, la derecha a Biología y la izquierda a Filosofía. Todas las materias comparten el acceso desde la entrada del aula: el pin de cada materia lleva en un clic a su primer plano (la estantería para Lengua, Física y Matemáticas B, el nodo `ciencias` para Biología y el nodo `filosofia` para Filosofía) y desde ese primer plano el botón «Repaso de <materia>» abre la materia en un segundo clic. El acceso se deriva de los puestos y las salidas, sin nombres de materias en el núcleo. Los fragmentos `#lengua`, `#fisica` y `#mates` vuelven a la estantería, `#bio` a `ciencias` y `#filosofia` a `filosofia`.
   El instituto puede tener varias salas: cada `salas[]` agrupa sus nodos interiores con sus fondos y su nodo de entrada, y cada aula muestra solo sus materias. La pared frontal de una sala es el rumbo opuesto al de la salida de su entrada que la comunica con el pasillo: entrar aterriza mirando al frente (los alias de aula, como `#aula` y `#aula2`, aterrizan en esa vista; el enlace antiguo `#matematicas-1eso` lo hace en la estantería), girar más allá de las paredes laterales devuelve a la entrada y los pines de estantería se reservan en esa vista frontal. Las materias de pared, sus atajos y las reservas se limitan a la sala del puesto: el núcleo no guarda nombres, rumbos ni rótulos de un aula concreto. La puerta de 1.º ESO (nodo `uno`, rumbo 90) está cerrada; la puerta de 2.º ESO (nodo `dos`, rumbo 90) entra en la sala `aula2`, con la estantería de Matemáticas enfrente y las paredes este y oeste sin materias todavía. La puerta de 5.º de Primaria (nodo `prim5`, rumbo 90) entra en la sala `aula5p`, con la misma disposición.
2. [El motor](../recorrido/motor.js) valida el escenario y normaliza las rutas en `preparar`. `resolver` aplica una acción a la posición y el rumbo. Si está bloqueada, el controlador conserva la pose. En un movimiento permitido, `seleccionar` da las vistas y el controlador decodifica la imagen antes de mostrar el destino.
3. [El laboratorio](../4-eso/fisica/primer-trimestre/cuerpo.html) crea la navegación a partir de `rooms`. `select` monta la lección, los controles y el reto. `update` recalcula las cifras para los valores seleccionados y obtiene la función de dibujo. `frame` avanza el reloj y `paint` actualiza el grupo SVG de movimiento.
4. [arte.js](../4-eso/fisica/primer-trimestre/arte.js) compone el fondo y los objetos. El fondo se prepara al seleccionar sala. Las magnitudes del panel pueden describir el resultado final mientras que el dibujo señala el instante actual.
5. El motor de retos registra cada respuesta por identificador. Física usa el último resultado, Matemáticas y Biología conservan los aciertos y Filosofía registra actividades terminadas.

## Ejemplo de cambio con alcance pequeño

Para cambiar la pista de frenada, edita la segunda fila de [lecciones.js](../4-eso/fisica/primer-trimestre/lecciones.js). La estructura es `[título, introducción, subtítulo, explicación, ejemplo, pasos, propuesta]`. Separa los pasos con `|`. Si cambias la respuesta del reto, revisa también su índice y explicación en `rooms` y la prueba de repaso en [navegador.cjs](../tests/camino-de-clase/navegador.cjs).

## Contrato de una simulación

```js
// Esquema del formato actual, no una API publicada.
const sala = [id, escena, nombre, pregunta, descripcion, controles, calcular,
              reto, opciones, respuestaDesdeCero, explicacion]
const control = [etiqueta, unidad, minimo, maximo, inicial, paso]
const resultado = [tresMagnitudes, formulaHTML, explicacionTexto, dibujarSVG]
// tresMagnitudes contiene tres grupos consecutivos de nombre, valor y unidad.
// dibujarSVG(t) devuelve marcado para el instante t de la animación.
```

Distingue las unidades del control de las de cálculo. Movimiento convierte km/h a m/s antes de integrar. Comprueba dimensiones, signo y límites. No insertes entradas externas en el HTML o SVG de confianza.

## Añadir una materia al primer trimestre

El contrato de una materia (archivos, manifiesto `materia.json`, API `Materia.iniciar`, qué pone el núcleo, registro y prompt para ChatGPT) está en [docs/materias.md](materias.md).

1. Crea la carpeta de la asignatura bajo 4-eso con su `primer-trimestre/cuerpo.html` (plantillas `data-actividad` y/o `data-escenario` opcionales y sus `<script src>`, o el formato histórico con `<div class="escena-materia">`), su `cabecera.html` (estilos propios) y su `materia.json` (actividades, `apaisado` si procede y `acento`). No guardes un `index.html` de origen. No incluyas metadatos, cabecera, enlace de volver, panel de progreso, créditos, pie ni scripts comunes: el layout [Materia](../src/layouts/Materia.astro) los añade al compilar y genera la URL `index.html`. Los datos y el manifiesto incrustados se insertan antes de sus scripts.
2. En `centros/<id>/catalogo.json` declara la materia con curso, id, nombre, marca, descripción, fragmento hash y sus entregas (trimestre, recursos públicos, datos y descripción si hacen falta). Si conserva datos heredados del progreso, añade su entrada `compatibilidad`. En `centros/<id>/interacciones.json` añade su puesto a `puestos` con nodo, rumbo, posición del botón en porcentajes, acción y `orden` de la estantería. Su nodo debe ser un primer plano alcanzable en un paso desde la entrada de la sala (la propia entrada, una salida directa o la estantería) y, si es una materia de pared, declara `pared` y `atajo` con su pin en la entrada del aula; así el pin de la entrada lleva al primer plano y el botón de ese primer plano abre la materia. No hace falta editar `comun/materias.js`.
3. Declara cada CSS, JS, imagen, JSON o fuente en `recursos`, pero no `materia.json`. Las listas son explícitas para evitar incluir archivos de trabajo. Para los apuntes usa el componente común `Apuntes` ([docs/materias.md](materias.md#apuntes-de-teoría)): aporta los datos de cada actividad desde la materia y no copies su CSS ni su diálogo; el layout ya carga `comun/apuntes.css` y `comun/apuntes.js`, y `scripts/distribuir.mjs` los versiona e incluye en el inventario sin conexión. Para previsualizar las materias, ejecuta `npm run dev` como se explica en [Compilación con Astro](#compilación-con-astro-en-transición).
4. Prueba la actividad, la hoja del cuaderno y el regreso desde su estantería. El cuaderno de accesos, la distribución y las rutas de CI se obtienen del catálogo y de los puestos. La compilación valida los datos y los incrusta en las páginas. Añade pruebas específicas del contenido si procede.

El [catálogo](../scripts/catalogo.mjs) valida los planes didácticos. El registro describe las experiencias navegables; la compilación con Astro está en transición (ver arriba).

## Cursos, periodos y plano

El cuaderno agrupa las materias por curso. Para añadir un segundo trimestre a la misma materia, añade una entrada al array `entregas` de la materia en `centros/<id>/catalogo.json` con `trimestre`, `recursos` y, si hacen falta, `datos` y `descripcion`. La página vive en la carpeta del periodo. El primer trimestre mantiene su fragmento histórico. Los demás añaden el nombre del periodo al fragmento. La compatibilidad con partidas antiguas se declara en la materia (`compatibilidad`) y solo se aplica a su primera entrega.

El plano de las salas vive en `centros/<id>/navegacion.json` e `interacciones.json`, y el recorrido lo lee incrustado en la página. El orden de la estantería sale de `orden` en los puestos. Los esquemas validan al compilar la separación entre pines de contenido y retiran el anuncio de Lengua al ocupar su lugar. Comprueba visualmente los rótulos en móvil. Registrar un curso permite agrupar sus entregas en el cuaderno. Para representar un aula física distinta basta con cambiar los datos del centro; el núcleo no guarda nodos, etiquetas de paso ni alias.

## Progreso y compatibilidad

[Retos y Progreso](../comun/progreso.js) funcionan sin DOM. El primero corrige, cuenta y busca el siguiente reto pendiente o fallado. El segundo lee y escribe una clave local por materia, `caminodeclase:<curso>:<id>:<trimestre>:v2`. El objeto tiene last, results y practica. Los resultados son booleanos por id. En Matemáticas, practica contiene nivel y final por taller.

[Cuaderno](../comun/cuaderno.js) enlaza la hoja del núcleo con todas las materias: «Guardar mi progreso», «Recuperar» y «Borrar», además de la pestaña lateral que actualiza el contador y la barra de progreso con los ids de `materia.json`. También mantiene el `AvisoGiro` solo en la actividad activa que declara `apaisado`. [Materia](../comun/materia.js) arranca las entregas que definen `Materia.iniciar(escenario, contexto)`: clona la plantilla `data-escenario`, crea `Retos` y `Progreso` desde `materia.json`, conecta `cuaderno()` y expone `contexto` (`actividades`, `datos`, `plantilla`, `marcarAprobada`, `activar`, `anunciar`, `alCambiarProgreso` y el estado propio en `sessionStorage` con la clave `caminodeclase:<curso>:<id>:<trimestre>:estado`, máximo 4 KB). Las materias históricas no definen `Materia.iniciar` y conservan sus scripts; Lengua, Matemáticas y Ciencias Sociales de 5.º de Primaria sí lo usan. El [módulo de compatibilidad](../comun/compatibilidad.js) expone adaptadores genéricos `indices`, `lista`, `niveles` y `traslado`; `comun/materias.js` los construye con la entrada `compatibilidad` de cada materia del catálogo. `indices` traduce los índices antiguos de Física con el orden histórico y las claves antiguas guardadas en `catalogo.json`; `lista` recupera Filosofía; `niveles` normaliza los talleres de Matemáticas B; y `traslado`, con `migrar` identidad, declara las claves antiguas de una materia que cambió de curso o ruta para conservar su progreso, como Matemáticas al pasar de 1.º a 2.º ESO. Sin nombres de materias en el núcleo. Cada sala referencia su escena numérica y su lección por id. El muelle y la lectura de movimiento se reconocen por id.

Filosofía conserva su recuperación automática; guardar, recuperar y borrar pasan a la hoja del núcleo y el borrado conserva la sesión en memoria como antes. Lee también la lista antigua de camino.filosofia.cafe.v1 y usa los identificadores de mesas y épocas. El marcador de una ronda es temporal. La compilación incrusta los JSON del café y del examen para el ZIP.

Las escrituras nuevas usan v2. La copia anterior queda intacta hasta el borrado de la materia. No cambies un id al mover un reto. Si pasa a evaluar otro concepto, asigna uno nuevo.


### Edición simultánea

El navegador serializa las escrituras por clave mediante Web Locks cuando está disponible. Aun así, lo escrito en `localStorage` llega a las demás pestañas un poco después de soltar el bloqueo, y una puede escribir partiendo de una copia vieja. Por eso cada copia anota en `visto` hasta qué guardado de cada pestaña incluye. Si a la copia recibida le falta un cambio propio, la pestaña abierta lo repone, o repite el borrado. El `sello` cambia en cada sustitución deliberada, que se respeta. Los cambios propios se reponen durante un minuto, así que una pestaña suspendida más tiempo ya no los repone. Si dos pestañas guardan en el mismo instante y una se cierra enseguida, su última respuesta puede perderse, porque ya no está para reponerla. Antes de escribir se comparan la copia leída al abrir, los cambios locales y la copia actual. Se conservan los cambios independientes y, ante avances simultáneos, el acierto o el nivel superior. Sin Web Locks solo se puede comparar antes de escribir, sin garantizar atomicidad entre procesos. Borrar desactiva el guardado automático en otras pestañas. El borrado no cierra las actividades abiertas.

Una copia ilegible requiere confirmación para sustituirse. La v2 tiene prioridad sobre la v1 aunque se vuelva a usar un ZIP antiguo. Si la v2 está dañada no se recupera una v1 obsoleta en silencio.

### Corrección

- Física permite rectificar hasta acertar y bloquea las opciones al acertar. Al volver a entrar en la sala comienza otro intento y cuenta su última respuesta.
- Matemáticas y Biología conservan el acierto en la ronda. El desafío de Matemáticas cuenta talleres completados por identificador.
- Filosofía puntúa la primera elección de cada pregunta en la ronda y guarda solo la finalización de la actividad. El examen sigue siendo temporal.

# Contrato de una materia

**Estado: envoltorio común (T4) y API `Materia.iniciar` (T6) implementados. Las materias históricas (Física, Matemáticas B, Biología y Geología y Filosofía) conservan sus propios scripts de experiencia dentro del envoltorio; Lengua y las materias nuevas usan la API sin cambios en el núcleo.**

Camino de Clase es un centro con áreas (Primaria, Secundaria, Bachillerato y las que se añadan). Cada entrega vive en `<curso>/<materia>/<trimestre>/` y se publica como una página estática. Este documento define qué archivos la componen, qué pinta el núcleo y qué aporta la materia, cómo se registra en un centro y qué reglas debe cumplir el contenido generado fuera del repositorio. El prompt listo para generar una entrega con ChatGPT está en [docs/prompts/materia.md](prompts/materia.md).

El contrato sirve para cualquier centro del repositorio. La generación de otros centros se documenta en [docs/arquitectura.md](arquitectura.md); este repositorio no incluye un segundo centro de ejemplo.

## Estado actual

Cada materia guarda `cuerpo.html`, `cabecera.html` y `materia.json`. El layout [Materia.astro](../src/layouts/Materia.astro) añade los metadatos, las hojas y los scripts comunes, y [plantilla.mjs](../scripts/plantilla.mjs) genera el envoltorio: la cabecera en una línea con el volver, el marco con el escenario, la pestaña lateral «Cuaderno N/M» con su hoja, el cierre, el pie, el aviso de giro cuando procede y los datos incrustados. [progreso.js](../comun/progreso.js) expone `Retos` y `Progreso`, y [cuaderno.js](../comun/cuaderno.js) enlaza la hoja del núcleo: «Guardar mi progreso», «Recuperar» y «Borrar». [materia.js](../comun/materia.js) define la API: arranca la experiencia con `Materia.iniciar`, clona `<template data-escenario>`, construye `contexto` y conecta el progreso y el cuaderno del núcleo. [controles.css](../comun/controles.css) define los tokens comunes, el radio de 4 px, la base de botón, los títulos en `system-ui` itálica 950, el anillo de foco `#075662` y el teñido por `--acento`. Cada materia conserva su experiencia y su navegación interna dentro del escenario, sin cabecera ni panel de progreso propios.

El envoltorio separa la página de la experiencia de cada materia, sin unificar la estructura interna de las experiencias:

- El núcleo envuelve la página: cabecera, volver a la estantería, panel de cuaderno, guardado sin conexión, cierre, pie, lenguaje visual común y aviso de giro cuando una actividad lo pide.
- Cada materia conserva su propia experiencia completa dentro del escenario que le da el núcleo, incluida su navegación interna (salas, línea de tiempo, mesas, talleres, laboratorios…). `NavActividades` es un componente opcional para materias que quieran una lista numerada sencilla.
- Cada materia declara sus actividades en `materia.json` para el progreso y puede fijar un único color de acento.
- La materia arranca su experiencia una sola vez con `Materia.iniciar(escenario, contexto)`.

El envoltorio y el arranque único `Materia.iniciar(escenario, contexto)` se generan desde el núcleo. Las materias históricas no definen `Materia.iniciar` y siguen montando su experiencia con sus scripts y su `<div class="escena-materia">`; Lengua y las materias nuevas usan las plantillas `data-actividad`/`data-escenario` y la API sin escribir cromo ni progreso propios. Los apuntes de teoría tienen su propio componente común, `comun/apuntes.js` y `comun/apuntes.css`, que el layout carga en todas las páginas de materia y que entra en el inventario sin conexión.

## Archivos de una entrega

| Archivo | Contenido |
| --- | --- |
| `cuerpo.html` | Opcionalmente, bloques `<template data-actividad="<id>">…</template>` con el marcado estático de cada actividad y/o un único `<template data-escenario>…</template>` con el marcado libre de la experiencia, navegación interna incluida; después, las etiquetas `<script src>` propias. Sin `<!doctype>`, `<head>`, cabecera, enlace de volver a la estantería, panel de progreso, guardado sin conexión, cierre ni pie. No lleva ningún otro marcado raíz. El núcleo clona la plantilla `data-escenario` en el escenario antes de llamar a `iniciar`; las plantillas `data-actividad` quedan a disposición de la materia con `contexto.plantilla(id)`. La compilación rechaza plantillas `data-actividad` cuyo id no esté en `materia.json` y más de una plantilla `data-escenario`. Las entregas históricas conservan el formato histórico con un único `<div class="escena-materia">` y sus scripts; Lengua usa las plantillas y la API. |
| `cabecera.html` | Solo las hojas de estilo propias de la materia, con `<link rel="stylesheet" href="…">`. Sin etiquetas de `<head>`, `<title>`, metadatos ni estilos del núcleo. |
| `materia.json` | Manifiesto con la lista ordenada de actividades, el indicador opcional de orientación por actividad y el color de acento. Existe en todas las entregas; lo valida `esquemaMateria` en [esquemas.mjs](../scripts/esquemas.mjs) al compilar. El núcleo lo incrusta en la página como `<script type="application/json" id="materia">`: no se lista en `entregas[].recursos` ni se sirve como archivo aparte. |
| JS, CSS, imágenes y JSON de datos | Recursos propios de la materia, en su misma carpeta y con rutas relativas. Los JSON de datos se declaran en `entregas[].datos` del catálogo y el núcleo los incrusta al compilar; además, como son archivos públicos de la carpeta, también se listan en `entregas[].recursos` (la prueba «Los datos declarados en el catálogo se listan en los recursos y existen» de [materias.test.mjs](../tests/materias.test.mjs) lo comprueba). |

Un `cuerpo.html` puede declarar plantillas estáticas de actividad, una plantilla libre de escenario o ambas cosas, y después sus scripts propios. Una actividad puede aportar solo plantilla, solo JS o ambas cosas:

```html
<template data-actividad="puntuacion">
  <p>Lee las dos frases y elige la puntuación correcta.</p>
  <div data-zona="opciones"></div>
</template>
<script src="actividades.js"></script>
```

Una experiencia que prefiere construir su propio escenario (una línea de tiempo, una sala con mesas, un taller) puede declarar su estructura libre en una sola plantilla `data-escenario`; el núcleo la clona en el escenario antes de llamar a `iniciar`:

```html
<template data-escenario>
  <nav data-zona="salas" aria-label="Salas"></nav>
  <section data-zona="experiencia"></section>
</template>
<script src="experiencia.js"></script>
```

## Manifiesto `materia.json`

```json
{
  "actividades": [
    {"id": "puntuacion", "titulo": "Signos que cambian el sentido", "tipo": "Taller"},
    {"id": "comentario", "titulo": "Comentar un texto", "tipo": "Sala"}
  ],
  "acento": "#8a4b08"
}
```

| Campo | Tipo | Regla |
| --- | --- | --- |
| `actividades` | array de objetos | Al menos una. El orden es el de `contexto.actividades` y el de `NavActividades` si la materia decide usarlo; no impone la navegación interna de la experiencia. |
| `actividades[].id` | texto | Único en la materia y estable para siempre: forma parte de los datos de progreso. Si una actividad pasa a evaluar otro concepto, se asigna un id nuevo. |
| `actividades[].titulo` | texto | Etiqueta visible de la actividad en el progreso y, si se usa `NavActividades`, en la lista. |
| `actividades[].tipo` | texto | Texto libre propio de la materia (`Taller`, `Laboratorio`, `Sala`, `Época`, `Experimento`…). Se muestra como etiqueta pequeña cuando la materia lo decide y conserva su identidad; no impone navegación, numeración ni convención de «✓». |
| `actividades[].apaisado` | booleano | Opcional; por defecto `false`. Si es `true`, la actividad necesita pantalla horizontal y el núcleo muestra `AvisoGiro` mientras esa actividad está activa. Úsalo solo si la actividad es imposible en vertical: las materias publicadas no lo usan. |
| `acento` | texto `#rrggbb` | Opcional. Es el único color que puede fijar una materia; el núcleo lo aplica a una propiedad de sus tokens. Si falta, el núcleo usa su color de acento por defecto. |

El núcleo lee `materia.json` al compilar e incrusta su contenido en la página, igual que hace con el catálogo y los puestos. Por eso `materia.json` no se declara en `entregas[].recursos` y no se publica como archivo suelto.

## Qué pone el núcleo

Estas piezas son componentes comunes implementados en T4 y T6. Sus funciones están repartidas entre [plantilla.mjs](../scripts/plantilla.mjs), [Materia.astro](../src/layouts/Materia.astro), [progreso.js](../comun/progreso.js), [cuaderno.js](../comun/cuaderno.js), [materia.js](../comun/materia.js), [sinconexion.js](../comun/sinconexion.js) y [controles.css](../comun/controles.css); el arranque de la experiencia con la API vive en `comun/materia.js` y las materias históricas conservan sus scripts propios.

| Pieza | Qué hace | La materia no debe… |
| --- | --- | --- |
| `CabeceraMateria` | Muestra en una línea el recorrido curso / materia / trimestre, el `<h1>` con el nombre de la materia y el volver a la estantería; la pestaña lateral «Cuaderno N/M» abre la hoja del progreso. | Escribir su propia cabecera, `<h1>` ni un contador duplicado. |
| `VolverEstanteria` | Ofrece un único control de vuelta a la estantería, con la misma etiqueta («Volver a la estantería») y el mismo aspecto en todas las materias. Arriba y en el cierre es idéntico. | Añadir enlaces de volver a la estantería propios ni cambiar la etiqueta por «← Tablet» u otra. La navegación interna de la experiencia no es un volver a la estantería. |
| `NavActividades` | Opcional. Se construye desde `materia.json`: lista ordenada, numeración, «✓» cuando la actividad está superada, anterior y siguiente, teclado y foco. | Usarlo si no encaja: la materia puede construir su propia navegación interna (salas, línea de tiempo, mesas, talleres, laboratorios…). Si lo usa, no inventar otra numeración o marca de progreso dentro de él. |
| `Materia.iniciar` y `contexto` | [materia.js](../comun/materia.js) define `window.Materia = {iniciar: null}`; si la materia define `Materia.iniciar`, al cargar la página clona `<template data-escenario>` en `.escenario`, crea `Retos` y `Progreso` desde `materia.json`, conecta `cuaderno()` y llama una sola vez a `iniciar(escenario, contexto)` con `actividades`, `datos(nombre)`, `plantilla(id)`, `marcarAprobada(id, aprobada)`, `activar(id)`, `anunciar(texto)`, `leerEstado()`, `guardarEstado(dato)` y `alCambiarProgreso(fn)`. | Escribir su propio `Progreso`, `Retos`, `localStorage` o panel de progreso, ni definir `Materia.iniciar` si conserva sus scripts actuales. |
| `PanelCuaderno` | Reúne «En este dispositivo · Guardar mi progreso», Recuperar y Borrar. | Añadir botones propios de guardar, recuperar o borrar en este dispositivo, ni otro panel de progreso. |
| `Apuntes` | [apuntes.js](../comun/apuntes.js) y [apuntes.css](../comun/apuntes.css) pintan la hoja de cuaderno, el post-it con «Ver apuntes» y el diálogo común. La materia solo aporta los datos de cada actividad. | Escribir su propia hoja de cuaderno, post-it o diálogo de apuntes, ni estilos de estos con letra manuscrita fuera del post-it. |
| Guardado sin conexión | Control separado de `PanelCuaderno`, con la etiqueta «Sin conexión · Llevarme la materia para estudiar sin conexión», que descarga la entrega. | Mezclarlo con `PanelCuaderno`, duplicar botones de guardar o cambiar la etiqueta. |
| Cierre y pie | Muestran la identificación de la entrega (materia, curso y trimestre), el mismo `VolverEstanteria`, la autoría, la ayuda, la privacidad y las licencias. | Incluir un cierre, créditos o un pie de página. |
| Lenguaje visual común | Define los tokens de los que parte toda la página: escala tipográfica, tinta / papel / acento, anillo de foco `#075662`, base de botón, radio de 4 px y títulos en `system-ui` itálica 950, además de Kalam con `--manuscrita`. El envoltorio los usa directamente; la experiencia los toma como base. | Cambiar los tokens globales, reestilizar cabecera, volver, panel, cierre o pie, ni sustituir el anillo de foco; solo puede declarar `acento`. |
| `AvisoGiro` | Muestra el aviso de colocar la pantalla en horizontal solo cuando la actividad activa declara `"apaisado": true` en `materia.json` y la pantalla está en vertical. | Incluir su propio aviso de girar el móvil. |
| Accesibilidad mínima | Objetivos interactivos de al menos 24 px, foco visible y contraste suficiente desde los tokens. | Reducir los objetivos por debajo de 24 px o quitar el foco visible. |

El núcleo no impone la estructura interna de la experiencia ni su navegación: cada materia puede montar una lista numerada con `NavActividades` o su propia navegación interna. La experiencia puede ambientarse con estilos propios, pero el envoltorio y el anillo de foco son siempre los del núcleo.

## Qué pone la materia

La materia aporta la experiencia completa dentro del escenario que le entrega el núcleo, incluida su navegación interna (salas, línea de tiempo, mesas, talleres, laboratorios…). Cada materia conserva su identidad: las simulaciones de Física, la línea de tiempo en una tablet, el café de Filosofía y los talleres y laboratorios de Lengua. Puede ambientar su experiencia con estilos propios apoyados en los tokens del núcleo, pero no reestiliza el envoltorio y usa siempre el anillo de foco del núcleo. Si quiere una lista numerada sencilla, puede usar `NavActividades`; no es obligatorio.

El núcleo mantiene el `Progreso`, un `Retos` con los ids de `materia.json`, el estado propio de la materia y el panel de cuaderno; la materia no los sustituye ni escribe en `localStorage`.

La API implementada en T6 es de un único montaje de experiencia y se apoya en lo que ya existe:

```js
// experiencia.js — API implementada en T6 (comun/materia.js).
Materia.iniciar = function (escenario, contexto) {
  // El escenario ya trae una copia de <template data-escenario>, si existe.
  // contexto.plantilla(id) devuelve un DocumentFragment nuevo o lanza un error si falta.
  // La materia monta aquí su experiencia completa y su navegación interna.
  contexto.anunciar('Elige una sala para empezar.')
  // Cuando el estudiante resuelve una actividad:
  contexto.guardarEstado({salaActual: 'puntuacion', intentos: 1})
  contexto.marcarAprobada('puntuacion')
}
```

| Miembro | Qué hace | Pieza actual en la que se apoya |
| --- | --- | --- |
| `iniciar(escenario, contexto)` | Monta una sola vez la experiencia completa dentro del escenario que entrega el núcleo, con su navegación interna. Si hay `<template data-escenario>`, el escenario ya llega relleno con una copia de la plantilla. Implementado en [comun/materia.js](../comun/materia.js); las materias históricas conservan sus scripts propios y no lo usan. | Las funciones `openTopic`, `select` y `abrir` de las materias actuales; el núcleo las sustituye por el arranque único de la experiencia. |
| `contexto.marcarAprobada(idActividad, aprobada = true)` | Valida que el id esté en `materia.json`, registra si la actividad está superada y actualiza el chip de progreso; si la materia usa `NavActividades`, también su «✓». Si el progreso está activo, guarda el cambio con las mismas reglas de `cuaderno()`; sin consentimiento no escribe en `localStorage`. | `Retos.responder(id, ok)`, `Retos.corregir(id, elegida, correcta, conservarAcierto)` y `Retos.has(id)`. |
| `contexto.leerEstado()` y `contexto.guardarEstado(dato)` | Leen y guardan el estado propio de la materia (no de una actividad suelta): sala o actividad en curso, nivel, intentos y datos internos que la experiencia necesite. Se guarda como JSON en `sessionStorage` con la clave `caminodeclase:<curso>:<id>:<trimestre>:estado`, sobrevive a la recarga en la misma pestaña y no usa almacenamiento persistente sin consentimiento. El límite es de 4 KB: un estado mayor se ignora con un aviso en consola. Si el almacenamiento no está disponible o el JSON es ilegible, `leerEstado()` devuelve `null`. | El estado de la entrega que hoy guardan las materias repartido por actividad, a través de `Progreso.datos()`, `Progreso.recuperar()` y `Progreso.guardar()`; el adaptador `normalizar` de `compatibilidad` conserva la forma. |
| `contexto.activar(id)` | Opcional. Indica al núcleo cuál es la actividad activa de la experiencia: valida el id contra `materia.json` y actualiza `AvisoGiro`, que se muestra si esa actividad declara `apaisado` y la pantalla está en vertical. No guarda progreso ni cambia la actividad del progreso. Las materias históricas no lo necesitan: su `persistir(i)` ya lo hace al cambiar de sala. | La actualización del aviso de giro en [cuaderno.js](../comun/cuaderno.js), que las históricas reciben al llamar a `persistir(i)`. |
| `contexto.anunciar(texto)` | Escribe el mensaje en la región `#anuncios-materia` (`role="status"`, `aria-live="polite"`) del envoltorio para lectores de pantalla. | Los párrafos con `role="status"` y los mensajes de `cuaderno(progreso, abrir, refrescar)` de [cuaderno.js](../comun/cuaderno.js). |
| `contexto.datos(nombre)` | Devuelve el JSON de datos declarado en `entregas[].datos` del catálogo y que el núcleo incrusta al compilar. El nombre es el de la entrada en `datos`; si no está declarado en el catálogo o falta el bloque incrustado, lanza un error claro en español. | El bloque `<script type="application/json" id="datos-<nombre>">` que hoy leen las materias directamente. |
| `contexto.actividades` | Lista de actividades de `materia.json` (`id`, `titulo`, `tipo` y, si existe, `apaisado`) incrustada por el núcleo al compilar. La materia la usa para etiquetas o su navegación interna. | Los ids y títulos que hoy las materias escriben a mano en su navegación. |
| `contexto.plantilla(id)` | Devuelve un `DocumentFragment` con una copia nueva del contenido de `<template data-actividad="<id>">`; lanza un error claro en español si la actividad no la declara. La materia decide cuándo clonarla dentro de su experiencia. | El clonado de plantillas por actividad que hace hoy cada materia al abrir. |
| `contexto.aprobadas()` | Opcional. Devuelve una lista nueva con los ids de las actividades superadas según el cuaderno, en el orden de `materia.json`. Dentro de `alCambiarProgreso` ya refleja el progreso recuperado o borrado. | `Retos` del núcleo. |
| `contexto.alCambiarProgreso(fn)` | Opcional. Registra una función que el núcleo llama cuando el estudiante pulsa Recuperar, Borrar o «Repasar fallos» en la hoja del cuaderno: el progreso ha cambiado y la materia puede refrescar lo que muestra. Si la materia no la usa, el núcleo actúa igual que antes. | Los avisos de `cuaderno(progreso, abrir, refrescar)` que hoy usan las materias históricas. |

El núcleo deriva la clave de almacenamiento del progreso con `Progreso`: `caminodeclase:<curso>:<id>:<trimestre>:v2`, y la del estado de sesión en `sessionStorage` es `caminodeclase:<curso>:<id>:<trimestre>:estado`. La materia nunca escribe en `localStorage` ni conoce esas claves; el avance se marca con `contexto.marcarAprobada`, el estado propio se guarda con `contexto.guardarEstado` (máximo 4 KB; los datos mayores se ignoran con un aviso en consola y los ilegibles se leen como `null`), y guardar, recuperar, borrar y el guardado sin conexión pasan por `PanelCuaderno`, el control de sin conexión y `cuaderno()` sin código en la materia.

### Apuntes de teoría

Una materia no solo propone práctica: también explica. Toda entrega nueva incluye apuntes de cada actividad, dentro de su escenario y con textos propios. No se mezclan con la hoja «Cuaderno N/M» del núcleo, que es solo de progreso.

| Parte | Qué debe tener |
| --- | --- |
| Hoja de cuaderno | La idea explicada con palabras del curso, un dibujo, tabla o esquema, la regla en una frase, un ejemplo resuelto paso a paso, un error frecuente («¡Ojo!») y una indicación de qué hacer en la actividad («Ahora tú»). |
| Post-it | Una aclaración o un concepto breve que queda a la vista mientras se practica. Puede sustituir a la hoja completa solo si la actividad trabaja un concepto que ya se explicó en otra. |

- Se pueden leer antes de practicar y consultar durante la práctica sin perder el ejercicio. Consultarlos no cuenta como pista.
- El ejemplo resuelto no es uno de los ejercicios de la actividad.
- Los términos nuevos se definen la primera vez que aparecen.
- La letra manuscrita (`--manuscrita`) se reserva para los post-its; el texto largo usa la letra normal.
- El post-it no tapa el ejercicio en ningún tamaño de pantalla.

#### Componente común `Apuntes`

El componente común es la referencia para las materias nuevas y para las que se adapten a la norma. Se carga solo en todas las páginas de materia, con hash, y forma parte del inventario sin conexión y de los recursos compartidos que el service worker guarda con cada materia descargada. La materia no copia su marcado ni su CSS.

La materia aporta los datos de cada actividad. Todos los campos son obligatorios salvo `id` y `rotuloEjemplo`; si falta un campo, `Apuntes` lanza un error que nombra el campo y la actividad (el `id` si existe o, si no, el título).

| Campo | Tipo | Contenido |
| --- | --- | --- |
| `id` | texto | Opcional. Identificador de la actividad en `materia.json`; se usa para nombrar la actividad en los errores y los atributos de datos. |
| `titulo` | texto | Título de la hoja. |
| `idea` | texto | La idea explicada con palabras del curso. |
| `dibujo` | HTML o SVG | Dibujo, tabla o esquema propio. Lleva texto alternativo (`role="img"` con `aria-label`, `aria-label` o `<caption>`) y no es decorativo. |
| `regla` | texto o HTML | La regla en una frase. Admite `<sup>`, `<sub>` y marcado matemático sencillo. |
| `ejemplo` | texto o HTML | Enunciado del ejemplo resuelto; no es uno de los ejercicios de la actividad. |
| `pasos` | array de textos | Pasos del ejemplo resuelto; al menos uno, no vacío. |
| `ojo` | texto o HTML | Error frecuente, bajo «¡Ojo!». |
| `ahora` | texto o HTML | Indicación de qué hacer en la actividad, bajo «Ahora tú». |
| `nota` | texto | Aclaración o concepto breve del post-it que queda a la vista durante la práctica. |
| `rotuloEjemplo` | texto | Opcional. Sustituye a «Ejemplo resuelto» (por ejemplo, «Argumento analizado»). |

| Función | Qué hace |
| --- | --- |
| `Apuntes.hoja(pagina)` | Devuelve el HTML de la hoja de cuaderno: dos columnas en escritorio y una en móvil, papel rayado, caja oscura de la regla, «¡Ojo!» inclinado, «Ahora tú» verde y el ejemplo paso a paso. |
| `Apuntes.nota(pagina)` | Devuelve el HTML del post-it amarillo con la nota y el botón «Ver apuntes». |
| `Apuntes.abrir(pagina, boton)` | Abre la hoja en el `<dialog>` común con `showModal()`. Guarda `boton` como origen del foco; cerrar con Escape o con el botón «×» devuelve el foco a ese botón. |
| `Apuntes.cerrar()` | Cierra el diálogo común si está abierto y devuelve el foco. |
| `Apuntes.colocarHoja(contenedor, pagina)` | Escribe `Apuntes.hoja(pagina)` en el elemento o selector indicado. |
| `Apuntes.colocarNota(contenedor, pagina)` | Escribe `Apuntes.nota(pagina)` en el contenedor y enlaza su botón con `Apuntes.abrir`. |
| `Apuntes.conectar(contenedor, obtener)` | Opcional. Escucha los clics en botones `[data-ver-apuntes]` dentro del contenedor y abre la página que devuelva `obtener(boton)` (o la página fija si se pasa directamente). |

Así lo usa una materia histórica con `.escena-materia` y scripts propios, como Matemáticas B:

```js
// teoria.js de la materia: datos + llamada al componente común.
function showNotes(i, practice) {
  const pagina = paginas[lessons[i].id]
  Apuntes.colocarHoja($('notes'), pagina)
  Apuntes.colocarNota($('nota'), pagina)
  $('notebook').open = !practice
}
```

Y así lo usa una materia de la API con `Materia.iniciar(escenario, contexto)`:

```js
// experiencia.js de la materia: datos + llamada al componente común.
Materia.iniciar = function (escenario, contexto) {
  // ...
  const mostrar = id => {
    const pagina = paginas[id]
    Apuntes.colocarHoja(escenario.querySelector('[data-zona="hoja"]'), pagina)
    Apuntes.colocarNota(escenario.querySelector('[data-zona="nota"]'), pagina)
  }
  mostrar(contexto.actividades[0].id)
}
```

El diálogo tiene nombre accesible, botón de cierre de 44 px, desplazamiento propio, respeta `prefers-reduced-motion` y no toca el estado del ejercicio, el progreso, el almacenamiento ni las pistas. El CSS del componente usa solo selectores con ámbito `.apuntes-`, los tokens del núcleo y su anillo de foco (`:focus-visible`); la materia no define `:focus` ni reestiliza estos elementos. La letra manuscrita (`--manuscrita`) se usa solo en el post-it. El post-it va en flujo, no se superpone al ejercicio en ningún tamaño y se muestra en Explorar y Practicar; en una actividad que oculte la ayuda a propósito (por ejemplo, un simulacro), la materia decide si ofrece el botón.

Matemáticas B es la primera materia de 4.º ESO que usa el componente común. Las materias de 2.º ESO y Lengua y Matemáticas de 5.º de Primaria conservan de momento sus propias copias de la hoja (`teoria.js` y las clases `.teoria` y `.nota` de `sala.css`). Ciencias Sociales de 5.º de Primaria ya usa el componente común `Apuntes` con los datos de su `teoria.js`.

## Reglas técnicas

| Regla | Concreción |
| --- | --- |
| Scripts clásicos | `<script src="…"></script>` sin `type="module"`, sin `import`/`export` y sin `await` de nivel superior. Debe funcionar abierto desde `file://`. |
| Experiencia y navegación | La materia diseña su experiencia y su navegación interna dentro del escenario; puede usar `NavActividades` o no. No reestiliza el envoltorio ni sustituye el anillo de foco del núcleo. |
| Orientación | Todo debe funcionar en vertical (desde 360 px de ancho) y en horizontal. `"apaisado": true` en `materia.json` queda para actividades imposibles en vertical; el núcleo muestra `AvisoGiro` y la materia no añade su propio aviso. Las materias de la API indican la actividad activa con `contexto.activar(id)`; las históricas la indican al llamar a `persistir(i)`. |
| Sin red | Prohibidos CDN, fuentes externas, frameworks, analítica, píxeles de seguimiento y cookies. Los recursos propios viven en la carpeta o en el núcleo. |
| Rutas relativas | Todas las rutas son relativas a la carpeta de la entrega. Nada de `/…` ni `http(s)://…` para recursos. La compilación versiona CSS y JS. |
| Imágenes | En WebP; los gráficos pueden ser SVG en línea. Guía razonable: ilustraciones de hasta 1600 px de ancho y 200 KB por archivo; miniaturas de hasta 400 px y 60 KB. Todas necesitan texto alternativo. |
| Idioma y datos | Textos en español neutro, sin voseo. Sin nombres de estudiantes, calificaciones, fotos ni datos personales. |
| Licencias | El contenido original se publica bajo CC BY 4.0 y el código bajo Apache 2.0, según [LICENSE-CONTENT.md](../LICENSE-CONTENT.md) y [LICENSE](../LICENSE). Todo recurso que no sea original registra fuente, autoría, licencia y cambios en [NOTICE](../NOTICE); si se creó con ayuda de IA, se indica. |
| Accesibilidad | Operable con teclado, foco visible desde el núcleo, respeto de `prefers-reduced-motion`, texto alternativo en imágenes y contraste suficiente (WCAG AA: 4,5:1 en texto). Objetivos interactivos de al menos 24 px. |
| Progreso | Los ids de `materia.json` no cambian una vez publicados. El avance por actividad se marca con `contexto.marcarAprobada(idActividad)` y el estado propio de la materia se guarda con `contexto.guardarEstado` en `sessionStorage` (máximo 4 KB). El núcleo deriva la clave `caminodeclase:<curso>:<id>:<trimestre>:v2`; la materia no escribe en `localStorage`. La compatibilidad con copias antiguas se declara en el catálogo y la resuelve el núcleo. |
| Datos JSON | Se declaran en `entregas[].datos` del catálogo y el núcleo los incrusta al compilar. La materia los pide con `contexto.datos(nombre)` y no los carga por red. |

## Cómo se registra una materia en el centro

Una entrega ocupa `<curso>/<materia>/<trimestre>/` y necesita dos entradas en los datos del centro. Los esquemas reales están en [esquemas.mjs](../scripts/esquemas.mjs) y el registro derivado en [materias.js](../comun/materias.js).

### 1. Catálogo académico

En [catalogo.json](../centros/camino-de-clase/catalogo.json), dentro de `materias`:

```json
{
  "curso": "<curso>",
  "id": "lengua",
  "nombre": "Lengua",
  "marca": "Len.",
  "descripcion": "Practica la puntuación y el comentario de textos con actividades breves.",
  "hash": "lengua",
  "entregas": [
    {
      "trimestre": "<trimestre>",
      "datos": ["banco"],
      "recursos": ["lengua.css", "actividades.js", "banco.json"]
    }
  ]
}
```

| Campo | Regla |
| --- | --- |
| `curso` | Debe existir en `cursos` del catálogo. |
| `id` | Nombre de la carpeta de la materia; único junto con `curso`. |
| `nombre`, `marca`, `descripcion` | Nombre visible, abreviatura de la estantería y descripción de la materia. |
| `hash` | Fragmento del aula para la primera entrega; único en el catálogo. En entregas posteriores el núcleo deriva `<hash>-<trimestre>`. |
| `plan` | Opcional. Si se declara, el archivo debe existir y validar con `esquemaPlan`. |
| `compatibilidad` | Opcional y solo para conservar progreso antiguo. Una materia nueva no la necesita. |
| `entregas[].trimestre` | Debe existir en `periodos`. |
| `entregas[].recursos` | Lista explícita de los archivos públicos de la carpeta (CSS, JS, imágenes, JSON de datos, fuentes). Los JSON declarados en `entregas[].datos` también se listan aquí. No incluye `materia.json`. |
| `entregas[].datos` | Opcional. Nombres base de los JSON que el núcleo incrusta como `<script type="application/json" id="datos-…">` y expone con `contexto.datos(nombre)`. |
| `entregas[].descripcion` | Opcional. Sustituye a la descripción de la materia en esa entrega. |

### 2. Puesto en el aula

En [interacciones.json](../centros/camino-de-clase/interacciones.json), dentro de `puestos`:

```json
{
  "materia": "<curso>/lengua",
  "nodo": "<nodo>",
  "rumbo": 0,
  "pin": [<x>, <y>],
  "accion": "lengua",
  "orden": 80,
  "pared": "Lengua"
}
```

| Campo | Regla |
| --- | --- |
| `materia` | `curso/id` de una materia declarada en el catálogo. |
| `nodo` | Nodo existente en [navegacion.json](../centros/camino-de-clase/navegacion.json). |
| `rumbo` | `0`, `90`, `180` o `270`. |
| `pin` | Dos números entre 0 y 100 (porcentajes del aula). En la misma vista, dos pines no pueden estar a menos de 10 unidades. |
| `accion` | Única en todos los puestos. |
| `orden` | Opcional. Posición en la estantería. |
| `pared`, `atajo` | Opcionales. Rótulo de pared y pin de acceso directo en la entrada del aula; una materia de pared debe declarar ambos. |

Toda materia necesita un primer plano alcanzable desde la entrada de la sala en un solo paso: su puesto debe estar en el nodo de entrada, en un nodo al que apunte una salida directa de la entrada o en la estantería. El pin de la entrada (con `atajo` si es de pared) lleva a ese primer plano con un clic de aproximación y el botón «Repaso de <materia>» del primer plano abre la materia con un clic de acceso. `npm run build` rechaza un puesto que no cumpla esta regla o una materia de pared sin `atajo`.

Si la materia aparecía en `proximas`, el recorrido deja de anunciarla en cuanto existe un puesto con su id o su nombre. No hace falta borrar la entrada.

`npm run build` valida el catálogo y la colocación con [esquemas.mjs](../scripts/esquemas.mjs) y falla con la ruta del campo incoherente. `npm run dev` permite previsualizar antes de publicar.

## Lista de comprobación de una entrega

1. Ejecuta `npm test` y comprueba que pasa la suite, incluidas las pruebas del centro y de las materias.
2. Ejecuta `npm run dev` y abre `/` o directamente `/4-eso/<materia>/<trimestre>/`. Revisa la entrega en escritorio y en móvil.
3. Archivos: `cuerpo.html` solo tiene plantillas opcionales `data-actividad` y/o una plantilla `data-escenario`, y scripts propios, sin cromo del núcleo; `cabecera.html` solo tiene hojas propias; `materia.json` tiene los ids que el JS marca con `marcarAprobada` y toda plantilla `data-actividad` corresponde a uno de ellos, declara `apaisado` solo donde toca y no aparece en `entregas[].recursos`; todos los recursos declarados existen y no hay rutas externas.
4. Apuntes: cada actividad tiene su hoja de teoría o su post-it mediante el componente común `Apuntes`, los ejemplos están recalculados y no repiten los ejercicios, y se consultan sin perder lo hecho.
5. Navegación: el volver a la estantería es el mismo en todas las materias y es idéntico arriba y en el cierre; la navegación interna es la de la experiencia y vive dentro del escenario; si se usa `NavActividades`, la lista respeta el orden, la numeración y el «✓», y anterior y siguiente funcionan con teclado y foco visible.
6. Progreso: el chip sube al aprobar una actividad con su id; `PanelCuaderno` ofrece «En este dispositivo · Guardar mi progreso», Recuperar y Borrar; el control «Sin conexión · Llevarme la materia para estudiar sin conexión» es distinto y descarga la entrega; borrar no afecta a otra materia.
7. Pantalla: la actividad se usa entera en vertical; `AvisoGiro` aparece solo cuando la actividad activa declara `apaisado` (la materia de la API lo indica con `contexto.activar(id)`), no hay desbordamiento horizontal, las imágenes tienen texto alternativo, el contraste es suficiente, el anillo de foco es el del núcleo y con movimiento reducido no hay animaciones innecesarias.
8. Consola y red: no hay errores, ni peticiones a otros dominios, ni cookies. Abre la compilación desde `file://` si la prueba lo permite.
9. Licencias: los recursos no originales están registrados en [NOTICE](../NOTICE) con fuente, autoría y licencia, y las imágenes creadas con IA están indicadas.

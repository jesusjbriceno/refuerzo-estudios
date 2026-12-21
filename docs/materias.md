# Contrato de una materia

**Estado: propuesta. Las piezas comunes del núcleo se implementan en T4; hasta entonces las materias actuales no lo cumplen del todo.**

Camino de Clase es un centro con áreas (Primaria, Secundaria, Bachillerato y las que se añadan). Cada entrega vive en `<curso>/<materia>/<trimestre>/` y se publica como una página estática. Este documento define qué archivos la componen, qué pinta el núcleo y qué aporta la materia, cómo se registra en un centro y qué reglas debe cumplir el contenido generado fuera del repositorio. El prompt listo para generar una entrega con ChatGPT está en [docs/prompts/materia.md](prompts/materia.md).

El contrato sirve para cualquier centro del repositorio. La generación de otros centros se documenta en [docs/arquitectura.md](arquitectura.md); este repositorio no incluye un segundo centro de ejemplo.

## Estado actual y propuesta

Hoy cada materia guarda `cuerpo.html` y `cabecera.html`. El layout [Materia.astro](../src/layouts/Materia.astro) añade los metadatos, las hojas y los scripts comunes, y [plantilla.mjs](../scripts/plantilla.mjs) inserta el enlace de volver, el cierre, el pie y los datos incrustados. Cada materia escribe todavía su propia cabecera, su navegación y, en algunos casos, su panel de progreso, su aviso de girar el móvil o su botón de volver. [progreso.js](../comun/progreso.js) expone `Retos` y `Progreso`, y [cuaderno.js](../comun/cuaderno.js) enlaza los botones de guardar, recuperar y borrar. [controles.css](../comun/controles.css) solo define la fuente Kalam, `--manuscrita` y algunos estilos del pie y la pestaña del cierre; no hay una paleta común.

La propuesta de T4 traslada el cromo al núcleo:

- El núcleo pinta la cabecera, el volver, la navegación, el progreso, el cierre, los tokens y el aviso de girar.
- Cada materia declara sus actividades en `materia.json` y puede fijar un único color de acento.
- La materia monta el contenido de cada actividad en el contenedor que le entrega el núcleo.

Hasta T4, el layout sigue pidiendo un `<header>` en `cuerpo.html` y añadiendo el volver, el cierre y el pie; las materias actuales no cumplen todavía la plantilla propuesta.

## Archivos de una entrega

| Archivo | Contenido propuesto |
| --- | --- |
| `cuerpo.html` | Bloques opcionales `<template data-actividad="<id>">…</template>` con el marcado estático de cada actividad, en orden, y después las etiquetas `<script src>` propias. Sin `<!doctype>`, `<head>`, cabecera, enlace de volver, navegación, panel de progreso, cierre ni pie. No lleva ningún otro marcado raíz. El núcleo clona la plantilla en el contenedor de la actividad antes de llamar a `montar`. |
| `cabecera.html` | Solo las hojas de estilo propias de la materia, con `<link rel="stylesheet" href="…">`. Sin etiquetas de `<head>`, `<title>`, metadatos ni estilos del núcleo. |
| `materia.json` | Manifiesto nuevo con la lista ordenada de actividades y el color de acento. No existe hoy; se describe abajo. El núcleo lo lee al compilar e incrusta sus datos en la página: no se lista en `entregas[].recursos` ni se sirve como archivo aparte. |
| JS, CSS, imágenes y JSON de datos | Recursos propios de la materia, en su misma carpeta y con rutas relativas. Los JSON de datos se declaran en `entregas[].datos` del catálogo y el núcleo los incrusta al compilar. |

Un `cuerpo.html` puede declarar plantillas estáticas y después sus scripts propios. Una actividad puede aportar solo plantilla, solo JS o ambas cosas:

```html
<template data-actividad="puntuacion">
  <p>Lee las dos frases y elige la puntuación correcta.</p>
  <div data-zona="opciones"></div>
</template>
<script src="actividades.js"></script>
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
| `actividades` | array de objetos | Al menos una. El orden es el de la navegación y la numeración. |
| `actividades[].id` | texto | Único en la materia y estable para siempre: forma parte de los datos de progreso. Si una actividad pasa a evaluar otro concepto, se asigna un id nuevo. |
| `actividades[].titulo` | texto | Etiqueta visible en la lista y en la navegación. |
| `actividades[].tipo` | texto | Sustantivo propio de la materia (`Taller`, `Sala`, `Experimento`, `Lectura`…). Se muestra como etiqueta pequeña y conserva la identidad de la materia; no cambia la navegación, la numeración ni la convención de «✓». |
| `acento` | texto `#rrggbb` | Opcional. Es el único color que puede fijar una materia; el núcleo lo aplica a una propiedad de sus tokens. Si falta, el núcleo usa su color de acento por defecto. |

El núcleo lee `materia.json` al compilar e incrusta su contenido en la página, igual que hace con el catálogo y los puestos. Por eso `materia.json` no se declara en `entregas[].recursos` y no se publica como archivo suelto.

## Qué pone el núcleo

Estas piezas son componentes comunes (T3 y T4). Los nombres son los del contrato; hoy sus funciones están repartidas entre [plantilla.mjs](../scripts/plantilla.mjs), [Materia.astro](../src/layouts/Materia.astro), [cuaderno.js](../comun/cuaderno.js) y el marcado de cada materia.

| Pieza | Qué hace | La materia no debe… |
| --- | --- | --- |
| `CabeceraMateria` | Muestra el recorrido curso / materia / trimestre, el `<h1>` con el nombre de la materia y el contador de progreso. | Escribir su propia cabecera, `<h1>` ni un contador duplicado. |
| `VolverEstanteria` | Ofrece un único control de vuelta a la estantería, con la misma etiqueta («Volver a la estantería») y el mismo aspecto en todas las materias. El «volver» interior al índice de actividades también lo pinta el núcleo. | Añadir enlaces de volver propios ni cambiar la etiqueta por «← Tablet» u otra. |
| `NavActividades` | Se construye desde `materia.json`: lista ordenada, numeración, «✓» cuando la actividad está superada, anterior y siguiente, teclado y foco. | Construir su propia navegación ni inventar otra numeración o marca de progreso. |
| `PanelCuaderno` | Reúne el contador de progreso, guardar, recuperar y borrar en este dispositivo, y el botón de guardar para estudiar sin conexión. | Añadir botones de guardar, recuperar o borrar propios, ni otro panel de progreso. |
| Cierre y pie | Muestran la identificación de la entrega (materia, curso y trimestre), el regreso a la estantería, la autoría, la ayuda, la privacidad y las licencias. | Incluir un cierre, créditos o un pie de página. |
| Tokens visuales | Definen paleta, tipografía (incluida Kalam con `--manuscrita`), botones primario y secundario, radios, anillo de foco y espaciado. | Fijar una paleta global, fuentes, estilos de botón o cambiar el color del foco; solo puede declarar `acento`. |
| `AvisoGiro` | Muestra el aviso de colocar la pantalla en horizontal cuando corresponde. | Incluir su propio aviso de girar el móvil. |
| Accesibilidad mínima | Objetivos interactivos de al menos 24 px, foco visible y contraste suficiente desde los tokens. | Reducir los objetivos por debajo de 24 px o quitar el foco visible. |

## Qué pone la materia

La materia aporta el contenido y la interacción de cada actividad. El núcleo crea un `Retos` con los ids de `materia.json`, un `Progreso` con la entrega actual y el panel de cuaderno; la materia no los sustituye.

La API propuesta es mínima y se apoya en lo que ya existe:

```js
// actividades.js — propuesta, disponible a partir de T4.
// El nombre del objeto global es provisional; T4 lo fija.
Materia.registrar('puntuacion', {
  montar(contenedor, contexto) {
    // El contenedor ya trae el contenido de la plantilla, si la actividad la declara.
    // La materia completa o conecta aquí lo que falta.
    contexto.anunciar('Elige una opción para comprobar la puntuación.')
    // Cuando el estudiante resuelve:
    contexto.guardarEstado({intentos: 1, aciertos: 1})
    contexto.marcarAprobada(true)
  }
})
```

| Miembro | Qué hace | Pieza actual en la que se apoya |
| --- | --- | --- |
| `montar(contenedor, contexto)` | Pinta o completa la actividad dentro del contenedor que entrega el núcleo cuando la actividad se activa o se recupera. Si hay `<template data-actividad="<id>">`, el contenedor ya llega relleno con una copia de la plantilla. | Las funciones `openTopic`, `select` y `abrir` de las materias actuales; el núcleo las sustituye por el montaje por actividad. |
| `contexto.marcarAprobada(aprobada = true)` | Registra si la actividad está superada y actualiza la navegación, el «✓» y el contador. | `Retos.responder(id, ok)`, `Retos.corregir(id, elegida, correcta, conservarAcierto)` y `Retos.has(id)`. |
| `contexto.leerEstado()` y `contexto.guardarEstado(estado)` | Leen y guardan el estado propio de la actividad (por ejemplo, nivel o intentos). El núcleo lo guarda junto al resto del progreso y lo recupera al volver. | `progreso.practica[id]` a través de `Progreso.datos()`, `Progreso.recuperar()` y `Progreso.guardar()`; el adaptador `normalizar` de `compatibilidad` conserva la forma. |
| `contexto.anunciar(texto)` | Comunica un mensaje breve a lectores de pantalla en la región de estado del núcleo. | Los párrafos con `role="status"` y los mensajes de `cuaderno(progreso, abrir, refrescar)` de [cuaderno.js](../comun/cuaderno.js). |
| `contexto.datos(nombre)` | Devuelve el JSON de datos declarado en `entregas[].datos` del catálogo y que el núcleo incrusta al compilar. El nombre es el de la entrada en `datos`. | El bloque `<script type="application/json" id="datos-<nombre>">` que hoy leen las materias directamente. Forma parte de la propuesta para T4. |

El núcleo deriva la clave de almacenamiento con `Progreso`: `caminodeclase:<curso>:<id>:<trimestre>:v2`. La materia nunca escribe en `localStorage` ni conoce esa clave; guardar, recuperar, borrar y el guardado sin conexión pasan por el panel y por `cuaderno()`.

## Reglas técnicas

| Regla | Concreción |
| --- | --- |
| Scripts clásicos | `<script src="…"></script>` sin `type="module"`, sin `import`/`export` y sin `await` de nivel superior. Debe funcionar abierto desde `file://`. |
| Sin red | Prohibidos CDN, fuentes externas, frameworks, analítica, píxeles de seguimiento y cookies. Los recursos propios viven en la carpeta o en el núcleo. |
| Rutas relativas | Todas las rutas son relativas a la carpeta de la entrega. Nada de `/…` ni `http(s)://…` para recursos. La compilación versiona CSS y JS. |
| Imágenes | En WebP; los gráficos pueden ser SVG en línea. Guía razonable: ilustraciones de hasta 1600 px de ancho y 200 KB por archivo; miniaturas de hasta 400 px y 60 KB. Todas necesitan texto alternativo. |
| Idioma y datos | Textos en español neutro, sin voseo. Sin nombres de estudiantes, calificaciones, fotos ni datos personales. |
| Licencias | El contenido original se publica bajo CC BY 4.0 y el código bajo Apache 2.0, según [LICENSE-CONTENT.md](../LICENSE-CONTENT.md) y [LICENSE](../LICENSE). Todo recurso que no sea original registra fuente, autoría, licencia y cambios en [NOTICE](../NOTICE); si se creó con ayuda de IA, se indica. |
| Accesibilidad | Operable con teclado, foco visible desde el núcleo, respeto de `prefers-reduced-motion`, texto alternativo en imágenes y contraste suficiente (WCAG AA: 4,5:1 en texto). Objetivos interactivos de al menos 24 px. |
| Progreso | Los ids de `materia.json` no cambian una vez publicados. El núcleo deriva la clave `caminodeclase:<curso>:<id>:<trimestre>:v2`; la materia no escribe en `localStorage`. La compatibilidad con copias antiguas se declara en el catálogo y la resuelve el núcleo. |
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
      "recursos": ["lengua.css", "actividades.js"]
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
| `entregas[].recursos` | Lista explícita de los archivos públicos de la carpeta (CSS, JS, imágenes, JSON de datos, fuentes). No incluye `materia.json`. |
| `entregas[].datos` | Opcional. Nombres base de los JSON que el núcleo incrusta como `<script type="application/json" id="datos-…">` y expone con `contexto.datos(nombre)` en T4. |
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
| `pared`, `atajo` | Opcionales. Rótulo de pared y acceso directo desde la entrada del aula. |

Si la materia aparecía en `proximas`, el recorrido deja de anunciarla en cuanto existe un puesto con su id o su nombre. No hace falta borrar la entrada.

`npm run build` valida el catálogo y la colocación con [esquemas.mjs](../scripts/esquemas.mjs) y falla con la ruta del campo incoherente. `npm run dev` permite previsualizar antes de publicar.

## Lista de comprobación de una entrega

1. Ejecuta `npm test` y comprueba que pasa la suite, incluidas las pruebas del centro y de las materias.
2. Ejecuta `npm run dev` y abre `/` o directamente `/4-eso/<materia>/<trimestre>/`. Revisa la entrega en escritorio y en móvil.
3. Archivos: `cuerpo.html` solo tiene plantillas `data-actividad` y scripts propios, sin cromo del núcleo; `cabecera.html` solo tiene hojas propias; `materia.json` tiene los ids que monta el JS y no aparece en `entregas[].recursos`; todos los recursos declarados existen y no hay rutas externas.
4. Navegación: el volver a la estantería es el mismo en todas las materias; el volver interior lleva al índice; la lista respeta el orden, la numeración y el «✓»; anterior y siguiente funcionan con teclado y el foco se ve.
5. Progreso: el contador sube al aprobar una actividad; guardar, recuperar y borrar funcionan en este dispositivo; borrar no afecta a otra materia; el botón de guardar sin conexión descarga la entrega.
6. Pantalla: el aviso de girar aparece cuando toca, no hay desbordamiento horizontal, las imágenes tienen texto alternativo, el contraste es suficiente y con movimiento reducido no hay animaciones innecesarias.
7. Consola y red: no hay errores, ni peticiones a otros dominios, ni cookies. Abre la compilación desde `file://` si la prueba lo permite.
8. Licencias: los recursos no originales están registrados en [NOTICE](../NOTICE) con fuente, autoría y licencia, y las imágenes creadas con IA están indicadas.

# Prompt para generar una materia

Copia el bloque siguiente en ChatGPT junto con el contenido de [docs/materias.md](../materias.md). Rellena los campos entre `<>` antes de enviarlo.

---

## Prompt principal

Actúas como autor de contenidos didácticos y desarrollador web. Vas a generar una entrega completa para Camino de Clase, un sitio estático de refuerzo de estudios. Debes cumplir el contrato de [docs/materias.md](../materias.md), que se adjunta a esta conversación; si hay contradicción entre este mensaje y el contrato, prevalece el contrato.

### Datos de la entrega

- Curso: `<curso>`
- Materia: `<materia>`
- Trimestre: `<trimestre>`
- Referencias curriculares: `<referencias curriculares>`
- Actividades: `<lista de actividades con id propuesto, título, tipo, objetivo y si necesita pantalla horizontal>`
- Acento: `<acento #rrggbb o «el del núcleo»>`

### Reglas obligatorias

- Devuelve solo los archivos de `<curso>/<materia>/<trimestre>/`.
- `cuerpo.html` contiene, sin ningún otro marcado raíz, bloques opcionales `<template data-actividad="<id>">…</template>` con el marcado estático de cada actividad y/o un único `<template data-escenario>…</template>` con el marcado libre de la experiencia (su navegación interna incluida), y después las etiquetas `<script src>` propios. No incluyas `<!doctype>`, `<html>`, `<head>`, `<body>`, cabecera, enlace de volver a la estantería, panel de progreso, guardado sin conexión, cierre, créditos ni pie. Una actividad puede aportar solo plantilla, solo JS o ambas cosas.
- `cabecera.html` contiene solo las etiquetas `<link rel="stylesheet" href="…">` de los CSS propios.
- `materia.json` sigue exactamente esta forma: `{"actividades":[{"id":"…","titulo":"…","tipo":"…"}],"acento":"#rrggbb"}`. Los ids son estables y únicos; no los cambies una vez publicados. `tipo` es texto libre de la materia (`Taller`, `Laboratorio`, `Sala`, `Época`…). `apaisado` es opcional por actividad (por defecto `false`): decláralo `true` solo si esa actividad necesita pantalla horizontal para que el núcleo muestre `AvisoGiro`. `acento` es opcional: si lo omites, el núcleo usa su color de acento por defecto. El núcleo lee `materia.json` al compilar y lo incrusta en la página: no lo incluyas en `entregas[].recursos` ni lo plantees como archivo servido aparte.
- Usa solo scripts clásicos (`<script src="…"></script>`), sin ES modules, sin `import`/`export` y sin `await` de nivel superior. Todo debe funcionar desde `file://`.
- No uses red: ni CDN, ni fuentes externas, ni frameworks, ni analítica, ni cookies. Todas las rutas de recursos son relativas a la carpeta de la entrega.
- Las imágenes se entregan como WebP (los gráficos pueden ser SVG en línea). Guía razonable: ilustraciones de hasta 1600 px de ancho y 200 KB; miniaturas de hasta 400 px y 60 KB.
- Escribe en español neutro, sin voseo. No incluyas datos personales, nombres de estudiantes, calificaciones ni fotos.
- No escribas en `localStorage`. El progreso lo gestiona el núcleo. Tu JS arranca la experiencia una sola vez con `Materia.iniciar(escenario, contexto)` y usa solo `contexto.marcarAprobada(idActividad)`, `contexto.leerEstado`, `contexto.guardarEstado`, `contexto.datos(nombre)`, `contexto.anunciar`, `contexto.actividades`, `contexto.plantilla(id)`, `contexto.activar(id)` (opcional) y `contexto.alCambiarProgreso(fn)` (opcional). El escenario ya trae una copia de `<template data-escenario>`, si la declaraste. `contexto.plantilla(id)` devuelve un `DocumentFragment` nuevo y lanza un error si la actividad no declara plantilla; `contexto.datos(nombre)` solo acepta nombres declarados en `entregas[].datos` del catálogo; el estado de `guardarEstado`/`leerEstado` vive en `sessionStorage` (máximo 4 KB; un estado mayor se ignora con un aviso en consola y un JSON ilegible se lee como `null`).
- Los JSON de datos se declaran en `entregas[].datos` del catálogo, se listan también en `entregas[].recursos` (como `banco.json`) y el núcleo los incrusta al compilar; tu JS los pide con `contexto.datos(nombre)` y no los carga por red.
- Diseña libremente la experiencia y su navegación interna dentro del escenario (salas, línea de tiempo, mesas, talleres, laboratorios…), con su propia identidad y estilos ambientales apoyados en los tokens del núcleo. No incluyas nunca el envoltorio: barra de título, volver a la estantería, progreso/guardado, guardado sin conexión, cierre, pie, tokens globales, fuentes ni estilos del envoltorio. Usa el anillo de foco del núcleo y no reestilices el envoltorio; solo puedes declarar `acento` en `materia.json`. `NavActividades` es opcional si quieres una lista numerada sencilla.
- Incluye apuntes de teoría para cada actividad, según «Apuntes de teoría» del contrato, usando el componente común `Apuntes` que carga el núcleo (`comun/apuntes.js` y `comun/apuntes.css`): una hoja de cuaderno con idea, dibujo o tabla con texto alternativo, regla, ejemplo resuelto paso a paso, «¡Ojo!» y «Ahora tú», y un post-it con la clave visible durante la práctica. Aporta solo los datos de cada actividad (`id`, `titulo`, `idea`, `dibujo`, `regla`, `ejemplo`, `pasos`, `ojo`, `ahora`, `nota` y, si hace falta, `rotuloEjemplo`) y píntalos con `Apuntes.colocarHoja(contenedor, pagina)` y `Apuntes.colocarNota(contenedor, pagina)`; no escribas tu propia hoja, post-it, diálogo ni estilos de apuntes. El botón «Ver apuntes» del post-it abre la hoja en el diálogo común sin perder el ejercicio. La letra manuscrita se reserva para el post-it y el ejemplo no puede ser uno de los ejercicios.
- Cumple accesibilidad: teclado, foco visible con el anillo del núcleo, `prefers-reduced-motion`, texto alternativo en imágenes, contraste WCAG AA 4,5:1 y objetivos interactivos de al menos 24 px.
- Si usas algún recurso que no sea original, indícalo al final con fuente, autoría, licencia y cambios.

### Formato de salida

Devuelve un bloque por archivo, con su ruta exacta como título y el contenido completo dentro del bloque:

1. `<curso>/<materia>/<trimestre>/materia.json` (con `apaisado` opcional por actividad y `acento` opcional)
2. `<curso>/<materia>/<trimestre>/cuerpo.html` (plantillas `data-actividad` y/o `data-escenario` opcionales y, al final, los `<script src>` propios)
3. `<curso>/<materia>/<trimestre>/cabecera.html`
4. `<curso>/<materia>/<trimestre>/<archivo>.css` (los que hagan falta)
5. `<curso>/<materia>/<trimestre>/<archivo>.js` (los que hagan falta)
6. `<curso>/<materia>/<trimestre>/<archivo>.json` (solo datos que no sean `materia.json`; se declararán en `entregas[].datos`)

Después de los archivos, añade una lista breve de las imágenes que hay que producir, con nombre de archivo, descripción y uso previsto. No incrustes imágenes en base64 ni generes imágenes. Indica también qué JSON de datos van en `entregas[].datos`, si los hay.

Termina con esta lista de comprobación marcada:

- [ ] `cuerpo.html` solo tiene plantillas opcionales `data-actividad` y/o una plantilla `data-escenario`, y scripts propios, sin envoltorio del núcleo ni `index.html` de origen.
- [ ] `cabecera.html` solo tiene hojas de estilo propias.
- [ ] `materia.json` tiene ids únicos, estables y alineados con el JS, `apaisado` solo en las actividades imposibles en vertical, `acento` opcional y no figura en `entregas[].recursos`.
- [ ] La experiencia y su navegación interna viven dentro del escenario; no se incluye barra de título, volver a la estantería, progreso/guardado, sin conexión, cierre, pie ni tokens globales.
- [ ] No hay módulos ES, red, cookies, CDN, fuentes externas ni frameworks.
- [ ] No se escribe en `localStorage` y solo se usa la API de `Materia.iniciar` y su contexto, incluidos `contexto.datos` y `contexto.plantilla`.
- [ ] Cada actividad tiene apuntes de teoría en el componente común `Apuntes`, con ejemplo resuelto distinto de los ejercicios, post-it visible en la práctica y botón «Ver apuntes» que consulta la hoja sin perder lo hecho.
- [ ] El texto está en español neutro y sin datos personales.
- [ ] Imágenes en WebP con texto alternativo y recursos no originales acreditados.
- [ ] Teclado, foco visible con el anillo del núcleo, contraste y objetivos de 24 px comprobados.
- [ ] Las actividades indican su estado con `marcarAprobada(idActividad)`, anuncian mensajes con `anunciar` y, si alguna declara `apaisado`, indican la actividad activa con `contexto.activar(id)`.

---

## Prompt para convertir una página HTML completa

Usa este bloque cuando ChatGPT ya haya generado una página HTML completa y quieras pasarla al formato del contrato.

---

Convierte la página HTML completa que te adjunto en una entrega conforme a [docs/materias.md](../materias.md) para `<curso>/<materia>/<trimestre>/`.

1. Separa el contenido: quita `<!doctype>`, `<html>`, `<head>`, `<body>`, la barra de título, el enlace de volver a la estantería, el panel de progreso, el guardado sin conexión, el cierre, el pie y los estilos globales. Conserva la experiencia y su navegación interna (salas, pestañas, línea de tiempo, mesas, talleres, laboratorios…): no la elimines.
2. Deja en `cuerpo.html`, sin otro marcado raíz, los bloques `<template data-actividad="<id>">` con el marcado estático de cada actividad y/o una única plantilla `<template data-escenario>` con el marcado libre de la experiencia, y después los `<script src>` propios.
3. Pasa los estilos propios a un CSS de la carpeta y enlázalo desde `cabecera.html` con `<link rel="stylesheet">`. Conserva solo el color de acento como `acento` en `materia.json`; si no hay acento propio, omítelo y el núcleo usará el suyo por defecto. No reestilices el envoltorio ni cambies los tokens globales; usa el anillo de foco del núcleo.
4. Crea `materia.json` con las actividades que ya existen. Conserva sus identificadores de progreso actuales para no perder datos; si una actividad cambia de concepto, asígnale un id nuevo. Marca `apaisado: true` solo en las actividades imposibles en vertical; lo normal es adaptarlas. No lo añadas a `entregas[].recursos`.
5. Adapta el JS a scripts clásicos y a la API `Materia.iniciar(escenario, contexto)`. Recuerda que el escenario ya trae una copia de `<template data-escenario>`, si existe, y que `contexto.plantilla(id)` devuelve un `DocumentFragment` nuevo con la plantilla de una actividad y lanza un error si no la declara. Sustituye cualquier escritura directa en `localStorage` por `contexto.leerEstado`, `contexto.guardarEstado` y `contexto.marcarAprobada(idActividad)`; si la página lee JSON de datos incrustados, decláralos en `entregas[].datos` y usa `contexto.datos(nombre)`. Pasa los apuntes de cada actividad al componente común `Apuntes` y no copies sus estilos ni su diálogo. Conserva los textos didácticos y sus preguntas.
6. Devuelve un bloque por archivo con su ruta exacta: `materia.json` (con `apaisado` opcional por actividad y `acento` opcional), `cuerpo.html`, `cabecera.html`, los CSS, los JS y los JSON de datos. Después, la lista de imágenes en WebP que falten con nombre y descripción.
7. Termina con la misma lista de comprobación del prompt principal.

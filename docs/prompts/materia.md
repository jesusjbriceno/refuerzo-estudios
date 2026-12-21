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
- Actividades: `<lista de actividades con id propuesto, título, tipo y objetivo>`
- Acento: `<acento #rrggbb o «el del núcleo»>`

### Reglas obligatorias

- Devuelve solo los archivos de `<curso>/<materia>/<trimestre>/`.
- `cuerpo.html` contiene, en este orden y sin ningún otro marcado raíz, bloques opcionales `<template data-actividad="<id>">…</template>` con el marcado estático de cada actividad y después las etiquetas `<script src>` propios. No incluyas `<!doctype>`, `<html>`, `<head>`, `<body>`, cabecera, enlace de volver, navegación, panel de progreso, cierre, créditos ni pie. Una actividad puede aportar solo plantilla, solo JS o ambas cosas.
- `cabecera.html` contiene solo las etiquetas `<link rel="stylesheet" href="…">` de los CSS propios.
- `materia.json` sigue exactamente esta forma: `{"actividades":[{"id":"…","titulo":"…","tipo":"…"}],"acento":"#rrggbb"}`. Los ids son estables y únicos; no los cambies una vez publicados. `acento` es opcional: si lo omites, el núcleo usa su color de acento por defecto. El núcleo lee `materia.json` al compilar y lo incrusta en la página: no lo incluyas en `entregas[].recursos` ni lo plantees como archivo servido aparte.
- Usa solo scripts clásicos (`<script src="…"></script>`), sin ES modules, sin `import`/`export` y sin `await` de nivel superior. Todo debe funcionar desde `file://`.
- No uses red: ni CDN, ni fuentes externas, ni frameworks, ni analítica, ni cookies. Todas las rutas de recursos son relativas a la carpeta de la entrega.
- Las imágenes se entregan como WebP (los gráficos pueden ser SVG en línea). Guía razonable: ilustraciones de hasta 1600 px de ancho y 200 KB; miniaturas de hasta 400 px y 60 KB.
- Escribe en español neutro, sin voseo. No incluyas datos personales, nombres de estudiantes, calificaciones ni fotos.
- No escribas en `localStorage`. El progreso lo gestiona el núcleo. Tu JS registra cada actividad con `Materia.registrar(id, {montar(contenedor, contexto)})` y usa solo `contexto.marcarAprobada`, `contexto.leerEstado`, `contexto.guardarEstado`, `contexto.anunciar` y `contexto.datos`. El contenedor que recibe `montar` ya trae una copia de la plantilla de la actividad, si la declaraste.
- Los JSON de datos se declaran en `entregas[].datos` del catálogo y el núcleo los incrusta al compilar; tu JS los pide con `contexto.datos(nombre)` y no los carga por red.
- No incluyas cabecera, navegación, panel de progreso, cierre, pie, tokens globales, fuentes ni estilos de botones o foco: los pinta el núcleo. Solo puedes declarar `acento` en `materia.json`.
- Cumple accesibilidad: teclado, foco visible, `prefers-reduced-motion`, texto alternativo en imágenes, contraste WCAG AA 4,5:1 y objetivos interactivos de al menos 24 px.
- Si usas algún recurso que no sea original, indícalo al final con fuente, autoría, licencia y cambios.

### Formato de salida

Devuelve un bloque por archivo, con su ruta exacta como título y el contenido completo dentro del bloque:

1. `<curso>/<materia>/<trimestre>/materia.json`
2. `<curso>/<materia>/<trimestre>/cuerpo.html` (plantillas `data-actividad` opcionales y, al final, los `<script src>` propios)
3. `<curso>/<materia>/<trimestre>/cabecera.html`
4. `<curso>/<materia>/<trimestre>/<archivo>.css` (los que hagan falta)
5. `<curso>/<materia>/<trimestre>/<archivo>.js` (los que hagan falta)
6. `<curso>/<materia>/<trimestre>/<archivo>.json` (solo datos que no sean `materia.json`; se declararán en `entregas[].datos`)

Después de los archivos, añade una lista breve de las imágenes que hay que producir, con nombre de archivo, descripción y uso previsto. No incrustes imágenes en base64 ni generes imágenes. Indica también qué JSON de datos van en `entregas[].datos`, si los hay.

Termina con esta lista de comprobación marcada:

- [ ] `cuerpo.html` solo tiene plantillas `data-actividad` y scripts propios, sin cromo del núcleo ni `index.html` de origen.
- [ ] `cabecera.html` solo tiene hojas de estilo propias.
- [ ] `materia.json` tiene ids únicos, estables y alineados con el JS, y no figura en `entregas[].recursos`.
- [ ] No hay módulos ES, red, cookies, CDN, fuentes externas ni frameworks.
- [ ] No se escribe en `localStorage` y solo se usa la API de contexto, incluidos `contexto.datos` para los JSON declarados.
- [ ] El texto está en español neutro y sin datos personales.
- [ ] Imágenes en WebP con texto alternativo y recursos no originales acreditados.
- [ ] Teclado, foco visible, contraste y objetivos de 24 px comprobados.
- [ ] Las actividades indican su estado con `marcarAprobada` y anuncian mensajes con `anunciar`.

---

## Prompt para convertir una página HTML completa

Usa este bloque cuando ChatGPT ya haya generado una página HTML completa y quieras pasarla al formato del contrato.

---

Convierte la página HTML completa que te adjunto en una entrega conforme a [docs/materias.md](../materias.md) para `<curso>/<materia>/<trimestre>/`.

1. Separa el contenido: quita `<!doctype>`, `<html>`, `<head>`, `<body>`, la cabecera, el enlace de volver, la navegación, el panel de progreso, el cierre, el pie y los estilos globales.
2. Deja en `cuerpo.html`, en este orden, los bloques `<template data-actividad="<id>">` con el marcado estático de cada actividad y después los `<script src>` propios. No dejes otro marcado raíz.
3. Pasa los estilos propios a un CSS de la carpeta y enlázalo desde `cabecera.html` con `<link rel="stylesheet">`. Conserva solo el color de acento como `acento` en `materia.json`; si no hay acento propio, omítelo y el núcleo usará el suyo por defecto. El resto de tokens lo pone el núcleo.
4. Crea `materia.json` con las actividades que ya existen. Conserva sus identificadores de progreso actuales para no perder datos; si una actividad cambia de concepto, asígnale un id nuevo. No lo añadas a `entregas[].recursos`.
5. Adapta el JS a scripts clásicos y a la API `Materia.registrar(id, {montar(contenedor, contexto)})`. Recuerda que `montar` recibe el contenedor ya relleno con la copia de la plantilla, si existe. Sustituye cualquier escritura directa en `localStorage` por `contexto.leerEstado`, `contexto.guardarEstado` y `contexto.marcarAprobada`; si la página lee JSON de datos incrustados, decláralos en `entregas[].datos` y usa `contexto.datos(nombre)`. Conserva los textos didácticos y sus preguntas.
6. Devuelve un bloque por archivo con su ruta exacta: `materia.json`, `cuerpo.html`, `cabecera.html`, los CSS, los JS y los JSON de datos. Después, la lista de imágenes en WebP que falten con nombre y descripción.
7. Termina con la misma lista de comprobación del prompt principal.

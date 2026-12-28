# Sistema visual de Camino de Clase

Sincronizado desde los estilos reales del repositorio (T3, `odd/tasks/materias-coherencia.md`). No existía `design/system.md` antes de esta sincronización. Solo se registran valores encontrados en las fuentes; cuando una fuente repite o contradice un valor, se indica en «Incoherencias detectadas».

Fuentes leídas:

- `comun/controles.css` (estilos del núcleo: pie, cierre, botón de volver del cierre, guardar sin conexión)
- `recorrido/instituto.css` (aula y estantería)
- `4-eso/fisica/primer-trimestre/manga.css` y `4-eso/fisica/primer-trimestre/cabecera.html` (Física, hoja externa + estilos en línea)
- `4-eso/matematicas-b/primer-trimestre/taller.css` (Matemáticas B)
- `4-eso/biologia/primer-trimestre/bio.css` (Biología y Geología)
- `4-eso/filosofia/primer-trimestre/cafe.css` (Filosofía)
- `comun/movil.css` (aviso de girar)
- `comun/documento.css` (páginas de texto del sitio, como referencia de lectura)
- `scripts/plantilla.mjs` (marcado generado del volver, el cierre y el pie)

## Colores

Propiedades personalizadas declaradas:

| Token | Valor | Uso | Fuente |
| --- | --- | --- | --- |
| `--ink` | `#091435` | Tinta principal, fondos oscuros, bordes y sombras | `recorrido/instituto.css:1`, `4-eso/fisica/primer-trimestre/manga.css:1`, `4-eso/matematicas-b/primer-trimestre/taller.css:2` |
| `--sun` | `#ffda00` | Amarillo sol: acción principal, pines, acentos | `recorrido/instituto.css:1`, `4-eso/fisica/primer-trimestre/manga.css:1`, `4-eso/matematicas-b/primer-trimestre/taller.css:2` |
| `--paper` | `#fff8e4` | Papel crema de los botones del aula | `recorrido/instituto.css:1` |
| `--mint` | `#17dfdc` | Turquesa menta de apoyo, hover y etiquetas | `4-eso/fisica/primer-trimestre/manga.css:1`, `4-eso/matematicas-b/primer-trimestre/taller.css:2` |
| `--papel` | `#fffbed` | Papel del cuaderno de accesos del aula | `recorrido/instituto.css:73` |
| `--color` | `#ffc775` | Color de marca de materia en la estantería (ciclo de seis) | `recorrido/instituto.css:124` |

Variantes del ciclo de marcas de la estantería (`recorrido/instituto.css:125-132`): `#ffa7be`, `#83dfca`, `#bdb2ff`, `#92d8ff`, `#e0ea88`, `#80e1d3`.

Colores literales observados por rol:

| Rol | Valores | Fuente |
| --- | --- | --- |
| Fondo oscuro del aula | `radial-gradient(#253255 1px,transparent 1px) 0 0/6px 6px,#091435` | `recorrido/instituto.css:2` |
| Tinta oscura secundaria | `#091536`, `#101930`, `#112039`, `#122844`, `#142734`, `#17233a`, `#101f29` | `comun/controles.css:37`, `4-eso/filosofia/primer-trimestre/cafe.css:4`, `4-eso/biologia/primer-trimestre/bio.css:10`, `4-eso/fisica/primer-trimestre/cabecera.html:3`, `comun/documento.css:2` |
| Papel crema principal | `#fff8e6`, `#fff9eb`, `#fff9e9`, `#fff9e8`, `#fffef7`, `#fffdf1`, `#fffdfa`, `#f6f2de`, `#f6f5ef`, `#fffaf0` | `4-eso/fisica/primer-trimestre/manga.css:3`, `4-eso/fisica/primer-trimestre/manga.css:5`, `4-eso/matematicas-b/primer-trimestre/taller.css:9`, `4-eso/filosofia/primer-trimestre/cafe.css:4`, `4-eso/biologia/primer-trimestre/bio.css:13`, `4-eso/fisica/primer-trimestre/manga.css:18`, `4-eso/biologia/primer-trimestre/bio.css:2`, `4-eso/fisica/primer-trimestre/cabecera.html:3`, `4-eso/filosofia/primer-trimestre/cafe.css:106` |
| Papel de texto sobre oscuro | `#fff8e6`, `#fff9e8`, `#fffbed`, `#fffaf0` | `4-eso/fisica/primer-trimestre/manga.css:3`, `4-eso/filosofia/primer-trimestre/cafe.css:2`, `recorrido/instituto.css:149`, `4-eso/filosofia/primer-trimestre/cafe.css:106` |
| Amarillo sol / acento cálido | `#ffda00`, `#ffe762`, `#ffda24`, `#ffdf60`, `#ffdf36`, `#ffbf40`, `#ffc457`, `#ffc34e`, `#ffcf48`, `#f1ab27` | `recorrido/instituto.css:1`, `comun/controles.css:40`, `4-eso/filosofia/primer-trimestre/cafe.css:6`, `4-eso/filosofia/primer-trimestre/cafe.css:49`, `4-eso/filosofia/primer-trimestre/cafe.css:74`, `4-eso/fisica/primer-trimestre/cabecera.html:8`, `4-eso/fisica/primer-trimestre/cabecera.html:9`, `4-eso/fisica/primer-trimestre/cabecera.html:14`, `4-eso/biologia/primer-trimestre/bio.css:12` |
| Turquesa / menta | `#17dfdc`, `#09e7de`, `#00d9d4`, `#72ebc3`, `#7ff6cb`, `#9df2d1`, `#82f5ca`, `#88f5db`, `#8ef7df`, `#acf8dc` | `4-eso/fisica/primer-trimestre/manga.css:1`, `recorrido/instituto.css:13`, `recorrido/instituto.css:25`, `4-eso/biologia/primer-trimestre/bio.css:7`, `4-eso/biologia/primer-trimestre/bio.css:23`, `4-eso/biologia/primer-trimestre/bio.css:12`, `4-eso/biologia/primer-trimestre/bio.css:29`, `4-eso/fisica/primer-trimestre/cabecera.html:7`, `4-eso/fisica/primer-trimestre/manga.css:44`, `4-eso/biologia/primer-trimestre/bio.css:15` |
| Fondo de laboratorio / paneles oscuros | `#10233f`, `#0a122d`, `#193946`, `#142734`, `#101730`, `#112238`, `#112442` | `4-eso/biologia/primer-trimestre/bio.css:17`, `4-eso/fisica/primer-trimestre/cabecera.html:5`, `4-eso/fisica/primer-trimestre/cabecera.html:14`, `4-eso/fisica/primer-trimestre/cabecera.html:8`, `4-eso/filosofia/primer-trimestre/cafe.css:3`, `4-eso/filosofia/primer-trimestre/cafe.css:3`, `4-eso/filosofia/primer-trimestre/cafe.css:109` |
| Degradado de fondo con aula ilustrada | `linear-gradient(115deg,#16113466,transparent 58%),url(../../../aulas/aula-anime.jpg) center/cover fixed` (Física) ; `linear-gradient(110deg,#091435ee,#09143577),url(../../../aulas/aula-anime.jpg) center/cover fixed #091435` (Matemáticas) ; `linear-gradient(#10173022,#10173030 30%,#101730df),url(0.jpg) center/cover fixed #112238` (Filosofía) | `4-eso/fisica/primer-trimestre/manga.css:2`, `4-eso/matematicas-b/primer-trimestre/taller.css:3`, `4-eso/filosofia/primer-trimestre/cafe.css:3` |
| Papel pautado del aula (Biología) | `radial-gradient(#18395619 1px,transparent 1px) 0 0/14px 14px,#f6f2de` | `4-eso/biologia/primer-trimestre/bio.css:3` |
| Éxito / acierto | `#aaff87`, `#9df2b9`, `#102e21` | `4-eso/matematicas-b/primer-trimestre/taller.css:39`, `4-eso/filosofia/primer-trimestre/cafe.css:85` |
| Error / aviso | `#ffad98`, `#ffd6c9`, `#6b2619` | `4-eso/matematicas-b/primer-trimestre/taller.css:39`, `4-eso/filosofia/primer-trimestre/cafe.css:86` |
| Foco (rosa en materias) | `#ee507a`, `#fa6690` | `4-eso/matematicas-b/primer-trimestre/taller.css:13`, `4-eso/biologia/primer-trimestre/bio.css:12` |
| Foco (azul en estantería) | `#315cba` | `recorrido/instituto.css:136` |
| Foco (turquesa en Filosofía) | `turquoise` | `4-eso/filosofia/primer-trimestre/cafe.css:7` |
| Foco del núcleo | `#075662` | `comun/controles.css:41`, `comun/controles.css:51` |
| Pie de sitio | fondo `#091435`, texto `#d9e1ef`, enlaces `#fff8e6`, hover/focus `#ffda00` | `comun/controles.css:24`, `comun/controles.css:25`, `comun/controles.css:31`, `comun/controles.css:34` |
| Página de texto | fondo `#101f29`, texto `#fff8e6`, enlace y subtítulo `#ffcb54`, cuerpo `#dfe9ee` | `comun/documento.css:2`, `comun/documento.css:2`, `comun/documento.css:6`, `comun/documento.css:13` |

## Tipografía

| Token / rol | Valor | Uso | Fuente |
| --- | --- | --- | --- |
| `--manuscrita` | `Kalam,cursive` | Cuaderno de accesos, diálogo de apuntes y exámenes | `comun/controles.css:6` |
| `Kalam` | `@font-face` local, `src:url("fuentes/Kalam-Regular.ttf") format("truetype"); font-display:swap` | Fuente manuscrita empaquetada (sin red) | `comun/controles.css:1` |
| Base del aula | `16px system-ui` | Texto general de `recorrido/instituto.css` | `recorrido/instituto.css:2` |
| Base de materias | `16px/1.5 system-ui` (Física), `17px/1.45 system-ui` (Matemáticas y Filosofía), `17px/1.48 system-ui` (Biología) | Texto de actividad | `4-eso/fisica/primer-trimestre/cabecera.html:3`, `4-eso/matematicas-b/primer-trimestre/taller.css:3`, `4-eso/filosofia/primer-trimestre/cafe.css:3`, `4-eso/biologia/primer-trimestre/bio.css:3` |
| Título de materia (Física) | `font-style:italic; font-weight:950; letter-spacing:-.045em` ; botones `font-weight:900; font-style:italic` | `h1`, `h2`, botones, etiquetas | `4-eso/fisica/primer-trimestre/manga.css:5`, `4-eso/fisica/primer-trimestre/manga.css:6` |
| Título de materia (Matemáticas) | `h1`: `clamp(34px,6vw,74px)`, `font-weight:950`, `font-style:italic`, `letter-spacing:-.05em`, `text-shadow:4px 4px var(--ink)` ; `line-height:1.12` | `h1`, `h2`, `small`, `button` | `4-eso/matematicas-b/primer-trimestre/taller.css:5`, `4-eso/matematicas-b/primer-trimestre/taller.css:8` |
| Título de materia (Biología) | `italic 1000 clamp(34px,6vw,74px)/1.14 system-ui`, `letter-spacing:-.05em`, `text-shadow:3px 4px #72ebc3` | `h1` | `4-eso/biologia/primer-trimestre/bio.css:7` |
| Título de materia (Filosofía) | `bold italic clamp(32px,6vw,72px)/1 Georgia`, `letter-spacing:-.04em` ; `h1` con `text-shadow:3px 4px #101930,-2px -2px #101930,0 0 18px #101930` | `h1`, `h2` | `4-eso/filosofia/primer-trimestre/cafe.css:9`, `4-eso/filosofia/primer-trimestre/cafe.css:10` |
| Título en línea de Física | `h1`: `font-size:clamp(35px,5vw,68px); letter-spacing:-.06em; line-height:1` | Estilo previo de la cabecera en línea | `4-eso/fisica/primer-trimestre/cabecera.html:3` |
| Título del núcleo | `a.regreso`: `italic 900 17px/1.45 system-ui` ; `guardar-materia`: `700 15px/1.35 system-ui` | Cierre de materia | `comun/controles.css:38`, `comun/controles.css:47` |
| Títulos del aula | `bold italic clamp(14px,2svh,20px) system-ui` | Botones y pines | `recorrido/instituto.css:10` |
| Texto del cuaderno de apuntes | `21px/30px var(--manuscrita)` (escritorio), `18px` (móvil) ; `line-height` en `--line` | Diálogo de apuntes y exámenes | `4-eso/filosofia/primer-trimestre/cafe.css:38`, `4-eso/filosofia/primer-trimestre/cafe.css:60` |
| Texto del pie | `13px/1.4 system-ui` ; enlaces del pie `font:inherit` | Pie de sitio | `comun/controles.css:24`, `comun/controles.css:32` |
| Texto del cierre | `14px/1.5 system-ui` ; estado `14px/1.4 system-ui` | Cierre de materia | `comun/controles.css:19`, `comun/controles.css:28` |
| Código / pizarra mate | `monospace` (`#math`: `600 15px/1.8 monospace`) ; `Georgia` (`#board` y `#game`) | Paneles de Matemáticas y Física | `4-eso/matematicas-b/primer-trimestre/taller.css:16`, `4-eso/matematicas-b/primer-trimestre/taller.css:20`, `4-eso/fisica/primer-trimestre/cabecera.html:7` |

## Espaciado y medidas

| Token / rol | Valor | Uso | Fuente |
| --- | --- | --- | --- |
| `--key` | `clamp(42px,6.8svh,58px)` | Lado de los pines y del mando de dirección del aula | `recorrido/instituto.css:1` |
| `--fila` | `clamp(46px,15svh,78px)` ; `44px` con el menú abierto ; `40px` en pantallas bajas | Altura de fila del cuaderno de accesos | `recorrido/instituto.css:74`, `recorrido/instituto.css:89`, `recorrido/instituto.css:139` |
| `--borde` | `clamp(54px,11vw,74px)` ; `40px` con el menú abierto | Margen derecho del cuaderno de accesos | `recorrido/instituto.css:75`, `recorrido/instituto.css:89` |
| `--line` | `30px` ; `27px` en móvil | Interlineado pautado del diálogo de apuntes | `4-eso/filosofia/primer-trimestre/cafe.css:34`, `4-eso/filosofia/primer-trimestre/cafe.css:60` |
| `--edge` | `70px` ; `32px` en móvil | Margen del lomo del diálogo | `4-eso/filosofia/primer-trimestre/cafe.css:34`, `4-eso/filosofia/primer-trimestre/cafe.css:60` |
| `--ring` | `26px` ; `19px` en móvil | Paso de las anillas del cuaderno | `4-eso/filosofia/primer-trimestre/cafe.css:39`, `4-eso/filosofia/primer-trimestre/cafe.css:60` |
| Ancho de columna | `min(1120px,94%)` (Biología), `min(1120px,92%)` (cierre), `min(1100px,92%)` (Matemáticas), `min(950px,94%)` (Filosofía), `min(1200px,93%)` (Física en línea) | Contenedores de materia | `4-eso/biologia/primer-trimestre/bio.css:4`, `comun/controles.css:18`, `4-eso/matematicas-b/primer-trimestre/taller.css:62`, `4-eso/filosofia/primer-trimestre/cafe.css:8`, `4-eso/fisica/primer-trimestre/cabecera.html:3` |
| Aire interior de panel | `clamp(12px,3vw,36px)` (Física), `clamp(16px,3vw,32px)` (Matemáticas y Biología), `clamp(18px,3vw,40px)` (Física en línea) | `main`, `article`, `aside` | `4-eso/fisica/primer-trimestre/manga.css:3`, `4-eso/matematicas-b/primer-trimestre/taller.css:12`, `4-eso/biologia/primer-trimestre/bio.css:15`, `4-eso/fisica/primer-trimestre/cabecera.html:9` |
| Aire de cabecera | `21px 0` (Física en línea), `18px 0` (Biología), `18px 4vw` (Filosofía), `12px` en móvil | Cabeceras de materia | `4-eso/fisica/primer-trimestre/cabecera.html:3`, `4-eso/biologia/primer-trimestre/bio.css:8`, `4-eso/filosofia/primer-trimestre/cafe.css:4`, `4-eso/filosofia/primer-trimestre/cafe.css:23` |
| Separación de grupos | `7px`–`12px` en barras y navegación ; `14px`–`25px` en secciones | Navegación, cabeceras, rejillas | `4-eso/fisica/primer-trimestre/cabecera.html:3`, `4-eso/biologia/primer-trimestre/bio.css:6`, `4-eso/filosofia/primer-trimestre/cafe.css:73`, `4-eso/matematicas-b/primer-trimestre/taller.css:13` |
| Relleno de botón | `8px 13px` (Física), `12px` (Matemáticas), `9px 13px` (Biología), `10px 16px` (Filosofía), `8px 14px` (núcleo) | Botones y enlaces de acción | `4-eso/fisica/primer-trimestre/manga.css:5`, `4-eso/matematicas-b/primer-trimestre/taller.css:10`, `4-eso/biologia/primer-trimestre/bio.css:10`, `4-eso/filosofia/primer-trimestre/cafe.css:4`, `comun/controles.css:38` |
| Objetivo mínimo | `min-height:24px; min-width:24px` (núcleo) ; `min-height:46px` (botones de Matemáticas) ; `min-height:42px` (diálogo de Filosofía) ; `min-height:32px` (guardar sin conexión) | Accesibilidad táctil | `comun/controles.css:6`, `comun/controles.css:7`, `4-eso/matematicas-b/primer-trimestre/taller.css:10`, `4-eso/filosofia/primer-trimestre/cafe.css:50`, `comun/controles.css:45` |

## Radios

| Valor | Uso | Fuente |
| --- | --- | --- |
| `0` | Paneles y botones sin redondear: `#progress`, `article`, `.paper`, `#stats div` en Física; botones por defecto en Matemáticas | `4-eso/fisica/primer-trimestre/manga.css:10`, `4-eso/fisica/primer-trimestre/manga.css:18`, `4-eso/fisica/primer-trimestre/manga.css:22` |
| `3px` | Botones, etiquetas y secciones de Física (`header a`, `button`, `.tag`, `#lesson`, `section`, `#quiz`) | `4-eso/fisica/primer-trimestre/manga.css:5`, `4-eso/fisica/primer-trimestre/manga.css:15` |
| `4px` | Botones del cierre del núcleo (`a.regreso`, `.guardar-materia`) ; esquina del panel de Física en línea | `comun/controles.css:37`, `comun/controles.css:46`, `4-eso/fisica/primer-trimestre/cabecera.html:9` |
| `5px` | Teclas y marcas del aula (`kbd`, `#marcas b` con `1px 5px 5px 1px`) | `recorrido/instituto.css:151`, `recorrido/instituto.css:133` |
| `6px` | Etiqueta de volver de Física (`.volver span`), etiquetas del aula, resumen del menú | `4-eso/fisica/primer-trimestre/manga.css:49`, `recorrido/instituto.css:21`, `recorrido/instituto.css:81` |
| `7px` | Celdas y fichas de Biología; escena y cabecera de examen en Filosofía | `4-eso/biologia/primer-trimestre/bio.css:28`, `4-eso/filosofia/primer-trimestre/cafe.css:77`, `4-eso/filosofia/primer-trimestre/cafe.css:109` |
| `8px` | Etiquetas y pines del aula; miniaturas, áreas de texto y selects de Filosofía | `recorrido/instituto.css:21`, `4-eso/filosofia/primer-trimestre/cafe.css:16`, `4-eso/filosofia/primer-trimestre/cafe.css:87`, `4-eso/filosofia/primer-trimestre/cafe.css:111` |
| `9px` | Botones y selects de Biología; icono del aviso de giro | `4-eso/biologia/primer-trimestre/bio.css:10`, `comun/movil.css:7` |
| `10px` | Botones del aula | `recorrido/instituto.css:11` |
| `12px` | Botones, enlaces, diálogos y artículos de Filosofía; teclado del aula; estadísticas de Física en línea | `4-eso/filosofia/primer-trimestre/cafe.css:4`, `4-eso/filosofia/primer-trimestre/cafe.css:36`, `recorrido/instituto.css:149`, `4-eso/fisica/primer-trimestre/cabecera.html:3` |
| `14px` | Fórmulas y panel de progreso de Física en línea | `4-eso/fisica/primer-trimestre/cabecera.html:3`, `4-eso/fisica/primer-trimestre/cabecera.html:14` |
| `15px` | Papel pautado de Física en línea | `4-eso/fisica/primer-trimestre/cabecera.html:11` |
| `18px` | Navegación móvil de Física en línea; panel de examen de Filosofía | `4-eso/fisica/primer-trimestre/cabecera.html:13`, `4-eso/filosofia/primer-trimestre/cafe.css:106` |
| `19px` | Secciones y asides de Biología | `4-eso/biologia/primer-trimestre/bio.css:13` |
| `22px` | Cuestionario de Física en línea; tableta de Filosofía en móvil | `4-eso/fisica/primer-trimestre/cabecera.html:3`, `4-eso/filosofia/primer-trimestre/cafe.css:116` |
| `25px` | Sección de Física en línea | `4-eso/fisica/primer-trimestre/cabecera.html:3` |
| `30px` | Botones de Física en línea (forma de píldora) | `4-eso/fisica/primer-trimestre/cabecera.html:3` |
| `34px` | Tableta de Filosofía | `4-eso/filosofia/primer-trimestre/cafe.css:100` |
| `50%` | Pines, mando circular y puntos de la línea de tiempo | `recorrido/instituto.css:14`, `recorrido/instituto.css:29`, `4-eso/filosofia/primer-trimestre/cafe.css:74` |

## Sombras

| Valor | Uso | Fuente |
| --- | --- | --- |
| `3px 3px var(--ink)` | Botones, etiquetas y cabecera de Física; botones del aula | `4-eso/fisica/primer-trimestre/manga.css:3`, `4-eso/fisica/primer-trimestre/manga.css:5`, `4-eso/fisica/primer-trimestre/manga.css:49`, `recorrido/instituto.css:10` |
| `3px 3px #091536` | Botones del cierre del núcleo | `comun/controles.css:37`, `comun/controles.css:46` |
| `4px 5px var(--ink)` / `4px 5px #101930` | Botones, artículos y asides de Matemáticas; botones, diálogo y artículos de Filosofía | `4-eso/matematicas-b/primer-trimestre/taller.css:9`, `4-eso/filosofia/primer-trimestre/cafe.css:4` |
| `5px 5px var(--ink)` | `#lesson`, `section` y `#quiz` de Física | `4-eso/fisica/primer-trimestre/manga.css:15` |
| `5px 6px` | Secciones y asides de Biología | `4-eso/biologia/primer-trimestre/bio.css:13` |
| `7px 7px var(--ink)` | `main` de Física | `4-eso/fisica/primer-trimestre/manga.css:3` |
| `2px 3px #122844` | Botones y selects de Biología | `4-eso/biologia/primer-trimestre/bio.css:10` |
| `2px 2px #112039` | Botones dentro del diálogo de Filosofía | `4-eso/filosofia/primer-trimestre/cafe.css:49` |
| `0 2px 3px #1a1b3555,inset 0 -2px #0001` | Marcas de materia de la estantería | `recorrido/instituto.css:133` |
| `inset 7px 0 #f1ab27,0 5px 25px #0e292c17` | `#lesson` de Física en línea | `4-eso/fisica/primer-trimestre/cabecera.html:9` |
| `inset 10px 0 13px -10px #7f634d99,0 3px #ebddbe,0 5px #bdae93,0 7px #fffbea,3px 10px var(--ink),3px 12px 10px #08102d66` | Cuaderno de accesos abierto del aula | `recorrido/instituto.css:97` |
| `0 6px 25px #2026440c` | Sección de Física en línea | `4-eso/fisica/primer-trimestre/cabecera.html:3` |
| `0 17px 36px #071021aa` | Tableta de Filosofía | `4-eso/filosofia/primer-trimestre/cafe.css:100` |
| `0 25px 55px #060e21aa` | Diálogo de apuntes de Filosofía | `4-eso/filosofia/primer-trimestre/cafe.css:37` |
| Sin sombra | `#progress button`, pie de sitio, enlaces del pie, menú del aula | `4-eso/fisica/primer-trimestre/manga.css:11`, `comun/controles.css:23`, `comun/controles.css:32`, `recorrido/instituto.css:112` |

## Movimiento

| Valor | Uso | Fuente |
| --- | --- | --- |
| `transition:scale .45s ease,translate .45s ease` | Foto del aula al cambiar de vista | `recorrido/instituto.css:8` |
| `transition:none` en `prefers-reduced-motion:reduce` | Foto del aula | `recorrido/instituto.css:9` |
| `transition:transform .25s` | Barra de equilibrio `.beam` de Matemáticas | `4-eso/matematicas-b/primer-trimestre/taller.css:50` |
| `transition:none` en `prefers-reduced-motion:reduce` | Barra `.beam` | `4-eso/matematicas-b/primer-trimestre/taller.css:52` |
| `animation:appear .24s ease-out` (`from{opacity:.45;transform:translateY(5px)}`) | Vista del laboratorio de Biología, solo bajo `prefers-reduced-motion:no-preference` | `4-eso/biologia/primer-trimestre/bio.css:35` |
| Sin transición ni animación | Resto de las fuentes leídas (botones, menús, diálogos) | `comun/controles.css`, `4-eso/fisica/primer-trimestre/manga.css`, `4-eso/filosofia/primer-trimestre/cafe.css` |

## Componentes

Reglas encontradas que el núcleo ya pinta o debe pintar:

| Componente | Regla observada | Fuente |
| --- | --- | --- |
| `VolverEstanteria` | `plantilla.mjs` inserta `<a class="volver" href="...index.html#<hash>">` dentro del primer `<header>`: con logo, `<span>` con flecha SVG y «Volver a la estantería» más `logo.webp`; sin logo, texto «← Estantería». El núcleo lo prohíbe duplicar en el cuerpo. | `scripts/plantilla.mjs:31`, `scripts/plantilla.mjs:78` |
| `CabeceraMateria` | Cada materia escribe hoy su `<header>`: Física `<small>4.º ESO / Física / 1.er trimestre</small>`; Biología `<strong>4.º ESO · 1.er trimestre</strong><span id="score">`; Matemáticas `<strong id="score">`; Filosofía `<button id="notes">Mi cuaderno</button>`. El layout exige un `<header>` en el cuerpo. | `4-eso/fisica/primer-trimestre/cuerpo.html:3`, `4-eso/biologia/primer-trimestre/cuerpo.html:2`, `4-eso/matematicas-b/primer-trimestre/cuerpo.html:2`, `4-eso/filosofia/primer-trimestre/cuerpo.html:2`, `scripts/plantilla.mjs:77` |
| Cierre (`cierreMateria`) | `<div class="cierre-materia"><p>nombre · curso · periodo</p><a class="regreso">Volver a la estantería</a><button class="guardar-materia" hidden>Guardar para estudiar sin conexión</button><span class="estado-guardado" role="status" aria-live="polite"></span></div>`. Estilo: ancho `min(1120px,92%)`, margen `16px auto 24px`, texto `14px/1.5 system-ui`. | `scripts/plantilla.mjs:37`, `comun/controles.css:17` |
| Pie de sitio (`pieSitio`) | `<footer class="pie-sitio"><small class="credits">© 2026 …</small></footer>` con enlaces a autoría, Ayuda, Privacidad, GitHub, Apache 2.0 y CC BY 4.0; fondo `#091435`, texto `#d9e1ef`, `13px/1.4 system-ui`, padding `6px 12px`. | `scripts/plantilla.mjs:12`, `comun/controles.css:23` |
| Botón de regreso del cierre | `a.regreso`: `display:inline-block`, `padding:8px 14px`, `transform:skew(-6deg)`, borde `2px solid #091536`, radio `4px`, sombra `3px 3px #091536`, fondo `#ffda00`, texto `#091536`, `italic 900 17px/1.45 system-ui`; hover `#ffe762`; foco `outline:3px solid #075662; outline-offset:5px`. | `comun/controles.css:36` |
| Guardar sin conexión del cierre | `button.guardar-materia`: `min-height:32px; min-width:24px`, padding `8px 14px`, `skew(-6deg)`, borde `2px solid #091536`, radio `4px`, sombra `3px 3px #091536`, fondo `#fff8e6`, `700 15px/1.35 system-ui`, hover `#ffe762`, foco igual al regreso, `:disabled{opacity:.7;cursor:progress}`. | `comun/controles.css:44` |
| Enlaces del pie | `min-height:24px; min-width:24px`, `inline-flex`, padding `4px 2px`, color `#fff8e6`, subrayado con `text-underline-offset:3px`, hover/focus `#ffda00`, foco `outline:2px solid currentColor; outline-offset:2px`. | `comun/controles.css:11` |
| Estructura de página de materia | `body.pagina-materia` columna flex, `min-height:100svh`; `.escena-materia` columna flex `flex:1`; estado guardado en bloque `14px/1.4`. | `comun/controles.css:15`, `comun/controles.css:16`, `comun/controles.css:56` |
| `AvisoGiro` | `.giro` oculto por defecto; en `(orientation:portrait) and (max-width:767px), (orientation:portrait) and (pointer:coarse)` oculta el resto del `body` y muestra `.giro` fijo a pantalla completa, fondo `#091435`, texto `#fff8e4`, `18px system-ui`, padding `10vw`; `strong` `bold italic 32px system-ui` en `#ffda00`; icono de móvil `78px × 40px`, borde `4px`, radio `9px`, rotado `-12deg` con `favicon.svg`. Texto: «Gira el móvil» / «Para explorar Camino de Clase, coloca la pantalla en horizontal.». | `comun/movil.css:1`, `comun/movil.css:4`, `comun/movil.css:5`, `comun/movil.css:6`, `comun/movil.css:7` |
| Cuaderno (lógica) | `cuaderno.js` inyecta en `[data-cuaderno]`: `#review` (repasar fallos), `#save` «Guardar en este navegador», `#resume` «Recuperar progreso», `#erase` «Borrar progreso» y `#storage` como `role="status"`. | `comun/cuaderno.js:50`, `comun/cuaderno.js:51` |
| Sin conexión (lógica) | El botón `.guardar-materia` lo controla `sinconexion.js` y arranca `hidden` hasta que el navegador puede guardar la copia. | `scripts/plantilla.mjs:41`, `comun/sinconexion.js` |
| Aula (estantería) | Fondo oscuro con puntos `6px`, botones de papel con borde `3px solid var(--ink)`, radio `10px`, sombra `3px 3px var(--ink)`, tipografía `bold italic system-ui`; hover/focus cambia a `#09e7de`; pines circulares `var(--sun)`. | `recorrido/instituto.css:2`, `recorrido/instituto.css:10`, `recorrido/instituto.css:11`, `recorrido/instituto.css:13`, `recorrido/instituto.css:14` |
| Páginas de texto | Fondo `#101f29`, texto `#fff8e6`, `16px/1.65 system-ui`, enlaces y subtítulos `#ffcb54`, ancho `760px`. | `comun/documento.css` |

## Incoherencias detectadas

Valores en conflicto por rol (entrada para el brief `materia-comun`):

| Rol | Fuente | Valores en conflicto |
| --- | --- | --- |
| Botón primario | `4-eso/fisica/primer-trimestre/manga.css:5` | Fondo `var(--sun)` (`#ffda00`) solo en `header a`, `.experiment`, `#next` y `nav button[aria-pressed=true]`; base `#fff9eb`, borde `2px solid var(--ink)`, radio `3px`, sombra `3px 3px var(--ink)`, `font-weight:900;font-style:italic`; `.experiment` con `skew(-7deg)` |
| Botón primario | `4-eso/fisica/primer-trimestre/cabecera.html:3` | Botón base transparente, borde `1px solid #cbd0d5`, radio `30px`, `font-weight:600;font-size:14px`; pulsado `.go` con fondo `#4637c9`; hover `border-color:#6053ed` (paleta distinta que manga.css, que carga después) |
| Botón primario | `4-eso/matematicas-b/primer-trimestre/taller.css:9` | Base `#fff9e9`, borde `3px solid var(--ink)`, radio por defecto `0`, sombra `4px 5px var(--ink)`, `min-height:46px`; hover/pulsado/`#next` con `var(--sun)`; `nav button` con `skew(-5deg)` |
| Botón primario | `4-eso/biologia/primer-trimestre/bio.css:10` | Base `white`, borde `2px solid #122844`, radio `9px`, sombra `2px 3px #122844`, `font:750 15px system-ui`; hover/pulsado/`#next` con `#ffcf48` y `translateY(-2px)` |
| Botón primario | `4-eso/filosofia/primer-trimestre/cafe.css:4` | Base `#fff9e8`, borde `3px solid #101930`, radio `12px`, sombra `4px 5px #101930`, `padding:10px 16px`; hover/focus/`.gold` con `#ffda24` |
| Botón primario | `comun/controles.css:36` | `.regreso` fondo `#ffda00`, borde `2px solid #091536`, radio `4px`, sombra `3px 3px #091536`, `skew(-6deg)`, `italic 900 17px/1.45 system-ui`; `.guardar-materia` fondo `#fff8e6`, radio `4px`, `700 15px/1.35` |
| Anillo de foco | `comun/controles.css:13` | Enlaces del pie: `outline:2px solid currentColor; outline-offset:2px` |
| Anillo de foco | `comun/controles.css:41` | Cierre (`.regreso`, `.guardar-materia`): `outline:3px solid #075662; outline-offset:5px` |
| Anillo de foco | `recorrido/instituto.css:13`, `recorrido/instituto.css:136` | Botones del aula: sin `outline`, cambio de fondo a `#09e7de`; menú: `outline:2px dashed #315cba; outline-offset:-3px` |
| Anillo de foco | `4-eso/fisica/primer-trimestre/manga.css:12`, `4-eso/fisica/primer-trimestre/cabecera.html:3` | Física: sin `outline` propio; hover/focus con fondo `var(--mint)` `#17dfdc`; en línea, hover con borde `#6053ed` |
| Anillo de foco | `4-eso/matematicas-b/primer-trimestre/taller.css:13` | `outline:4px solid #ee507a` |
| Anillo de foco | `4-eso/biologia/primer-trimestre/bio.css:12` | `outline:4px solid #fa6690` |
| Anillo de foco | `4-eso/filosofia/primer-trimestre/cafe.css:7` | `outline:4px solid turquoise` |
| Radio | `4-eso/fisica/primer-trimestre/manga.css:10`, `4-eso/fisica/primer-trimestre/manga.css:18`, `4-eso/matematicas-b/primer-trimestre/taller.css:9` | `0` en paneles de Física y botones base de Matemáticas |
| Radio | `4-eso/fisica/primer-trimestre/manga.css:5` | `3px` en botones, etiquetas, lecciones, secciones y cuestionario de Física |
| Radio | `comun/controles.css:37`, `comun/controles.css:46` | `4px` en los dos botones del cierre del núcleo |
| Radio | `4-eso/biologia/primer-trimestre/bio.css:10` | `9px` en botones y selects de Biología |
| Radio | `4-eso/filosofia/primer-trimestre/cafe.css:4` | `12px` en botones, enlaces, diálogo y artículos de Filosofía |
| Radio | `4-eso/fisica/primer-trimestre/cabecera.html:3` | `30px` en botones de la cabecera en línea de Física (píldora) |
| Radio | `4-eso/biologia/primer-trimestre/bio.css:13`, `4-eso/filosofia/primer-trimestre/cafe.css:100`, `4-eso/filosofia/primer-trimestre/cafe.css:106` | `19px` en secciones de Biología; `34px` y `18px` en tableta y examen de Filosofía |
| Paleta (tinta) | `recorrido/instituto.css:1`, `comun/controles.css:37`, `4-eso/filosofia/primer-trimestre/cafe.css:4`, `4-eso/biologia/primer-trimestre/bio.css:10`, `4-eso/fisica/primer-trimestre/cabecera.html:3` | `#091435` (aula, Física, Matemáticas), `#091536` (núcleo), `#101930`/`#112039` (Filosofía), `#122844` (Biología), `#17233a`/`#142734` (Física en línea), `#101f29` (documento) |
| Paleta (papel) | `recorrido/instituto.css:1`, `4-eso/fisica/primer-trimestre/manga.css:3`, `4-eso/fisica/primer-trimestre/manga.css:5`, `4-eso/matematicas-b/primer-trimestre/taller.css:9`, `4-eso/filosofia/primer-trimestre/cafe.css:4`, `4-eso/biologia/primer-trimestre/bio.css:13`, `4-eso/fisica/primer-trimestre/cabecera.html:3` | `#fff8e4` (aula), `#fff8e6` (Física), `#fff9eb`/`#fffdf1`/`#fffdfa` (Física), `#fff9e9` (Matemáticas), `#fff9e8` (Filosofía), `#fffef7`/`#f6f2de` (Biología), `#f6f5ef` (Física en línea) |
| Paleta (acento amarillo) | `recorrido/instituto.css:1`, `4-eso/filosofia/primer-trimestre/cafe.css:6`, `4-eso/filosofia/primer-trimestre/cafe.css:49`, `4-eso/fisica/primer-trimestre/cabecera.html:8`, `4-eso/biologia/primer-trimestre/bio.css:12`, `comun/controles.css:40` | `#ffda00`, `#ffe762`, `#ffda24`, `#ffdf60`, `#ffbf40`/`#ffc457`/`#ffc34e`/`#f1ab27`, `#ffcf48` |
| Paleta (acento turquesa) | `4-eso/fisica/primer-trimestre/manga.css:1`, `recorrido/instituto.css:13`, `recorrido/instituto.css:25`, `4-eso/biologia/primer-trimestre/bio.css:7`, `4-eso/biologia/primer-trimestre/bio.css:23`, `4-eso/fisica/primer-trimestre/cabecera.html:7` | `#17dfdc` (`--mint`), `#09e7de`, `#00d9d4`, `#72ebc3`, `#7ff6cb`, `#9df2d1`, `#82f5ca`, `#88f5db` |
| Paleta (dos paletas en Física) | `4-eso/fisica/primer-trimestre/cabecera.html:3`, `4-eso/fisica/primer-trimestre/manga.css:1` | La cabecera en línea usa indigo `#4637c9`/`#5142d6`/`#6053ed`, fondo `#f6f5ef`, paneles verdes `#def6e9`/`#e5f6ef`; `manga.css` usa `--ink:#091435`, `--sun:#ffda00`, `--mint:#17dfdc` y papel `#fff8e6` |
| Fuente de títulos | `4-eso/fisica/primer-trimestre/manga.css:6`, `4-eso/fisica/primer-trimestre/manga.css:5` | `system-ui` itálica, peso `950`, `letter-spacing:-.045em`; botones `900 italic` |
| Fuente de títulos | `4-eso/matematicas-b/primer-trimestre/taller.css:5`, `4-eso/matematicas-b/primer-trimestre/taller.css:8` | `system-ui` itálica, peso `950`, `clamp(34px,6vw,74px)`, `letter-spacing:-.05em`, sombra `4px 4px var(--ink)` |
| Fuente de títulos | `4-eso/biologia/primer-trimestre/bio.css:7` | `italic 1000 clamp(34px,6vw,74px)/1.14 system-ui`, `letter-spacing:-.05em`, sombra `3px 4px #72ebc3` |
| Fuente de títulos | `4-eso/filosofia/primer-trimestre/cafe.css:9` | `bold italic clamp(32px,6vw,72px)/1 Georgia` (serif), sombra triple `#101930` |
| Fuente de títulos | `4-eso/fisica/primer-trimestre/cabecera.html:3` | `system-ui` sin itálica declarada, `clamp(35px,5vw,68px)`, `letter-spacing:-.06em`, `line-height:1` |
| Fuente de títulos | `comun/controles.css:38`, `recorrido/instituto.css:10` | Núcleo: `italic 900 17px/1.45 system-ui`; aula: `bold italic clamp(14px,2svh,20px) system-ui` |
| Fuente manuscrita | `comun/controles.css:6`, `recorrido/instituto.css:77`, `4-eso/filosofia/primer-trimestre/cafe.css:38` | `Kalam,cursive` declarada con `@font-face` local, usada en el menú del aula y en el diálogo de apuntes (no en los títulos de materia) |
| Volver a la estantería | `scripts/plantilla.mjs:31`, `4-eso/matematicas-b/primer-trimestre/taller.css:4`, `4-eso/filosofia/primer-trimestre/cafe.css:4`, `4-eso/fisica/primer-trimestre/manga.css:47` | Un solo generador en el núcleo, pero cada materia lo restiliza: Matemáticas enlace subrayado (`a{font-weight:800}`), Filosofía botón píldora (`a` con radio `12px` y sombra), Física borde sin caja y logo ilustrado (`.volver`), y en la práctica tres formas distintas arriba |
| Cierre | `comun/controles.css:17`, `4-eso/fisica/primer-trimestre/manga.css:57`, `4-eso/fisica/primer-trimestre/manga.css:59` | Física sobrescribe `.cierre-materia p` como bloque oscuro y `a.regreso` como bloque apilado; el resto en línea |
| Progreso y guardado | `comun/cuaderno.js:51`, `4-eso/filosofia/primer-trimestre/cafe.js:21`, `4-eso/fisica/primer-trimestre/cabecera.html:14` | El núcleo inyecta «Guardar en este navegador» / «Recuperar progreso» / «Borrar progreso» en `[data-cuaderno]`; Filosofía usa «Guardar progreso en este dispositivo» / «Borrar progreso guardado» dentro del diálogo; Física tiene su panel `#progress` oscuro; Matemáticas muestra «0 / 6 retos» arriba; dos conceptos de «Guardar» compiten con «Guardar para estudiar sin conexión» (`plantilla.mjs:41`) |
| Navegación de actividades | `4-eso/fisica/primer-trimestre/cuerpo.html:89`, `4-eso/matematicas-b/primer-trimestre/retos.js:79`, `4-eso/biologia/primer-trimestre/laboratorio.js:175`, `4-eso/filosofia/primer-trimestre/ruta.js:29` | Física: pestañas `nombre ✓` o `· Repasar`; Matemáticas: `✓ 1 · Nombre` o `1 · Nombre`; Biología: `✓ Nombre`; Filosofía: línea de tiempo con tarjetas y fechas |
| Aviso de girar | `comun/movil.css`, `4-eso/fisica/primer-trimestre/cuerpo.html:1` | Solo Física incluye `<aside class="giro">`; el resto de materias no |

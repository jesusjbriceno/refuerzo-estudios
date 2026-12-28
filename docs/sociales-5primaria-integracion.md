# Ciencias Sociales de 5.º de Primaria · Primer trimestre

Entrega con la API de la materia (`Materia.iniciar`) para el curso «5.º de Primaria». El contenido está en `5-primaria/sociales/primer-trimestre/` y procede del paquete `SOC5EP-1T-P18.zip` («Los guardianes del tiempo», SHA-256 `6b26fef97df4cd32032e86719876dc605239119fa5ef2f1e5396f768414a9c19`). Las ilustraciones se crearon con ayuda de IA (ChatGPT).

## Actividades y progreso

Hay ocho actividades en `materia.json`, con los identificadores del paquete: `toledo`, `fronteras`, `cordoba`, `reinos`, `villa`, `camino`, `mayrit` y `paradoja`.

| Identificador | Título | Cuándo se aprueba |
| --- | --- | --- |
| `toledo` | El último legado de Roma | Al ordenar los tres hechos, montar la corona y explicar por qué era una ofrenda. |
| `fronteras` | El ascenso de al-Ándalus | Al ordenar las siete etapas y responder las cuatro preguntas de la ceca tras girar la moneda. |
| `cordoba` | Los secretos de Córdoba | Al completar la ingeniería hidráulica y los tres encargos en los talleres. |
| `reinos` | Los reinos del norte | Al superar las dos pruebas de mapas y validar el documento de Granada. |
| `villa` | Un día en la Edad Media | Al resolver la pirámide estamental y el consejo de la villa en Vida cotidiana. |
| `camino` | El camino de las catedrales | Al completar las cinco paradas y la cantería. |
| `mayrit` | El misterio de Mayrit | Al completar los seis sellos y la investigación de la capital. |
| `paradoja` | La paradoja del tiempo | Al superar las tres anomalías y las catorce preguntas del desafío final. |

Solo los siete viajes cuentan como reliquias de la torre; el desafío final es el cierre y la aprobación número ocho. Las actividades internas `canteria` y `mayrit-investigacion` no se publican en `materia.json` y no llegan al cuaderno del núcleo. El estado propio de la materia guarda los estados de cada actividad, la fecha del telar y los identificadores resueltos en `sessionStorage`, con un tamaño muy inferior al límite de 4 KB.

El cuaderno del núcleo guarda, recupera y borra el progreso de las ocho actividades. La materia escucha `alCambiarProgreso` y lee `contexto.aprobadas()`: la torre muestra justo los viajes que cuenta el cuaderno. Un viaje que deja de contar empieza de cero y se puede volver a ganar sin recargar; los que están a medias se conservan. Borrar con algún viaje aprobado lo vacía todo; sin ninguno aprobado, lo que esté a medias dura hasta cerrar la pestaña.

## Apuntes

`teoria.js` reúne una hoja por actividad para el componente común `Apuntes` (`ApuntesSociales5`): idea, dibujo o tabla, regla, ejemplo resuelto, «¡Ojo!», «Ahora tú» y nota del post-it. Cada uno de los ocho diálogos muestra un botón «Apuntes» que abre la hoja común por encima del diálogo abierto y un post-it en el flujo, sin tapar el ejercicio. Al cerrar la hoja, el foco vuelve al botón y la actividad conserva su estado.

## Cambios sobre el paquete

1. Se añaden `teoria.js`, `montaje.js` y `soc5.css`, y se adapta el montaje a `Materia.iniciar(escenario, contexto)`. Los scripts conservan el orden del paquete, se envuelven en un espacio común (`Soc5`) para no dejar globales sueltos y no se publica ningún archivo de trabajo, guía, solucionario, demo ni página de prueba.
2. Las 13 imágenes JPG se convierten a WebP con `sharp` (ancho máximo 1600 px y en torno a 200 KB) y todas las imágenes se publican como archivos sueltos `soc5-*.webp` en la raíz de la entrega. Se actualizan todas las referencias, incluidas las rutas de reserva, el fondo de la torre y los nombres dinámicos.
3. Los diálogos se montan dentro de `.escenario`, no en `body`. El foco de teclado lo pinta el núcleo: las hojas de la materia no definen `:focus`, `:focus-visible` ni reinicios de `outline`. Al cerrar un diálogo, el foco vuelve a un control útil de la torre.
4. Se elimina el modo de prueba y sus textos y botones («DEMO», «Probar el final sin guardar» y el aviso de duración de la demo). La zona «Repaso» de la torre funciona como repaso libre de las siete preguntas, sin sumar reliquias ni guardar estado.
5. La ceca de `fronteras.js` ya no da por vista la cara inicial de la moneda: hay que girarla de verdad para ver las dos caras antes de responder.
6. En vertical, la torre conserva la ilustración arriba y ofrece los siete viajes y las zonas en una lista con controles de al menos 44 px, sin desbordamiento horizontal. Se revisan los contrastes de los textos auxiliares y se respeta `prefers-reduced-motion`.
7. El puesto se sitúa en la estantería de 5.º de Primaria, sobre el globo terráqueo (`pin` `[44, 11]`, acción `sociales5p`), y la estantería pasa a llamarse «Estantería · Lengua, Matemáticas y Sociales». El enlace `#sociales-5primaria` lleva a la estantería. El acento es `#9fd8ff`, un color claro distinto del de las demás materias.

## Pruebas

- `node --test tests/camino-de-clase/sociales-5primaria.test.mjs` comprueba las ocho actividades, los apuntes completos, los recursos publicados, las imágenes WebP, la ausencia de red, almacenamiento propio, modo de prueba o archivos de trabajo, y el banco de 14 preguntas del desafío final.
- `node tests/camino-de-clase/sociales-5primaria.cjs` recorre los siete viajes, la ceca, los apuntes, el desafío final, el estado, el borrado y el acceso desde la estantería a 1366×768, 390×844 y 360×740: sin errores de página, sin peticiones externas ni `localStorage`, con objetivos de al menos 24 px y sin desbordes horizontales.

Pendiente: revisión docente de la correspondencia curricular y pruebas en dispositivos físicos.

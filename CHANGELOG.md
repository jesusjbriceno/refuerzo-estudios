# Historial de Camino de Clase

## [No publicado]

- `npm run importar-studio` avisa de las imágenes que pesan más de 500 KB o no son horizontales, y las importa igualmente.

## [0.14.0] - 2026-12-29

- Nueva guía `docs/crear-un-centro.md`: del fork a la publicación, con la referencia de los campos del recorrido, las imágenes, la integración continua, Docker y la privacidad. La Ayuda, el README y los prompts la enlazan, y se corrigen las instrucciones que pedían editar Camino de Clase.
- `npm run importar-studio -- <escenario.json> --centro <id>` convierte un recorrido exportado de Invisible Engine Studio en `navegacion.json` y una imagen por vista. No sobrescribe archivos, rechaza lo que no puede convertir y avisa de lo que omite.
- **Si ya tienes un fork,** añade `descripcion` e `imagenes` (`portada` y `materia`) a su `centro.json`: son obligatorios y sin ellos no se compila.
- Los textos y las imágenes propios de un centro salen de sus datos y no del núcleo: `centro.json` añade `descripcion` e `imagenes` (obligatorios), `ayuda` y `privacidad` (opcionales), y cada materia del catálogo puede llevar su texto `ayuda`, con título y orden propios (`ayudaTitulo`, `ayudaOrden`). La ayuda lista las materias del catálogo y el aviso sobre los bloqueos en días de partido solo aparece si el centro lo activa. La atribución «Basado en Camino de Clase» se mantiene.
- Las pruebas propias de este centro pasan a `tests/camino-de-clase/`; `npm test`, la integración continua y la imagen Docker aceptan otro centro con `CENTRO`.
- El ejemplo de `docs/prompts/centro.md` incluye su materia y se compila tal cual. Si falta un archivo que nombran los datos del centro, la compilación enumera todos los que faltan y dónde se declaran.
- Las pruebas del núcleo ya no dependen de las vistas ni de la redirección de Camino de Clase, y admiten `?v=` en los fondos de las aulas.
- La licencia de contenidos, los avisos y los README explican el uso de inteligencia artificial en todo el proyecto, y la autoría aparece con el nombre completo en la licencia, los avisos, los README y los créditos de la galería.
- La ayuda y la privacidad usan los nombres actuales de los botones del cuaderno.

## [0.13.0] - 2026-12-28

- Nueva página «Arte de Camino de Clase», enlazada desde el pie: 127 ilustraciones del instituto y de las materias, por curso y asignatura, con su autoría y un visor que se maneja con teclado. Se puede guardar para verla sin conexión y funciona en el ZIP. Si una ilustración no carga, el visor lo explica y permite reintentarlo. Cada centro describe la suya en `centros/<id>/arte.json`, que es opcional.
- Colección de prompts para crear un centro propio en `docs/prompts/`: centro y plano, ilustraciones, materia y auditoría.
- La raíz del repositorio queda reservada a la configuración, las licencias y la marca. El recorrido pasa a `recorrido/`, los fondos de las aulas a `aulas/`, el modelo de Blender y `mapa.py` a `modelo/`, y las guías de esquema y despliegue a `docs/`. Se retiran cinco ficheros sin uso. Las direcciones de las páginas no cambian; sí las de esas imágenes, hojas y scripts, que se actualizan solas.

## [0.12.0] - 2026-12-28

- Nueva materia: Ciencias Sociales de 5.º de Primaria (primer trimestre), «Los guardianes del tiempo». Siete viajes por la Edad Media (Toledo, al-Ándalus, Córdoba, los reinos del norte, la villa, el Camino de Santiago y Mayrit) reúnen siete reliquias en una torre y un desafío final de 14 preguntas. Cada actividad tiene sus apuntes con el componente común `Apuntes` y la torre ofrece un repaso libre. Se abre desde la estantería de 5.º de Primaria, sobre el globo terráqueo, o con `#sociales-5primaria`. Las ilustraciones se crearon con ayuda de IA (ChatGPT).
- La torre de Ciencias Sociales se usa entera en vertical desde 360 px: la ilustración queda arriba y los siete viajes y las zonas, en una lista con controles de 44 px. La ceca exige girar la moneda para ver las dos caras, y el foco de teclado y los apuntes comunes se comportan como en el resto de materias.
- Al responder casi a la vez en dos pestañas de la misma materia, el progreso guardado conserva los dos aciertos. Antes, a veces una pestaña sobrescribía lo que acababa de guardar la otra o recuperaba un progreso recién borrado.
- `contexto.aprobadas()` en la API de materias: devuelve las actividades superadas según el cuaderno, para que una materia pueda reflejar lo recuperado o borrado.

## [0.11.0] - 2026-12-25

- Las 33 actividades de 4.º ESO tienen apuntes completos: la idea, un dibujo o tabla, la regla, un ejemplo resuelto paso a paso, un error frecuente y qué hacer en la actividad. En Filosofía, el ejemplo es un argumento analizado. Una nota adhesiva queda a la vista mientras se practica y su botón «Ver apuntes» abre la hoja sin perder el ejercicio ni contar como pista.
- Los apuntes son un componente común (`comun/apuntes.js`) disponible para todas las materias.
- En 4.º ESO, con el móvil en vertical, los botones y deslizadores son más grandes, los textos de los dibujos se leen y «Hilos de significado» ya no parte palabras.
- El sitio se usa con el móvil en vertical o en horizontal, sin avisos que obliguen a girarlo. En vertical, el recorrido muestra la escena entera arriba y, debajo, el lugar y los botones para avanzar, girar y retroceder. En Física de 4.º ESO, la escena queda a la vista mientras se mueven los controles.
- Las vistas del pasillo mirando a Secundaria enseñan lo mismo desde cualquier parada: desde Primaria se ven al fondo la salida al patio y el pasillo de Bachillerato, y el cartel colgado indica «← PATIO» y «BACHILLERATO →» (también en el modelo de Blender). El mural de Bachillerato es siempre el de Ciencias. En el vestíbulo, la salida al patio ya no tiene una barandilla atravesada.
- En sentido contrario, el reverso del cartel de Secundaria y el cartel de Primaria indican «← BACHILLERATO» y «PATIO →». La puerta que sigue a la de 2.º ESO vuelve a ser la de 3.º, y el mural de Primaria visto desde el patio es el del mar. En la parada de 1.º ESO, la flecha al patio señala la salida abierta y no una ventana.
- El modo sin conexión guarda por separado cada versión de las vistas del recorrido, para no mostrar una antigua justo después de publicar. Quien ya tuviera el sitio guardado aún puede ver una vista antigua la primera vez que entre tras esta actualización.

## [0.10.0] - 2026-12-25

- Nueva materia: Lengua de 5.º de Primaria (primer trimestre), «La biblioteca de los mundos perdidos». Tres libros reúnen tres lecturas y 18 talleres de vocabulario, gramática, ortografía, comunicación y escritura, con una hoja de apuntes por actividad. La biblioteca añade espacios de repaso, un diccionario y una cámara secreta que no suman al progreso. Se abre desde la estantería de Lengua del aula de 5.º o con `#lengua-5primaria`.
- El pie de todas las páginas muestra el número de versión publicado, tomado de `VERSION`. En el móvil, la pestaña «Cuaderno» ya no tapa el final del pie de las materias.
- La hoja de ruta incluye la corrección de las incoherencias visuales del recorrido y la galería «Arte de Camino de Clase».

## [0.9.1] - 2026-12-24

- Matemáticas deja de estar en 1.º ESO y se traslada a 2.º ESO: la carpeta, el catálogo, la URL y el aula pasan a 2.º; la puerta de 1.º ESO del patio vuelve a estar cerrada y la de 2.º ESO entra en su aula.
- El traslado conserva el progreso guardado y los enlaces compartidos: la clave antigua `caminodeclase:1-eso:matematicas:primer-trimestre:v2` se recupera y se guarda en la clave nueva de 2.º ESO, `#matematicas-1eso` aterriza en la estantería de 2.º, `#aula1` en su aula y Nginx redirige las URL antiguas de `/1-eso/matematicas/primer-trimestre/` a `/2-eso/matematicas/primer-trimestre/`.
- En el aula de 2.º ESO se reutiliza la pared frontal y en las paredes laterales cambian tres estanterías: «Física y Química», «Tecnología» y «Valores Cívicos» sustituyen a «Biología y Geología», «Computación» y «Música», editadas con la misma ayuda de IA (Codex, OpenAI) que las ilustraciones anteriores.

## [0.9.0] - 2026-12-24

- Se abre el pasillo de Primaria: desde el vestíbulo se avanza una parada por curso, de 1.º a 5.º, con el mismo ritmo que en Secundaria. La barrera «SUELO MOJADO» desaparece de las cuatro vistas de acceso y del modelo de Blender. Las puertas de 1.º a 4.º siguen cerradas y 6.º se anuncia como «Próximamente».
- Aula propia de 5.º de Primaria, con la estantería de Matemáticas en la pared del frente y las demás áreas del curso dibujadas y sin acceso. El enlace `#aula5p` lleva al aula y `#matematicas-5primaria`, a la estantería.
- Nueva materia: Matemáticas de 5.º de Primaria (primer trimestre), «El archipiélago», con seis islas y un barco de repaso: 41 talleres sobre numeración, operaciones, potencias, divisibilidad, geometría y decimales. Cada isla tiene su hoja de apuntes y una misión final con tres variantes. La isla se aprueba al completar su misión sin pistas ni soluciones; el barco, con al menos 10 de 12 aciertos en el simulacro.

## [0.8.0] - 2026-12-23

- Aula propia de 1.º ESO: la puerta «1º» del patio (nodo `uno`, rumbo 90) deja de estar bloqueada y entra en el aula nueva, con la pared frontal de las estanterías de Lengua, Matemáticas e Inglés, la pared este (Geografía e Historia, Biología y Geología y Computación) y la oeste (Plástica, Música y Educación Física), dibujadas con IA y publicadas en WebP (`NOTICE`). «Salir del aula» vuelve al pasillo. Las materias sin lección se muestran sin pin y las paredes laterales sin acceso.
- El puesto de Matemáticas de 1.º ESO pasa de la puerta a la estantería del aula nueva: el acceso queda en dos clics (aproximación y «Repaso de Matemáticas») como en 4.º, el fragmento `#matematicas-1eso` aterriza en la estantería y desaparece el bloqueo «Aula cerrada».
- El núcleo del recorrido admite varias salas: la pared frontal de cada aula es el rumbo opuesto a la salida de su entrada que comunica con el pasillo, las materias de pared, los atajos y las reservas de estantería se limitan a la sala de su puesto y el cuaderno enlaza cada curso con el alias de su aula. El aula de 4.º se comporta igual y sus 48 poses anteriores no cambian salvo la puerta de 1.º.
- Nueva materia: Matemáticas de 1.º ESO (primer trimestre), tema «La fábrica de números», con nueve máquinas en tres salas: el ascensor infinito, las fichas de signos, la máquina de signos, desactivar la bomba (orden de las operaciones), el detector de divisibilidad, la criba de Eratóstenes, el árbol de factores y los problemas de paquetes y engranajes. Es la primera materia del curso nuevo «1.º de ESO» y la primera con escenario libre sin plantillas de actividad: el componente `cdc-sala-enteros` monta la experiencia y un adaptador propio conecta los eventos `cdc-intento` con el progreso (`Materia.iniciar`). Sus seis ilustraciones son imágenes WebP creadas con IA (`NOTICE`).
- El adaptador aplica la regla de dominio: una máquina se supera con tres retos `(nivel:índice)` distintos acertados sin pista; Fichas y Criba, con su único reto, y la máquina de signos puntúa al acertar la fase de magnitud. Un acierto con pista no cuenta y el marcador lo explica; los fallos no se marcan y un acierto conseguido nunca se pierde. Recuperar o borrar el progreso pone los recuentos parciales a cero y la sala guardada vuelve tras recargar.
- Matemáticas de 1.º ESO incorpora el tema 3, «Potencias y raíces»: siete estaciones en la central de energía. Con él queda completo el primer trimestre, sin la evaluación final.
- Matemáticas de 1.º ESO incorpora el tema 2, «Fracciones y decimales»: diez estaciones en el obrador, el taller de geometría y el mercado. Un selector permite cambiar de tema sin perder el reto en curso.
- Cada máquina de Matemáticas de 1.º ESO tiene sus apuntes: una hoja de cuaderno con la idea, un dibujo o tabla, la regla y un ejemplo resuelto, y un post-it con la clave durante la práctica. El contrato de materias incluye los apuntes como norma para las entregas nuevas.
- La compilación añade la prueba de navegador de la materia a la CI, junto a la de Lengua, y las pruebas fijas amplían sus listas de materias, acentos y retos.

## [0.7.0] - 2026-12-22

- El cartel de Secundaria cuelga en la cabecera del pasillo, visible desde el vestíbulo y al girar a la izquierda tras entrar desde el patio.
- Se han redibujado once vistas a partir de las cámaras de Blender con el estilo de Secundaria. Las vistas de aproximación y del patio muestran los pasillos de Primaria y Bachillerato tras sus barreras. Se han ajustado las primeras puertas y los rodapiés del modelo de Blender.
- El modelo editable del instituto (`instituto.blend`, generado con `mapa.py`) incluye las alas de Primaria (seis aulas: El mar, El bosque, Los planetas, Los inventos, El arte y La música) y de Bachillerato (Ciencias y Humanidades), con diez cámaras de revisión. Los accesos siguen cerrados en el vestíbulo y el recorrido de la web no cambia.
- En el cruce del vestíbulo se puede asomarse a las alas cerradas: el pin «Asomarse a Primaria» (sur) y «Asomarse a Bachillerato» (este), sobre cada barrera, abre la ilustración del pasillo (`Vista-primaria-180.webp` y `Vista-bachillerato-90.webp`) solo para mirar, con «Próximamente» y «Volver al vestíbulo» al mismo rumbo. Los nodos `primaria` y `bachillerato` no dan paso a aulas ni continúan el paseo, y ambas ilustraciones entran en la distribución y en el inventario sin conexión.

## [0.6.0] - 2026-12-22

- Nueva materia: Lengua de 4.º ESO (primera evaluación), con cuatro salas propias: «Nueve plumas» (firmas literarias con los retratos de los autores), la carta en cuatro corrientes, el taller de palabras y los hilos de significado. Es la primera materia que usa la API `Materia.iniciar` y se alcanza desde la estantería del aula, junto a Física y Matemáticas B, con un clic de aproximación y otro de acceso. Sus textos y retratos son recreaciones originales hechas con ayuda de IA (`NOTICE`).
- Todas las materias comparten un anillo de foco de teclado visible (3 px en el color de foco, con halo claro), que solo aparece al navegar con el teclado. Física, que solo tenía el foco del navegador, gana un foco visible.
- «Repasar fallos» cierra la hoja del cuaderno: el foco queda en la actividad si la materia lo lleva allí (Física, en la pregunta que se repasa) y, si no, vuelve a la pestaña. Cuando el guardado automático se detiene, la pestaña «Cuaderno N/M» lo indica con «· sin guardar» y un punto, y el aviso se anuncia a los lectores de pantalla.
- La API de materia añade `contexto.alCambiarProgreso(fn)`, que avisa a la materia cuando se pulsa Recuperar, Borrar o «Repasar fallos», y `contexto.activar(id)`, que indica al aviso de girar el móvil la actividad en curso. Un aviso que falla no interrumpe el cuaderno.
- El contrato de materia aclara que los JSON de datos también se listan en los recursos de la entrega, y una prueba lo exige.
- Las pruebas comprueban el foco en todas las materias, la sala de Lengua a tres tamaños contra la distribución, las referencias `srcset` y los ids repetidos en las plantillas.

- El acceso desde el aula es uniforme: el pin de cada materia lleva en un clic a su primer plano y el botón «Repaso de <materia>» de ese primer plano abre la materia. Filosofía gana un primer plano propio (`filosofia`, al oeste de la entrada) y `#filosofia` aterriza en él; Biología y Filosofía declaran su `atajo` de pared en la entrada y la compilación exige un primer plano accesible desde la entrada y `atajo` en las materias de pared.
- El núcleo estrena la API `Materia.iniciar(escenario, contexto)` en `comun/materia.js`: si una materia la define, la página clona `<template data-escenario>` en `.escenario`, construye `contexto` con `actividades`, `datos(nombre)`, `plantilla(id)`, `marcarAprobada(id, aprobada)`, `anunciar(texto)`, `leerEstado()` y `guardarEstado(dato)`, y crea `Retos`, `Progreso` y la hoja del cuaderno desde `materia.json` sin código de la materia. El estado propio de la experiencia vive en `sessionStorage` con la clave `caminodeclase:<curso>:<id>:<trimestre>:estado`, admite hasta 4 KB (los estados mayores se ignoran con un aviso en consola) y los datos ilegibles se leen como `null`. Las cuatro materias actuales no definen `Materia.iniciar` y conservan sus scripts sin cambios.
- El cuerpo de una materia admite plantillas `<template data-actividad>` y una única `<template data-escenario>` además de sus scripts, sin envoltorio del núcleo. La compilación rechaza plantillas `data-actividad` cuyo id no exista en `materia.json` y más de una plantilla `data-escenario`; el núcleo añade la región de anuncios `#anuncios-materia` (`role="status"`, `aria-live="polite"`).
- Las cuatro materias comparten el envoltorio «Marco de cuaderno»: cabecera en una línea con el recorrido y «Volver a la estantería» idéntico arriba y en el cierre, marco fino con la experiencia dentro de `.escena-materia`, pestaña lateral «Cuaderno N/M» con su hoja accesible (`<dialog>`, foco y Escape) y pie sin cambios. `comun/controles.css` define los tokens comunes (`--ink`, `--papel`, `--sol`, `--mint`, `--foco`, radio de 4 px, base de botón, títulos en `system-ui` itálica 950 y teñido por `--acento`); las hojas de las materias dejan de pisar el envoltorio y sus focos.
- `materia.json` declara las actividades de cada entrega (ids estables, títulos, tipos, `apaisado` y `acento`), se valida con `esquemaMateria` en `scripts/esquemas.mjs` y se incrusta en la página sin entrar en `entregas[].recursos`. El `AvisoGiro` del núcleo sustituye al de Física y solo aparece con actividades `apaisado`; Biología usa el acento `#83dfca` y Matemáticas B `#ffa7be`.
- La interfaz de progreso se unifica en la hoja del núcleo para las cuatro materias con las etiquetas «Guardar mi progreso», «Recuperar», «Borrar» y «Llevarme la materia para estudiar sin conexión»: se retiran el panel `#progress` de Física, los marcadores de cabecera de Matemáticas y Biología, el `[data-cuaderno]` de sus cuerpos y los botones de guardado del diálogo de apuntes de Filosofía (que conserva su cuaderno y su recuperación automática). Filosofía deja de reescribir el volver del núcleo y su experiencia estrena un control interno «← Volver a la línea del tiempo». Las claves y los valores guardados en `localStorage` no cambian.
- La portada, la privacidad y las páginas de error se compilan con Astro: `src/pages/index.astro`, `src/pages/privacidad/index.astro`, `src/pages/[codigo].astro` y `src/layouts/Error.astro`. `scripts/distribuir.mjs` solo copia y versiona recursos y genera `sw.js`; `scripts/plantilla.mjs` deja de refrescar páginas y la plantilla de privacidad pasa a `scripts/privacidad.mjs`. El cuerpo de las materias se llama `cuerpo.html` (las URL publicadas siguen terminando en `index.html`) y `npm run dev` prepara `.compilado` y sirve el sitio con Astro.
- Las páginas de cada materia se compilan con Astro: `4-eso/<materia>/<trimestre>/cuerpo.html` guarda solo el cuerpo HTML y `cabecera.html` sus estilos propios; `src/layouts/Materia.astro` y `src/pages/[...materia]/index.astro` añaden metadatos, scripts comunes, enlace de volver, cierre y pie con las mismas URL, hashes y `data-entrega`. `scripts/distribuir.mjs` deja de copiar y rellenar los marcadores de las materias.
- La fuente Kalam y su licencia `OFL.txt` pasan al núcleo en `comun/fuentes/`; `comun/controles.css` apunta allí, Filosofía deja de declararlas en el catálogo y `NOTICE` recoge la ruta nueva.
- El catálogo académico (`catalogo.json`) y los puestos espaciales (`interacciones.json`) se separan del núcleo: `comun/materias.js` solo deriva entregas, hashes, hrefs, periodos, `cursoNombre` y el orden de la estantería (`orden` en lugar de `centro`), y ambos datos se incrustan en las páginas para funcionar desde `file://`. `comun/compatibilidad.js` usa adaptadores genéricos (`indices`, `lista` y `niveles`) definidos por la entrada `compatibilidad` del catálogo. Se conservan las URL, los fragmentos y las claves de progreso.
- El recorrido lee el plano del centro incrustado en `index.html`: el motor, las salas y sus fondos, las salidas con sus etiquetas y retrocesos, las zonas, los pines y las próximas salen de `centros/<id>/` al compilar. `comun/aula.js` deja de guardar geometría y se retira del núcleo; las vistas y fondos de la distribución también se derivan del plano.
- Corregido: la estantería con rumbo 90, 180 o 270 se muestra como una pose interior normal, sin lanzar el error de `show()` al no haber materia en esa vista.
- La identidad del centro vive en `centros/camino-de-clase/centro.json` y en general en `centros/<id>/centro.json`. La variable `CENTRO` elige el centro al compilar (`camino-de-clase` por defecto); un identificador inválido o un centro inexistente detienen la compilación con un error claro.
- Los datos de cada centro se separan en `centros/<id>/navegacion.json`, `interacciones.json` y `catalogo.json`, equivalentes al recorrido y al registro actuales. [scripts/esquemas.mjs](scripts/esquemas.mjs) los valida junto con `centro.json` y los planes didácticos; `npm run build` rechaza datos inválidos o incoherentes con un mensaje en español que indica la ruta.

## [0.5.0] - 2026-12-20

- El recorrido, el cuaderno de accesos, la distribución y la CI consultan el mismo registro de materias.
- Las páginas comparten metadatos, enlace de regreso, créditos y gestión de retos.
- Matemáticas B y Biología incorporan guardado local opcional y repaso de fallos. Matemáticas conserva además niveles y talleres del desafío.
- Física y Filosofía recuperan el progreso anterior. Los resultados nuevos usan identificadores estables por materia.
- Las partidas ilegibles se sustituyen con confirmación. Las pestañas combinan avances y respetan el borrado.
- El registro admite más trimestres y separa el mapa del aula y la compatibilidad con partidas antiguas.
- Las plantillas se validan en conjunto antes de escribir. Git normaliza los finales de línea de los archivos de texto.
- El desafío cuenta los talleres completados por identificador. Física bloquea las opciones tras acertar. Se amplían los controles táctiles y se corrige el retroceso lateral.
- Las pruebas de navegador cubren migraciones desde las versiones 0.1.0 y 0.4.0 y recorridos con actividades reordenadas.
- `centro.json` define la identidad del centro virtual. La plantilla genera el pie y los metadatos de cada materia a partir de ese archivo.
- Los forks muestran un enlace «Basado en Camino de Clase» al repositorio original. El sitio original no lo muestra. El pie enlaza la autoría, la ayuda, la privacidad, el repositorio y las dos licencias.
- Nueva página de ayuda con el recorrido, cómo estudiar, los contenidos y la referencia curricular, el progreso, la creación de un centro propio y las licencias. El aviso curricular sale del cierre de las materias y se traslada a la ayuda.
- La plantilla exporta `pagina` y `paginas`. La distribución incluye la ayuda y la hoja compartida `comun/documento.css` con identificadores de contenido.
- La integración continua comprueba la ruta `/ayuda/` y la prueba de navegador espera seis enlaces en el pie.
- Las páginas de error son genéricas: ya no enlazan un aula de curso concreto, ofrecen la ayuda y toman el nombre del sitio de `centro.json`.
- Una prueba de caracterización fija el recorrido actual (inicio, enlaces directos y las 36 poses con su zona, botones y pines) antes de separar los centros y migrar a Astro.
- La compilación da un paso incremental a Astro: `package.json` con Astro fijado, `scripts/distribuir.mjs --salida .compilado` alimenta el `publicDir` y `src/pages/ayuda/index.astro` se compila con su layout. `scripts/relativizar.mjs` reescribe las URL `/_astro/` para que la distribución siga funcionando desde `file://`; CI y Docker usan `npm ci && npm run build`.
- La ayuda explica los bloqueos de Cloudflare que aplican las operadoras durante los partidos de LaLiga, cómo comprobarlos y cómo seguir estudiando con el ZIP sin conexión, enlazado desde `centro.json`.
- El sitio se puede usar sin conexión tras visitarlo: un service worker guarda el recorrido y lo visitado, y el botón «Guardar para estudiar sin conexión» de cada materia descarga la materia completa. Si la red falla o tarda más de unos segundos, se abre la copia guardada; en `file://` el ZIP sigue igual. La política de privacidad y la ayuda explican la copia local.

## [0.4.0] - 2026-12-19

- Biología y Geología incorpora ocho actividades interactivas de biología.
- Filosofía estrena línea del tiempo, café, cuaderno y examen con rúbrica. El ZIP incluye los datos para estudiar sin conexión.
- El aula da acceso a cuatro materias. La integración continua prueba las cuatro sobre la distribución.
- Se ajustan los experimentos de movimiento y Ruffini y las explicaciones de fermentación, deleciones y herencia ligada al X.

## [0.3.0] - 2026-12-18

- Matemáticas B de 4.º de ESO, primer trimestre, accesible desde el aula, la estantería y el cuaderno.
- Seis talleres con teoría breve, ejemplos resueltos, ejercicios por niveles, pistas y desafío final.
- Práctica de Ruffini, potencias y radicales, fracciones algebraicas, ecuaciones, logaritmos e interés compuesto.
- Pruebas de navegación, consulta de teoría sin perder la respuesta y recorrido del desafío en móvil.

## [0.2.0] - 2026-12-17

- Camino de Clase estrena identidad y dominio caminodeclase.es.
- Recorrido desde el patio con giros, 24 vistas ilustradas, cruceta y ayuda de teclado.
- Cuaderno por curso, materia y periodo, regreso a la estantería y navegación móvil horizontal.
- Guardado opcional, recuperación y borrado del progreso de Física.
- Política de privacidad en pestaña independiente, generada con los datos de cada instalación.

## [0.1.0] - 2026-12-17

Primera versión pública.

### Aula y aprendizaje

- Nuevo [logotipo de Camino de Clase](docs/marca/camino-de-clase.png) y dominio [caminodeclase.es](https://caminodeclase.es/).
- Recorrido ilustrado desde el pasillo hasta la carpeta de Física de 4.º de ESO.
- Siete salas con ejemplos, simulación y reto. Cámara lenta, avance por pasos y repaso de errores en el navegador.
- Créditos del proyecto y licencias diferenciadas para código y materiales.
- Movimiento muestra la distancia acumulada, el tiempo y la velocidad instantánea junto al resumen final.

### Mantenimiento

- Guías en español e inglés, demostración reproducible, plantillas para docentes y pruebas de catálogo, navegación y física.
- Preparación de distribución estática y borradores de release por etiqueta.

### Límites conocidos

- La interfaz y las lecciones están en español. La correspondencia curricular sigue sin verificar.
- El catálogo experimental aún no genera las páginas. El progreso depende del orden de las salas.

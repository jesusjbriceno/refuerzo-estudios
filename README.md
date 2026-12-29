<p align="center"><a href="https://caminodeclase.es/"><img src="logo.webp" width="480" alt="Camino de Clase"></a></p>

# Camino de Clase

[**caminodeclase.es**](https://caminodeclase.es/)

[English](README.en.md) · [Demostración paso a paso](docs/demo.md) · [Hoja de ruta](ROADMAP.md) · [Historial](CHANGELOG.md)

**Software libre y gratuito para aprender experimentando.** Un docente puede proyectar una simulación y pedir una predicción antes de mover el primer control. Un estudiante puede llevarse una copia y repetir la actividad en casa sin conexión. Queremos que la falta de equipamiento o de una cuenta en una plataforma educativa sea una barrera menos para practicar.

**Un centro virtual de refuerzo de estudios.** Hoy incluye el primer trimestre de Lengua, Matemáticas y Ciencias Sociales de 5.º de Primaria y de varias materias de 2.º y 4.º de ESO, y está pensado para crecer con más cursos y materias. Elige una materia desde el aula o desde Accesos. La [Ayuda](src/pages/ayuda/index.astro) reúne las instrucciones, los contenidos y cómo crear tu propio centro a partir de un fork.

- [Lengua de 5.º de Primaria](5-primaria/lengua/primer-trimestre/cuerpo.html) es una biblioteca con tres libros: tres lecturas y 18 talleres con apuntes sobre vocabulario, gramática, ortografía, comunicación y escritura.
- [Matemáticas de 5.º de Primaria](5-primaria/matematicas/primer-trimestre/cuerpo.html) es un archipiélago con seis islas y un barco: 41 talleres, apuntes y misiones finales sobre numeración, operaciones, potencias, divisibilidad, geometría y decimales.
- [Ciencias Sociales de 5.º de Primaria](5-primaria/sociales/primer-trimestre/cuerpo.html) es «Los guardianes del tiempo»: siete viajes por la Edad Media con sus reliquias, la ceca, los apuntes, un desafío final de 14 preguntas y un repaso libre en la torre.
- [Matemáticas de 2.º ESO](2-eso/matematicas/primer-trimestre/cuerpo.html) reúne tres temas con apuntes y práctica: nueve máquinas de números enteros, diez estaciones de fracciones y decimales y siete de potencias y raíces. Se llega por la puerta del aula de 2.º ESO, en el pasillo de Secundaria.
- [Física](4-eso/fisica/primer-trimestre/cuerpo.html) propone siete experimentos con predicciones, ejemplos y retos.
- [Matemáticas B](4-eso/matematicas-b/primer-trimestre/cuerpo.html) ofrece seis talleres, práctica por niveles y un desafío final.
- [Biología y Geología](4-eso/biologia/primer-trimestre/cuerpo.html) reúne ocho actividades de biología, desde la célula hasta la biotecnología.
- [Filosofía](4-eso/filosofia/primer-trimestre/cuerpo.html) combina una línea del tiempo, diálogos y un simulacro de 50 minutos con rúbrica.

![Pasillo de Camino de Clase con la puerta amarilla de 4.º de ESO al fondo](docs/img/pasillo.jpg)

El sitio funciona en el navegador con HTML, CSS, JavaScript y SVG. Puedes usarlo sin cuenta y sin instalar dependencias.

[Empezar](#empezar) · [Crear tu centro](docs/crear-un-centro.md) · [Laboratorios](#laboratorios) · [Desarrollo](#desarrollo) · [Pruebas](#pruebas) · [Docker](#docker) · [Contribuir](#contribuir)

## Empezar

Descarga y descomprime el repositorio o clónalo con Git.

```sh
git clone https://github.com/jesusjbriceno/refuerzo-estudios.git
cd refuerzo-estudios
```

Usa ↑ y ↓ para desplazarte y ← y → para girar 90°. Empiezas en la puerta del patio. Pulsa ↑ para entrar en Secundaria y ← para mirar hacia 4.º. [Modelo de Blender](modelo/instituto.blend) · [Guía del recorrido](docs/demo.md) · [Privacidad del despliegue](docs/privacidad.md)

La galería [Arte de Camino de Clase](https://caminodeclase.es/arte/) reúne las ilustraciones por curso y asignatura. La página de [Ayuda](src/pages/ayuda/index.astro) explica el recorrido, cómo estudiar, el progreso y cómo montar tu propio centro virtual.

Para estudiar sin conexión, descomprime el ZIP de la distribución y abre su index.html. Las páginas de las materias ya no se abren directamente desde sus fuentes: se compilan con Astro (ver [Desarrollo](#desarrollo)). Conserva la estructura de carpetas para que se carguen los recursos. Puedes pulsar **Accesos → 4.º de ESO → Física → Primer trimestre** para saltarte el recorrido. En móvil puedes usarlo en vertical o en horizontal. Desde la lección, **Volver a la estantería** recupera la carpeta de Física.

Para probar el guardado con un origen estable y ver el aviso local, compila con Node 24 y sirve únicamente `dist` con Python 3. Copia `.env.example` a `.env.prod` y completa los datos de privacidad; después ejecuta desde la raíz:

```sh
npm ci
npm run build
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

La compilación crea `dist` y `.compilado` (ambos ignorados por Git).

En Windows también puedes usar `py -m http.server 8000 --bind 127.0.0.1 --directory dist`. Abre el [instituto](http://127.0.0.1:8000/) o entra directamente en [Física del primer trimestre](http://127.0.0.1:8000/4-eso/fisica/primer-trimestre/). Detén el servidor con `Ctrl+C`.

El servidor de desarrollo debe exponer únicamente los archivos de dist. Resérvalo para pruebas locales.

### Cómo estudiar

1. Pulsa los puntos del escenario o usa **↑** para avanzar y **↓** para retroceder. En el aula, elige la estantería de Física y abre la carpeta amarilla.
2. Selecciona un tema, lee el ejemplo y pulsa **Experimentar**. Antes de mover un control, intenta predecir el resultado.
3. Cambia una variable cada vez. **Cámara lenta** reduce la velocidad a un cuarto. **Paso** pausa la reproducción y avanza 1/30 de segundo de animación. **Reiniciar** recupera los valores iniciales de la sala.
4. Responde al reto y lee la explicación. **Repasar fallos** aparece cuando hay respuestas incorrectas pendientes.

## Laboratorios

![Simulación orbital en el navegador con los controles de altura y masa](docs/img/orbita.jpg)

| Tema | Experimento que puedes hacer |
| --- | --- |
| Órbitas | Sube el satélite de 400 a 6000 km y compara la rapidez y el periodo. |
| Movimiento | Frena desde 72 km/h con una aceleración de −4 m/s². ¿Por qué el área bajo la gráfica equivale a 50 m? |
| Caída libre | Suelta la esfera desde 45 m y compara los tiempos con la gravedad terrestre y lunar. |
| Fuerzas | Ajusta el empuje hasta compensar el rozamiento. Observa qué ocurre con la rapidez. |
| Polea | Iguala las masas y comprueba qué sucede con la tensión cuando la aceleración es cero. |
| Muelle | Mantén la elongación en 8 cm y averigua qué rigidez exige una fuerza de 20 N. |
| Giro | Compara el borde y el punto medio del radio al duplicar las revoluciones por minuto. |

Las simulaciones usan modelos ideales. Algunas escalas de espacio y tiempo se adaptan a la pantalla. Para los cálculos, utiliza las magnitudes y unidades indicadas en el laboratorio. El [plan de Física](4-eso/fisica/plan.json) recoge como referencia la Comunidad de Madrid y el curso 2026–2027. La correspondencia con el currículo oficial está pendiente de verificación. La [Ayuda](src/pages/ayuda/index.astro#contenidos) detalla la referencia curricular de cada materia.

### Progreso y privacidad

En Física, Matemáticas B y Biología y Geología, pulsa **Guardar mi progreso** para activar el guardado en la página. Al volver, pulsa **Recuperar**. Se conservan el último tema y los resultados de los retos. **Repasar fallos** lleva a un reto pendiente de corrección. Matemáticas también guarda los niveles superados y los talleres completados del desafío. Al reanudar, el ejercicio se genera de nuevo.

En Filosofía activa el guardado desde **Mi cuaderno**. Las actividades completadas se recuperan automáticamente al volver. Las respuestas del simulacro y los textos libres son temporales.

El navegador guarda además una copia de las páginas y archivos que visitas para abrirlos sin conexión. En cada materia, **Llevarme la materia para estudiar sin conexión** descarga la materia completa; si la red falla o tarda unos segundos, la web abre lo guardado. Esa copia es local, no se envía a ningún servidor y puedes borrarla desde los datos del sitio en tu navegador.

**Borrar** solo afecta a la materia abierta. La versión 0.5.0 reconoce los datos de Física y Filosofía de la 0.4.0 en el mismo perfil y origen. Si alternas entre versiones, la 0.5.0 da prioridad a su propia copia (v2). Los avances hechos después con la 0.4.0 en la copia antigua (v1) no se incorporan automáticamente.

Si una copia está dañada, **Guardar** te permite sustituirla tras pedir confirmación. Cancelar la conserva. Cuando dos pestañas guardan el mismo tema, se combinan los cambios por actividad. Si borras el progreso, el guardado se detiene en las demás pestañas. Evita abrir varias copias del ZIP desde carpetas distintas si quieres conservar el mismo progreso.

- Quienes compartan perfil de navegador y origen compartirán el progreso. Cambiar de dominio, protocolo o puerto crea un espacio de almacenamiento distinto.
- El avance no se sincroniza entre dispositivos. Con archivos locales o almacenamiento bloqueado, la persistencia puede variar según el navegador.
- La aplicación no solicita datos personales ni envía las respuestas a un servidor. El servidor de alojamiento puede registrar las peticiones HTTP.
- Las soluciones están en el código que recibe el navegador. Los retos sirven para practicar y autoevaluarse.

## Desarrollo

[Arquitectura y extensibilidad](docs/arquitectura.md) · [Versionado y releases](docs/releases.md) · [Seguridad](SECURITY.md)

La compilación es incremental con Astro. `node scripts/distribuir.mjs --salida .compilado` copia y versiona los recursos y genera `sw.js`; Astro usa `.compilado` como `publicDir` y compila `src/`: la portada, la ayuda, la privacidad, los errores y cada materia con `src/layouts/Materia.astro` desde `src/pages/[...materia]/index.astro`; `node scripts/relativizar.mjs dist` reescribe las URL `/_astro/` de Astro a rutas relativas para que el ZIP funcione desde `file://`. Cada materia guarda su cuerpo en `4-eso/<materia>/<trimestre>/cuerpo.html` y su head propio en `cabecera.html`, sin marcadores ni cromo del centro; ninguna guarda un `index.html` de origen. `npm run dev` genera `.compilado` con datos de privacidad y arranca `astro dev` sirviendo `/`, `/ayuda/`, `/privacidad/` y las materias (consulta [la arquitectura](docs/arquitectura.md#compilación-con-astro-en-transición)). [docs/esquema.md](docs/esquema.md) describe la propuesta completa con Astro y MDX.

Para crear tu propio centro virtual, sigue [Crear un centro desde cero](docs/crear-un-centro.md): haz un fork, crea `centros/<id>/` y compila con `CENTRO=<id>`. No edites `centros/camino-de-clase/`, que las pruebas usan como referencia. El recorrido, el motor, las plantillas, el progreso y el empaquetado son el núcleo común; [docs/arquitectura.md](docs/arquitectura.md) separa el núcleo de lo que personaliza cada centro. La [colección de prompts](docs/prompts/README.md) ayuda a generar con IA el plano, las ilustraciones y las materias, y a auditar el resultado. Los cuatro archivos JSON que describen un centro (`centro`, `navegacion`, `interacciones` y `catalogo`) y su validación al compilar se explican en [Datos de un centro](docs/arquitectura.md#datos-de-un-centro).

En Camino de Clase, para añadir una materia o cambiar su curso, trimestre, recursos y compatibilidad edita [centros/camino-de-clase/catalogo.json](centros/camino-de-clase/catalogo.json); para su puesto en el aula (nodo, rumbo, pin, acción y orden de la estantería) edita [centros/camino-de-clase/interacciones.json](centros/camino-de-clase/interacciones.json). [comun/materias.js](comun/materias.js) solo deriva el registro y no se toca. El contrato de una materia (archivos, manifiesto propuesto, qué pone el núcleo y cómo generarla con ChatGPT) está en [docs/materias.md](docs/materias.md).

| Archivo | Responsabilidad |
| --- | --- |
| [src/pages/index.astro](src/pages/index.astro) e [recorrido/instituto.css](recorrido/instituto.css) | Portada y recorrido: escenarios, puntos interactivos, transiciones y acceso al aula. |
| [recorrido/motor.js](recorrido/motor.js) | Valida el escenario con `preparar`, resuelve movimientos con `resolver` y elige las vistas con `seleccionar`. |
| [Física · cuerpo.html](4-eso/fisica/primer-trimestre/cuerpo.html) | Cuerpo HTML de la página de Física, con las salas en `rooms`, los cálculos, la animación, los controles, los retos y el progreso. El layout `Materia.astro` añade la cabecera, el volver, los créditos y el pie. |
| [lecciones.js](4-eso/fisica/primer-trimestre/lecciones.js) | Explicaciones, ejemplos resueltos y propuestas de experimentación. |
| [arte.js](4-eso/fisica/primer-trimestre/arte.js) y [manga.css](4-eso/fisica/primer-trimestre/manga.css) | Fondos WebP, objetos SVG y presentación del cuaderno y el laboratorio. |
| [scripts/catalogo.mjs](scripts/catalogo.mjs) y [tests/plan.ejemplo.json](tests/plan.ejemplo.json) | Prototipo de agrupación de temas por periodos y entregas. |
| [centros/camino-de-clase/centro.json](centros/camino-de-clase/centro.json) | Identidad del centro virtual: nombre, dirección web, año, autoría, repositorio, descripción, imágenes y textos opcionales de ayuda y privacidad. Un fork crea el suyo en `centros/<id>/`. |
| [centros/camino-de-clase/catalogo.json](centros/camino-de-clase/catalogo.json) e [interacciones.json](centros/camino-de-clase/interacciones.json) | Catálogo académico (cursos, periodos, materias, entregas y compatibilidad) y puestos espaciales (nodo, rumbo, pin, acción y orden de la estantería). |
| [scripts/plantilla.mjs](scripts/plantilla.mjs) | Lee `centros/<id>/centro.json` (por defecto `camino-de-clase`) y genera el pie y las piezas de las materias; las páginas de Astro reutilizan sus piezas. En un fork añade el enlace al proyecto original. |
| [src/layouts/Materia.astro](src/layouts/Materia.astro) y [src/pages/[...materia]/index.astro](src/pages/[...materia]/index.astro) | Layout y ruta dinámica de cada entrega: metadatos, scripts y estilos con hash, `#catalogo`, `#puestos`, volver, cierre y pie alrededor del cuerpo HTML de la materia. |
| [src/pages/ayuda/index.astro](src/pages/ayuda/index.astro) y [src/layouts/Documento.astro](src/layouts/Documento.astro) | Ayuda e información: recorrido, estudio, contenidos y referencia curricular, progreso, creación de tu propio centro y licencias. |
| [src/pages/privacidad/index.astro](src/pages/privacidad/index.astro) y [scripts/privacidad.mjs](scripts/privacidad.mjs) | Política de privacidad con los datos de `.env.prod` o del entorno; la compilación falla si faltan. |
| [src/pages/[codigo].astro](src/pages/[codigo].astro) y [src/layouts/Error.astro](src/layouts/Error.astro) | Diez páginas de error genéricas con enlaces absolutos para Nginx. |
| [modelo/mapa.py](modelo/mapa.py) | Genera el modelo de Blender y sus cámaras de referencia. El recorrido usa las ilustraciones WebP de `vistas/` y el aula ilustrada en JPG. |

### Editar una lección o añadir una sala

1. En `lecciones.js`, localiza la entrada de `lessons`. Cada ejemplo separa sus pasos con `|`.
2. En `rooms`, usa los mismos identificadores que en `lessons`. Cada entrada contiene identificador, número de escena, nombre, pregunta inicial, descripción, controles, función de cálculo, reto, opciones, índice de la respuesta correcta desde cero y explicación.
3. Define cada control como `[nombre, unidad, mínimo, máximo, valorInicial, paso]`. La función de cálculo recibe los valores en ese orden y devuelve las magnitudes, la fórmula, la explicación y una función que dibuja el instante pedido.
4. Si añades una sala, incluye `escena-N.webp` junto a la página y completa `escenario(i)` en `arte.js`. Los índices empiezan en cero. Declara el recurso en `centros/<id>/catalogo.json` y, si cambia su puesto en el aula, en `centros/<id>/interacciones.json`; no edites `comun/materias.js`.
5. Conserva el identificador de cada reto al reordenar salas. Si cambia su significado, usa uno nuevo. Consulta [cómo ampliar el catálogo](docs/arquitectura.md).

El catálogo reúne las entregas con `publicada: true`, elimina repeticiones y comprueba que los temas estén disponibles. **Cambiar el plan JSON no modifica el menú ni restringe el acceso a los archivos.** La página actual enlaza los contenidos directamente. Deja los borradores privados fuera del repositorio y de la imagen publicada.

## Pruebas

Con Node.js 24, ejecuta desde la raíz:

```sh
npm ci
npm test
```

`npm test` ejecuta las pruebas del núcleo (`tests/`) y las del centro elegido con `CENTRO` (`tests/<id>/`, por defecto `tests/camino-de-clase/`).

La suite comprueba catálogo, navegación, enlaces, créditos, diálogos y banco de examen. La [prueba en Chrome](tests/camino-de-clase/navegador.cjs) recorre las siete salas, comprueba los resultados iniciales y los extremos de los controles y verifica el repaso y el borrado. También abre el café y el examen sin conexión, y compara el plano, los enlaces directos y lo que muestra cada posición del recorrido con [una referencia](tests/camino-de-clase/recorrido.esperado.json). La [prueba de Biología](tests/camino-de-clase/biologia.cjs) recorre las ocho actividades en dos tamaños de pantalla. La [prueba sin conexión](tests/camino-de-clase/sinconexion.cjs) sirve `dist` en local, guarda Física, simula una red caída o colgada y comprueba que lo visitado y lo guardado siguen abriéndose sin conexión. Consulta [cómo ejecutarla y actualizar las capturas](CONTRIBUTING.md). El [flujo de integración](.github/workflows/ci.yml) instala dependencias, compila con `npm ci && npm run build`, añade la comprobación de la imagen Docker y prepara un ZIP del sitio. La prueba de navegador también abre la ayuda desde `file://` y comprueba sus estilos y enlaces.

Antes de enviar cambios:

- [ ] Recorre el instituto en ambos sentidos y prueba el acceso directo a Física.
- [ ] Comprueba las siete salas en escritorio y móvil. Mueve los controles a ambos extremos y revisa que no aparezcan valores inválidos.
- [ ] Verifica la frenada del ejemplo anterior. El coche debe detenerse a los **5 s** tras recorrer **50 m**.
- [ ] Prueba pausa, paso, cámara lenta y reinicio. Comprueba el foco con el teclado y el inicio en pausa con movimiento reducido.
- [ ] Falla un reto, guarda, recarga, recupera el progreso, repásalo, acierta y borra el progreso. Usa un perfil de prueba para conservar tus resultados habituales.

## Docker

Consulta la [guía de despliegue](docs/despliegue.md) para conocer el proceso de construcción y las comprobaciones del servicio.

Con Docker y Compose v2, ejecuta desde la raíz:

```sh
docker compose --env-file .env.prod up --build -d
docker compose ps
```

Para publicar otro centro, añade `CENTRO=<id>` a `.env.prod`; sin esa variable se compila Camino de Clase.

Abre [Camino de Clase en el puerto 3014](http://localhost:3014/) y comprueba que [la ruta de salud](http://localhost:3014/salud) devuelve `ok`. Para detener el servicio, ejecuta `docker compose down`.

El [archivo Compose](docker-compose.yml) publica el puerto 80 de Nginx en el 3014 del host. El mapeo predeterminado puede admitir conexiones desde otras máquinas. Para limitarlo al equipo local, usa `127.0.0.1:3014:80` en `ports`.

El [Dockerfile](Dockerfile) prepara los archivos estáticos con `npm ci && npm run build` y [Nginx](deploy/nginx.conf) los sirve. Los datos de privacidad llegan como argumentos de construcción. Revisa el contenido de la imagen antes de publicarla. La distribución estática incluye los archivos declarados en [el script de empaquetado](scripts/distribuir.mjs) y las páginas compiladas por Astro.

## Contribuir

**¿Das clase?** [Propón una actividad](https://github.com/jesusjbriceno/refuerzo-estudios/issues/new?template=contenido.md) aunque no programes. Nos interesa la pregunta que plantearías, el error que suele aparecer y cómo comprobar el resultado. También puedes adaptar una experiencia a otra asignatura o curso.

**¿Desarrollas o diseñas?** Elige una [prioridad abierta](ROADMAP.md), consulta la [guía de colaboración](CONTRIBUTING.md) y revisa el [código de conducta](CODE_OF_CONDUCT.md).

Para informar de un error, indica la sala, los valores de los controles, el resultado esperado y el observado. Si afecta a la presentación, añade navegador, tamaño de pantalla y una captura sin datos personales.

Para proponer cambios, explica el objetivo didáctico, incluye un ejemplo verificable y detalla las pruebas realizadas. En recursos visuales, documenta su procedencia y los permisos de uso. Evita incluir datos de estudiantes, credenciales o información interna de infraestructura.

## Licencias y atribución

Puedes crear un fork, modificar el proyecto y distribuir tu versión, incluso con fines comerciales. Al compartirla, conserva la referencia al proyecto original según la licencia de cada parte.

| Material | Licencia | Al redistribuir |
| --- | --- | --- |
| Código de la web, simuladores, herramientas y configuración | [Apache 2.0](LICENSE) | Incluye la licencia, marca los archivos modificados y conserva los avisos aplicables de [NOTICE](NOTICE) según la sección 4. |
| Lecciones, ejercicios, soluciones e ilustraciones | [CC BY 4.0](LICENSE-CONTENT.md) | Reconoce la autoría, enlaza a la fuente cuando sea razonablemente posible, indica la licencia y señala los cambios. |

El arte y la definición de las actividades se han generado con inteligencia artificial, bajo la dirección del autor; consulta [el uso de IA](LICENSE-CONTENT.md#uso-de-inteligencia-artificial).

**Crédito sugerido**

> [Camino de Clase — Refuerzo Estudios](https://github.com/jesusjbriceno/refuerzo-estudios) · © 2026 Jesús J. Briceño Moya. Código bajo [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0) y contenidos bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

En archivos que combinan código y material didáctico, cada licencia se aplica a su parte. Consulta el [alcance y ejemplo de atribución](LICENSE-CONTENT.md) antes de adaptar una lección.

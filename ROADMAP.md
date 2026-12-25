# Hoja de ruta pública

La 0.5.0 comparte el registro de materias, las plantillas, el progreso y el motor de retos. Cada asignatura mantiene su propia experiencia.

| Prioridad | Trabajo | Cómo saber si está terminado |
| --- | --- | --- |
| Publicación | Comprobar cada paquete y sus licencias | Una copia descomprimida recorre el pasillo y abre las cuatro materias y el simulacro sin depender del repositorio. |
| Navegación | Ampliar el cuaderno cuando se publiquen más cursos | Cambiar de curso conserva el acceso al pasillo y muestra las materias y periodos disponibles en una sola página. |
| Revisión docente | Contrastar explicaciones, unidades y objetivos con fuentes curriculares | Cada tema revisado tiene una referencia concreta y un ejemplo recalculado. Mantener el estado pendiente hasta entonces. |
| Apuntes de teoría | Pasar 2.º ESO y 5.º de Primaria al componente común de [apuntes](docs/materias.md#apuntes-de-teoría), que ya usa 4.º ESO | Todas las materias muestran la hoja y el post-it con el mismo componente, y ninguna mantiene una copia propia. |
| Coherencia visual | Corregir las incoherencias visuales del recorrido | Las vistas de un mismo lugar coinciden entre sí al girar y al avanzar: suelo, puertas, rótulos, murales, mobiliario y luz. |
| Orientación en el móvil | Revisar en vertical cada actividad de 2.º ESO y 5.º de Primaria, con el recorrido y 4.º ESO ya adaptados | Cada actividad de las materias se completa en vertical desde 360 px de ancho, con textos legibles y botones fáciles de pulsar, y sin pedir que se gire el móvil. |
| Galería: «Arte de Camino de Clase» | Crear la galería de arte del sitio, enlazada desde el pie, con las ilustraciones por curso y asignatura | El pie enlaza «Arte de Camino de Clase». La página abre con una breve introducción: cómo nació el proyecto, que en la búsqueda de un entorno visual el autor se apoyó en ChatGPT y que el resultado, por lo bonito que es, le llevó a crear la galería. Muestra las ilustraciones publicadas con su materia y su autoría, y funciona sin conexión. |
| Prueba de dos pestañas | Averiguar por qué `tests/compatibilidad.cjs` se queda a veces esperando en la integración continua al responder en dos pestañas a la vez | Se conoce la causa y está corregida, en la prueba o en el guardado. En local no se ha reproducido. |
| Accesibilidad | Revisar lectura de gráficas, foco y controles en móvil | La frenada se puede interpretar con teclado y una alternativa textual a la gráfica. |
| Más materias | Probar una unidad de otra asignatura con un docente | La nueva unidad tiene objetivo, explicación, interacción, corrección y revisión independiente. |
| Más cursos | Conectar planes y navegación con contenidos publicados | Un curso nuevo aparece al añadir su plan y recursos. Un borrador queda fuera del paquete. |

Para valorar utilidad, interesa saber qué predijo el grupo, qué cambió tras experimentar y qué confusión sigue abierta. Comparte únicamente observaciones anónimas y voluntarias. No interpretaremos visitas o estrellas como resultados de aprendizaje.

[Proponer una actividad](CONTRIBUTING.md) · [Decisiones técnicas](docs/arquitectura.md)

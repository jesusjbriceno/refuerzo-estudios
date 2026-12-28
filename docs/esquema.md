# Camino de Clase · Diseño inicial

Astro en modo estático. Cada carpeta de curso contiene curso.json y una carpeta por asignatura. Cada asignatura contiene plan.json y temas/<id>/index.mdx con sus imágenes al lado. El plan de ejemplo es una prueba y queda fuera del catálogo.

## Rutas y navegación

- / muestra Continuar en este dispositivo si hay historial y el selector de cursos.
- /[curso]/ presenta asignaturas con icono, nombre y color propio.
- /[curso]/[asignatura]/ ofrece Todos los temas y los periodos en orden editorial.
- /[curso]/[asignatura]/periodos/[id]/ muestra las entregas publicadas, agrupadas por fecha.
- /[curso]/[asignatura]/temas/[id]/ mantiene la URL y el progreso al cambiar de periodo. Un parámetro opcional de origen permite volver al periodo y calcular el siguiente tema.

## Edición

Cada asignatura define sus periodos libremente. Se permiten solapamientos, etiquetas personalizadas y fechas opcionales. El orden del array controla la presentación. Cada entrega agrupa referencias a temas y una fecha informativa. Para ampliar un periodo, añadir una entrega y reconstruir. Para repasar, referenciar el mismo tema desde otro periodo. Si cambia el nivel o los ejercicios de forma sustancial, crear una variante con otro identificador.

El compilador generará las páginas con getStaticPaths y comprobará referencias, identificadores únicos por ámbito, fechas y rutas. Solo se publicarán los temas referenciados por entregas publicadas. Una fecha futura por sí sola no programa el despliegue.

Los datos de cada centro viven en `centros/<id>/`: `centro.json` declara la identidad, la descripción y las imágenes (`portada` y `materia`), con textos opcionales de `ayuda` y `privacidad`; `catalogo.json` puede añadir el texto `ayuda` de cada materia, con `ayudaTitulo` y `ayudaOrden` opcionales para ordenar la ayuda. Las pruebas del núcleo están en `tests/` y las propias de Camino de Clase, en `tests/camino-de-clase/`.

## Experiencia de estudio

Fondo marfil, tinta azul noche, acentos vivos por materia, ilustraciones y tarjetas con tiempo estimado y objetivo. En móvil, una columna y acceso directo a continuar. Navegación con teclado, foco visible, movimiento reducido y estados acompañados de texto.

Cada tema propone una pregunta inicial, explicación breve, ejemplo resuelto, práctica con pistas y autoevaluación con explicación de errores. Repasar fallos inicia otra ronda. Componentes interactivos solo donde se necesiten. Guardar avance y fallos en localStorage por curso, asignatura, tema y versión. Permitir borrar el progreso. En un navegador compartido el avance es común y no se sincroniza.

## Publicación

Astro compila los contenidos a dist en una etapa Node de Docker. Nginx sirve los archivos estáticos en un contenedor. Sin cuentas ni base de datos. El material y las soluciones son públicos. Evitar datos personales. Primera entrega prevista para validar el diseño con una asignatura real y un tema completo.

# Arquitectura y extensibilidad

Camino de Clase tiene dos entradas educativas y una página de privacidad y comparte recursos por rutas relativas. El navegador ejecuta los cálculos y guarda el progreso. La distribución estática funciona sin un servicio de datos.

## Del pasillo a una respuesta

1. [El recorrido](../recorrido.js) conecta seis posiciones con cuatro vistas por posición. La entrada mira al este desde la puerta del patio. El enlace `#pasillo` mantiene el acceso al cruce mirando al norte. El norte apunta a 4.º. El oeste de 1.º lleva al patio. Al sur y al este del cruce del pasillo no hay salida. El aula y la estantería conservan sus ilustraciones y tienen rumbo fijo. El fragmento `#fisica` vuelve a la estantería.
2. [El motor](../motor.js) valida el escenario y normaliza las rutas en `preparar`. `resolver` aplica una acción a la posición y el rumbo. Si está bloqueada, el controlador conserva la pose. En un movimiento permitido, `seleccionar` da las vistas y el controlador decodifica la imagen antes de mostrar el destino.
3. [El laboratorio](../4-eso/fisica/primer-trimestre/index.html) crea la navegación a partir de `rooms`. `select` monta la lección, los controles y el reto. `update` recalcula las cifras para los valores seleccionados y obtiene la función de dibujo. `frame` avanza el reloj y `paint` actualiza el grupo SVG de movimiento.
4. [arte.js](../4-eso/fisica/primer-trimestre/arte.js) compone el fondo y los objetos. El fondo se prepara al seleccionar sala. Las magnitudes del panel pueden describir el resultado final mientras que el dibujo señala el instante actual.
5. `record` guarda la última respuesta por índice. `progress` actualiza el contador y, tras solicitar el guardado o recuperar resultados, persiste `{last, results}`. El repaso selecciona entradas con valor falso. Un navegador sin almacenamiento persistente conserva la interacción durante la sesión de página.

## Ejemplo de cambio con alcance pequeño

Para cambiar la pista de frenada, edita la segunda fila de [lecciones.js](../4-eso/fisica/primer-trimestre/lecciones.js). La estructura es `[título, introducción, subtítulo, explicación, ejemplo, pasos, propuesta]`. Separa los pasos con `|`. Si cambias la respuesta del reto, revisa también su índice y explicación en `rooms` y la prueba de repaso en [navegador.cjs](../tests/navegador.cjs).

## Contrato de una simulación

```js
// Esquema del formato actual, no una API publicada.
const sala = [nombre, pregunta, descripcion, controles, calcular,
              reto, opciones, respuestaDesdeCero, explicacion]
const control = [etiqueta, unidad, minimo, maximo, inicial, paso]
const resultado = [tresMagnitudes, formulaHTML, explicacionTexto, dibujarSVG]
// tresMagnitudes contiene tres grupos consecutivos de nombre, valor y unidad.
// dibujarSVG(t) devuelve marcado para el instante t de la animación.
```

Distingue las unidades del control de las de cálculo. Movimiento convierte km/h a m/s antes de integrar. Comprueba dimensiones, signo y límites. No insertes entradas externas en el HTML o SVG de confianza.

## Ampliar sin romper el progreso

- **Nueva sala.** Añade al final de `rooms` y `lessons`. Crea el fondo numerado y amplía las tablas de `escenario`. Ajusta el total del cuaderno, el mensaje final, la distribución y los valores esperados de las pruebas. El muelle tiene lógica específica en el índice 5.
- **Nueva materia.** Añade una página y un plan junto a Física. Define una clave de almacenamiento propia. El punto adicional del aula hoy solo muestra un mensaje. Hay que conectarlo a la página y comprobar el regreso al aula.
- **Nuevo curso.** Amplía el recorrido y su representación, revisa los índices fijos de transición y salida en la entrada, y prueba que los caminos de vuelta siguen disponibles.
- **En todos los casos.** Actualiza [la lista de archivos](../scripts/distribuir.mjs), las pruebas y los créditos. Si cambian las posiciones de retos existentes, migra los índices o versiona la clave y documenta el efecto sobre los resultados guardados.

[El catálogo](../catalogo.mjs) agrupa entregas publicadas y valida referencias. No controla el acceso en ejecución. [ESQUEMA.md](../ESQUEMA.md) recoge una propuesta de generación futura. El sitio actual no requiere Astro.

## Ampliación propuesta para el aula

Conservar la vista actual mientras cada asignatura quepa en una estantería visible. Al superar esa capacidad, añadir un giro a otra pared con el mismo motor y mantener una estantería por materia. Por ejemplo, la pared frontal puede conservar Lengua, Física y Matemáticas, y una pared lateral alojar Historia e Inglés. Son ejemplos de distribución futura.

El cuaderno debe saltar directamente a la materia elegida. Al salir del repaso, volver a su estantería y después al mismo lado del aula. Para ello, cada materia necesitará una referencia a su posición y rumbo. Los periodos siguen siendo carpetas dentro de la estantería. Este diseño evita recorrer varias pantallas para encontrar una asignatura y conserva el acceso por exploración.

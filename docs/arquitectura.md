# Arquitectura y extensibilidad

Cambio de Clase tiene dos entradas HTML independientes y comparte recursos por rutas relativas. El navegador ejecuta los cálculos y guarda el progreso. La distribución estática funciona sin un servicio de datos.

## Del pasillo a una respuesta

1. [La entrada](../index.html) construye los nodos a partir de `places`. Los cuatro pasos usan dos imágenes y distintos acercamientos. El fragmento `#fisica` permite volver a la estantería.
2. [El motor](../motor.js) valida el escenario y normaliza las rutas en `preparar`. `resolver` aplica una acción a la posición y el rumbo. Si está bloqueada, el controlador conserva la pose. En un movimiento permitido, `seleccionar` da las vistas y el controlador decodifica la imagen antes de mostrar el destino.
3. [El laboratorio](../4-eso/fisica/primer-trimestre/index.html) crea la navegación a partir de `rooms`. `select` monta la lección, los controles y el reto. `update` recalcula las cifras para los valores seleccionados y obtiene la función de dibujo. `frame` avanza el reloj y `paint` actualiza el grupo SVG de movimiento.
4. [arte.js](../4-eso/fisica/primer-trimestre/arte.js) compone el fondo y los objetos. El fondo se prepara al seleccionar sala. Las magnitudes del panel pueden describir el resultado final mientras que el dibujo señala el instante actual.
5. `record` guarda la última respuesta por índice. `progress` actualiza el contador y persiste `{last, results}`. El repaso selecciona entradas con valor falso. Un navegador sin almacenamiento persistente conserva la interacción durante la sesión de página.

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

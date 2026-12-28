# Demostración · De la puerta al laboratorio

[Inicio local](../README.md#empezar) · [English](../README.en.md) · [Cómo reproducir las capturas](../CONTRIBUTING.md)

Estas imágenes proceden de Chrome con movimiento reducido y datos de prueba. Puedes repetir el recorrido sin crear una cuenta.

## 1. Encuentra Física

![Entrada a Secundaria desde el patio con la ayuda de los cursores](img/entrada.jpg)

Desde la puerta del patio pulsa ↑, gira a la izquierda y avanza dos veces para llegar al fondo y pulsa **Entrar en 4.º de ESO**. Para explorar el patio desde la posición inicial, pulsa ↓. En el aula, selecciona **Ir a la estantería** y después **Repaso de Física**. Lengua y Matemáticas sirven de referencia visual y aún no incluyen lecciones.

![Aula con Física en la estantería central](img/aula.jpg)

## 2. Predice antes de calcular

![Órbita a 400 km, con los controles de altura y masa](img/orbita.jpg)

En Órbitas, pulsa **Experimentar**. A 400 km, una vuelta dura unos 92,4 minutos. Si aumentas solo la masa del astronauta, ¿cambia el periodo? Compara el peso con la velocidad orbital. Después aumenta la altura. Distingue la distancia al centro terrestre de la altura sobre la superficie.

## 3. Comprueba una frenada en móvil

<img src="img/frenada-movil.jpg" width="320" alt="Laboratorio móvil de movimiento con la gráfica velocidad-tiempo y los controles de frenada">

En Movimiento, selecciona 72 km/h y −4 m/s². Usa **Reproducir** si aparece en pausa. Observa cómo crece el área coloreada. En la captura, a los 2 s el coche aún lleva 12 m/s y ha recorrido 32 m. El resumen inferior muestra los valores al final de la prueba. Al detenerse, la base del triángulo son 5 s y su altura inicial 20 m/s. La distancia es 50 m.

**Para debatir en clase.** Si la desaceleración baja a 2 m/s², ¿se detendrá durante la simulación? La prueba termina a los 6 s. Al final aún lleva 8 m/s y ha recorrido 84 m. El tiempo teórico de parada sería 10 s. Esta diferencia permite discutir los límites del modelo.

## Accesos directos

![Cuaderno de accesos con separadores de colores](img/accesos.jpg)

Elige curso, materia y periodo pulsando el texto o su marcador. Atrás vuelve una hoja. Pasillo vuelve al inicio del recorrido. Aula y Estantería abren las escenas correspondientes. Cierra el cuaderno con Escape o con la cruz.

## Del cruce al patio

![Vista desde el patio](img/patio.jpg)

Las flechas laterales giran 90°. En el cruce al sur, Bachillerato queda al este y Primaria al sur. El pin «Asomarse» sobre la barrera de Bachillerato abre un vistazo al pasillo cerrado, solo para mirar: la vista muestra «Próximamente» y un control «Volver al vestíbulo» que regresa al cruce con el mismo rumbo. Para volver desde la canasta, gira dos veces y avanza dos veces. Gira a la izquierda para seguir hacia 4.º.

En el pasillo de 1.º, la puerta de 1.º ESO está cerrada. Gira a la izquierda, avanza hasta 2.º ESO y gira a la derecha: **Entrar en 2.º ESO** muestra la pared frontal con las estanterías de Lengua, Matemáticas e Inglés, **Ir a la estantería** acerca a Matemáticas y **Repaso de Matemáticas** abre la materia; **Salir del aula** vuelve al pasillo. Las paredes este y oeste (Geografía e Historia, Física y Química y Tecnología; Plástica, Valores Cívicos y Educación Física) se giran para mirarlas y todavía no incluyen materias.

En Primaria el pasillo está abierto: **Entrar en Primaria** lleva a la puerta de 1.º y cada avance, a la del curso siguiente. Las puertas de 1.º a 4.º están cerradas. En 5.º, gira a la izquierda y pulsa **Entrar en 5.º de Primaria**; dentro, las estanterías de Lengua, Matemáticas y Ciencias Sociales están enfrente. Ciencias Sociales ocupa el globo terráqueo que hay encima de la estantería central y también se abre con `#sociales-5primaria`.

El [modelo editable](../modelo/instituto.blend) incluye 44 cámaras del recorrido y 10 de revisión de las alas. Para revisar los pasillos usa `Plano-Primaria` y `Plano-Bachillerato`. Para entrar directamente en un aula desde Blender, añade a esos nombres un sufijo del `-1` al `-6` en Primaria o del `-1` al `-2` en Bachillerato. Las colecciones de cada etapa separan los tramos del pasillo y las aulas. La barrera de Bachillerato se mantiene en el vestíbulo. Para regenerarlo desde la raíz ejecuta `blender -b --factory-startup --python-exit-code 1 -P modelo/mapa.py`. Añade `-- Vista-0-180` para renderizar solo esa cámara. El script sobrescribe el modelo, así que guarda las ediciones manuales en otra copia. Los renders de referencia se guardan en `modelo/referencias-blender/`, fuera del sitio. Las 45 ilustraciones de la web están en `vistas/`, incluida la de «Asomarse» a Bachillerato. Así se puede revisar la geometría sin sustituir el arte publicado.

Las vistas del recorrido corresponden a cámaras del mismo nombre. `Vista-primaria-180` procede de `Plano-Primaria` y la vista de «Asomarse», de `Plano-Bachillerato`. Los rumbos son 0° norte, 90° este, 180° sur y 270° oeste. Para actualizar una vista, conserva el encuadre 16:9, la posición de las salidas y la rotulación de los cursos. Revisa los pasos en ambos sentidos, especialmente la salida al patio y las ventanas.

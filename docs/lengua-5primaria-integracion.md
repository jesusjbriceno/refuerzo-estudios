# Lengua de 5.º de Primaria · Primer trimestre

Entrega con la API de la materia (`Materia.iniciar`) para el curso «5.º de Primaria». El contenido está en `5-primaria/lengua/primer-trimestre/` y procede del paquete `LEN5EP-1T-P15.zip` («La biblioteca de los mundos perdidos», SHA-256 `bca16ec80405938ccf1c22f36c0b8e2a54c58e19c174f2fb61bb955b183524a9`). Solo se publica la carpeta `5ep/lengua/1t` del paquete. Las ilustraciones se crearon con ayuda de IA (ChatGPT).

## Actividades y progreso

Hay 21 actividades en `materia.json`: tres lecturas y 18 talleres repartidos en tres libros. Se conservan los identificadores del paquete. La mesa del escritor, el oráculo, el pergamino, el pequeño teatro, el diccionario y la cámara secreta son de uso libre y no suman.

| Actividades | Cuándo se aprueban |
| --- | --- |
| Lecturas (`manana`, `recuerdos`, `bosque`) | Al resolver las preguntas y ordenar los hechos del relato. |
| 14 talleres con pestaña «Practica» y `comunicacion` | Al resolver todos los retos en orden. Un fallo muestra la pista y deja volver a probar. |
| `comic` | Al ordenar las tres viñetas. |
| `radio` y `diario` | Por autoevaluación: al terminar el ensayo o completar la página y marcar los criterios. El contenido necesita la revisión de una persona adulta. |

Los borradores y la partida de la cámara duran hasta cerrar la materia; la interfaz lo avisa. La grabación de voz es opcional, no sale del dispositivo y se borra al salir de la emisora.

## Apuntes

`teoria.js` reúne una hoja por actividad: idea, tabla, regla, ejemplo resuelto, «¡Ojo!» y «Ahora tú». En los 14 talleres con pestañas la hoja está en «Aprende», y su regla queda en un post-it en «Practica» y «Escribe» (salvo en el editor de leyendas). En las otras siete actividades se abre con «Apuntes», sin perder el ejercicio.

## Cambios sobre el paquete

1. Se añade `teoria.js` y sus estilos en `sala.css`.
2. Cambian los ejemplos resueltos que contenían la respuesta de un reto. La prueba «Los ejemplos resueltos no adelantan la respuesta de ningún reto» lo vigila.
3. En el cómic, la primera viñeta del reto usaba una posición inexistente y Vera no se dibujaba. Ahora aparece a la derecha. Su explicación inicial pasa a los apuntes.
4. El foco de teclado lo pinta el núcleo, y las casillas y la velocidad de lectura miden al menos 24 px.
5. El acento pasa de `#176458` a `#8fd9b6`, porque el núcleo escribe sobre él con tinta oscura.
6. La mesa, el oráculo, el pergamino, el diccionario y la cámara comparten el aspecto de los talleres: Tilo, post-it en la mesa, opciones claras con el acierto en verde y campos con el mismo borde. El contenedor del selector ya no hereda el fondo de los botones de respuesta.

`arte.js` y `laminas.js` llevan imágenes incrustadas a propósito: el cómic y la leyenda se exportan a PNG y, al abrir la web desde el ZIP (`file://`), el navegador bloquea esa exportación si las imágenes son archivos sueltos.

## Pruebas

- `node --test tests/camino-de-clase/lengua-5primaria.test.mjs` comprueba los retos, los apuntes, el orden de los talleres que usa el repaso y la ausencia de red y almacenamiento propio.
- `node tests/camino-de-clase/lengua-5primaria.cjs` recorre todas las salas y resuelve las 21 actividades a 1366×768 y 390×844.

Pendiente: probar la grabación con un micrófono real y la revisión docente de la correspondencia curricular.

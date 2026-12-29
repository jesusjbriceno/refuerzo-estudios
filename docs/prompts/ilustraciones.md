# Prompts para las ilustraciones

Los campos entre `<>` son tuyos. Los prompts describen el estilo con palabras, así que puedes cambiarlo por otro sin tocar el resto.

## Cómo mantener la coherencia

1. **Fija el estilo una vez.** Escribe el bloque «Estilo» y pégalo sin cambios en todos los prompts.
2. **Consigue una imagen de referencia.** Repite la primera vista hasta que te convenza y adjúntala en las siguientes.
3. **Pide una imagen cada vez.** Es más fácil corregir una que rehacer una serie.
4. **Compara los pasos.** Lo que se ve al fondo de una vista debe aparecer al llegar: puertas, murales, carteles, suelo y luz.

| Uso | Proporción | Tamaño publicado | Peso orientativo |
| --- | --- | --- | --- |
| Vista del recorrido y aula | 16:9 | 828 × 466 px o más | 120–270 KB |
| Escena de una materia | 16:9 | hasta 1600 px de ancho | hasta 200 KB |
| Lámina de nueve retratos | 1:1, en 3 × 3 | 1200 × 1200 px | hasta 350 KB |

Publica en WebP, que pesa menos; el recorrido también admite JPG y PNG. Guarda los originales fuera del repositorio.

## Estilo

> Ilustración de estilo `<manga detallado, acuarela, recorte de papel…>`, con línea limpia y color `<cálido y saturado>`. Luz de `<última hora de la tarde>`, que entra por `<las ventanas de la izquierda>`. Paleta: `<verde oscuro, madera miel, amarillo y crema>`. Sin marcas, logotipos ni firmas, y sin personas reales reconocibles.

## Vista del recorrido

> `<bloque Estilo>`
>
> Vista en primera persona, a la altura de los ojos, en formato horizontal 16:9, desde `<parada>` mirando al `<rumbo>`.
>
> - Al frente: `<puerta, pasillo o pared>`.
> - A la izquierda: `<…>`. A la derecha: `<…>`.
> - Al fondo se ve `<lo que habrá en la siguiente parada>`.
> - Carteles con este texto exacto y ningún otro: `<«Biblioteca»>`.
>
> Deja despejado el centro, donde se colocará un botón. Mantén el mismo suelo, los mismos zócalos y la misma altura de cámara que en la imagen adjunta. Sin personas.

Para corregir una vista ya hecha, adjúntala y pide un solo cambio: «Conserva el encuadre y todo lo demás. Cambia únicamente `<…>`».

## Aula con estanterías

> `<bloque Estilo>`
>
> Pared de un aula de `<curso>` vista de frente, en 16:9. Tres estanterías iguales, una al lado de otra, con estos rótulos exactos: `<«Lengua»>`, `<«Matemáticas»>` e `<«Inglés»>`. En cada una, libros y tres o cuatro objetos que identifiquen la materia: `<…>`. Las tres se ven enteras, con el mismo tamaño y a la misma altura. Dos pupitres asoman en las esquinas inferiores.

La web amplía cada estantería para el primer plano, así que revisa que los objetos se distinguen al acercarse.

## Escena de una materia

> `<bloque Estilo>`
>
> Escena en 16:9 para una actividad de `<materia y curso>` sobre `<contenido>`. Lugar: `<…>`. Elementos que ayudan a entenderlo: `<…>`. Deja una zona tranquila en `<la parte inferior>` para colocar el ejercicio encima. No incluyas texto, números, fórmulas ni respuestas.

## Lámina de nueve retratos

> `<bloque Estilo>`
>
> Una sola imagen cuadrada dividida en una cuadrícula exacta de 3 × 3, sin márgenes, líneas ni separaciones entre casillas. En cada casilla, un retrato de busto centrado, con la cabeza al mismo tamaño y el mismo fondo liso. Orden, de izquierda a derecha y de arriba abajo:
>
> 1. `<nombre: época, edad, peinado, ropa y gesto>`
> 2. `<…>` y así hasta la 9.
>
> Sin nombres ni ningún otro texto.

Comprueba que cada casilla mide exactamente un tercio: la web recorta la lámina por posición. Si cambias el orden, cambia también el de los datos. Presenta los retratos históricos como recreaciones.

## Textos de la galería

Cuando tengas las imágenes, adjúntalas y pide sus textos:

> Para cada imagen adjunta escribe un título de hasta cinco palabras y un texto alternativo de una frase, en español neutro, que describa lo que se ve sin empezar por «Imagen de». Si un detalle no se distingue, no lo inventes. Devuelve solo una lista JSON con la forma `{"archivo": "…", "titulo": "…", "alt": "…"}`.

Guarda el resultado en `centros/<id>/arte.json`, como se explica en [Galería de arte](../arquitectura.md#galería-de-arte), y registra la autoría en `NOTICE`.

## Revisión antes de publicar

- [ ] Los rótulos no tienen faltas ni letras deformadas.
- [ ] Al girar y al avanzar coinciden suelo, puertas, carteles, murales y luz.
- [ ] Los botones no tapan un cartel ni una puerta en un móvil de 360 px.
- [ ] La imagen no da la respuesta de un ejercicio ni contiene errores históricos o científicos.
- [ ] No hay marcas, firmas ni personas reales reconocibles sin permiso.

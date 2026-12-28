# Matemáticas de 5.º de Primaria · Primer trimestre

Entrega con la API de la materia (`Materia.iniciar`) para el curso «5.º de Primaria». La carpeta de contenido es `5-primaria/matematicas/primer-trimestre/` y el paquete de origen es `.local/components/MAT5EP-1T-P08.zip` («El archipiélago de los números», SHA-256 `4703f2ca9a9ce32efec014ba80161cd278387fab6ef07ce3fa5de83eb80e5372`). Las ilustraciones del paquete se hicieron con ChatGPT (gpt-image) y se adaptaron aquí; el código del paquete es propio y se publica con el resto de la entrega.

## Actividades y progreso

Siete actividades en `materia.json`: las seis islas (`cifras`, `mina`, `volcan`, `templo`, `ciudad`, `puerto`) y el `barco`. El adaptador (`adaptador.js`) relaciona las rutas del paquete (`mapa`, islas, `mision/<isla>`, `barco`) con esas actividades, guarda en `contexto.guardarEstado` la ruta, las misiones completadas y el estado mínimo de cada misión (variante y ayuda usada, menos de 4 KB y validado al leer) y avisa con `contexto.activar`.

- Cada isla se **aprueba** con `contexto.marcarAprobada(id)` solo cuando su misión final se completa en una tirada con las cuatro etapas resueltas sin pista ni solución. Con ayuda la isla queda **completada** (el ✓ y su estado) pero no aprobada; el final lo dice e invita a repetir sin pista. Los fallos no impiden aprobar.
- Cada misión tiene tres variantes con datos distintos; la primera conserva el ejercicio original. Al completar o mostrar la solución, repetir cambia de variante. La ayuda usada se recuerda dentro de la misma variante, también al salir y recargar.
- La Pista da primero la pista y después la solución. Un fallo solo pide probar otra vez sin revelar la pista.
- El `barco` se aprueba con su simulacro. El simulacro no tenía criterio de aprobación: se fija en al menos 10 de 12 aciertos (80 %) y sin ayuda, y se explica en pantalla. La práctica no aprueba.
- `contexto.marcarAprobada` se llama como mucho una vez por actividad y sesión, y nunca al leer un estado guardado antiguo.

## Apuntes y post-its

`teoria.js` añade siete hojas de cuaderno (una por isla y una para el barco) con idea, dibujo o tabla, regla, ejemplo resuelto, «¡Ojo!» y «Ahora tú». Se abren en la primera visita a cada isla o al barco, se cierran con Escape o con el botón visible «Volver a practicar» y se reabren con el botón «Apuntes» sin desmontar el taller ni perder el ejercicio. Los ejemplos resueltos no reutilizan números de misiones ni de talleres y las pruebas recalculan su resultado. Los textos usan frases cortas, segunda persona y convenciones de español (coma decimal, espacio fino para miles, ×, ÷).

`teoria.css` da estilo a `.teoria` y `.nota`, con una columna en pantallas estrechas, objetivos de al menos 24 px y respeto de `prefers-reduced-motion`. Los post-its se muestran dentro del taller, en flujo y sin tapar el ejercicio: Reino (Torres, Archivo, Taller, Puente, Faro y Ruinas), Mina (sus seis talleres), Volcán (los cinco), Isla de los divisores (los seis), Ciudad (los ocho), Puerto (los seis) y Barco (sus cuatro espacios).

## Cambios sobre el paquete

1. Se añaden `adaptador.js`, `adaptador.css`, `materia.json`, `cabecera.html` y `cuerpo.html` para la API de la materia; `mapa.js` mantiene los siete destinos y el mapa móvil deja libre la ilustración.
2. Las diez ilustraciones WebP se sirven desde la carpeta de la entrega, sin recursos externos ni red.
3. `misiones.js` conserva las seis misiones originales como primera variante y añade dos variantes por misión con datos para recalcular respuestas; cambia los avisos de fallo, la Pista en dos pasos, el registro de ayuda y el final con o sin ayuda.
4. `travesia.js` mantiene sus preguntas y añade el criterio del 80 % en el simulacro de `barco.js`; el barco avisa al adaptador al aprobarlo.
5. `archipielago.js` añade las hojas de cuaderno, el botón visible para reabrirlas, el foco y Escape.
6. `reino.js`, `mina.js`, `volcan.js`, `isla.js`, `ciudad.js`, `puerto.js` y `barco.js` muestran sus post-its de concepto en los talleres indicados.
7. Se corrigen los detalles menores del paquete: el paso de la puerta de `travesia.js` aclara que no lleva valla y `puerto.js` tiene texto para el estado `límite`.

## Pruebas

- `node --test tests/camino-de-clase/matematicas-5primaria*.test.mjs` cubre el adaptador, las variantes de misión y sus respuestas recalculadas, la ayuda y las hojas de apuntes.
- `node tests/camino-de-clase/matematicas-5primaria.cjs` recorre el mapa, las siete rutas, las misiones, el barco, los apuntes y el estado a 1366×768 y 390×844: sin errores de página, sin peticiones externas ni `localStorage`, con objetivos de al menos 24 px y sin desbordes horizontales.

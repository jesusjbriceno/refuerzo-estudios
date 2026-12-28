# Matemáticas de 2.º ESO · Primer trimestre

Entrega con la API de la materia (`Materia.iniciar`). La carpeta de contenido es `2-eso/matematicas/primer-trimestre/`. Es la primera del curso «2.º de ESO». La materia se publicó por primera vez bajo 1.º ESO en las versiones 0.8.0 y 0.9.0; después se trasladó a 2.º ESO conservando el progreso y los enlaces antiguos. La integración registró la materia en el catálogo del centro, le dio un puesto provisional en la puerta del aula de 1.º del patio (nodo `uno`, rumbo 90) —sustituido después por el puesto definitivo en la estantería del aula propia (nodo `estante2`)— y añadió la prueba del escenario `tests/camino-de-clase/matematicas-2eso.cjs` a la CI.

En la entrega del catálogo se declara esta lista explícita de recursos:

```json
{
  "trimestre": "primer-trimestre",
  "recursos": [
    "ascensor.css", "sala.css", "taller.css", "central.css", "adaptador.css",
    "motor.js", "ascensor.js", "talleres.js", "produccion.js", "teoria.js", "sala.js",
    "teoria-fracciones.js", "geometria.js", "mercado.js", "fracciones.js",
    "teoria-potencias.js", "energia.js", "central.js", "temas.js", "adaptador.js",
    "cabina.webp", "fabrica.webp", "mesa.webp", "signos.webp", "clasificacion.webp", "produccion.webp",
    "obrador.webp", "geometria.webp", "mercado.webp", "central.webp"
  ]
}
```

El compilador consume `materia.json`, `cabecera.html`, `cuerpo.html` y los recursos. `cuerpo.html` declara una única `<template data-escenario>` con el selector de temas, el marcador de la regla de dominio y un `.tema` por componente, y carga los scripts en el orden de la lista. `<cdc-sala-enteros>` (tema 1) monta las tres salas (Enteros, Clasificación y Producción) con su navegación interna y mantiene el estado de cada taller en memoria mientras la página vive.

El adaptador (`adaptador.js` y `adaptador.css`) es lo propio de la plataforma: conecta los eventos `cdc-intento` con el progreso, aplica la regla de dominio, guarda la vista (`{tema, sala, taller}`) y pinta el marcador. Los JS y CSS de las máquinas no conocen el núcleo.

## Actividades y regla de dominio

El adaptador cuenta retos `(nivel:índice)` distintos acertados sin ayuda; al llegar al mínimo marca la actividad con `contexto.marcarAprobada` y anuncia la superación. Reintentar está permitido, un acierto conseguido nunca se pierde y los fallos no se marcan. El mismo índice en otro nivel del ascensor es un reto distinto.

| Id | Máquina | Retos distintos sin ayuda | Evento que puntúa |
| --- | --- | --- | --- |
| `ascensor` | Ascensor | 3 | `ascensor` |
| `fichas` | Fichas | 1 (su único reto) | `fichas` |
| `signos` | Máquina de signos | 3 | `magnitud` |
| `orden` | Desactiva la bomba | 3 | `orden` |
| `detector` | Detector | 3 | `detector` |
| `criba` | Criba | 1 (su único reto) | `criba` |
| `arbol` | Árbol de factores | 3 | `arbol` |
| `paquetes` | Paquetes | 3 | `paquetes` |
| `ciclos` | Engranajes | 3 | `ciclos` |

El marcador `.fabrica-marcador` explica la regla en la vista de sala, muestra «N de 3 retos distintos sin pista» de la última máquina con intento y avisa cuando el último acierto usó pista y no cuenta. La tabla de máquinas del adaptador (`MAQUINAS`) es la contrapartida del manifiesto: `tests/marco-materia.test.mjs` la compara con `materia.json`.

### Tema 2 · Fracciones y decimales

Diez estaciones en tres salas. Todas se superan con tres retos distintos acertados sin pista; el id de la actividad coincide con el del evento.

| Sala | Actividades |
| --- | --- |
| Obrador | `pizzeria`, `muro`, `mezclas` (8 retos cada una) |
| Geometría | `balanza`, `puzle`, `mosaico`, `encaje` (6 retos cada una) |
| Mercado | `caja`, `microscopio`, `conversor` (6 retos cada una) |

### Tema 3 · Potencias y raíces

Siete estaciones de seis retos en una sola sala, con la misma regla de tres retos sin pista: `reactor`, `duplicacion`, `potencias-signos`, `combinador`, `cuadrados`, `raices` y `reparacion`. El componente emite `signos` para la tercera, un id que ya usa el tema 1: el adaptador lo registra como `potencias-signos`.

El mapa del componente cuenta los seis retos de cada estación, también los resueltos con pista, y se reinicia al recargar. Es un recuento de la escena, distinto del progreso del cuaderno.

### Cambio de tema

`temas.js` cambia de tema sin desmontar los componentes, así que no se pierde el reto en curso, y añade los apuntes a las estaciones. No conoce la plataforma.

## Contrato de eventos `cdc-intento`

Cada evento burbujea hasta el componente con `detail` de `actividad`, `nivel`, `indice`, `respuesta`, `acierto`, `ayuda` e `intentos`. El índice es local a la actividad y empieza en cero. Los ejercicios son fijos excepto el ascensor (aleatorio sin repetir el inmediatamente anterior) y el orden visual de algunas opciones. La ayuda explícita se registra en el ascensor (pista o pasos) y al consultar factores en paquetes y ciclos; la corrección automática no cuenta como pista.

| Actividad | Interpretación de respuesta |
| --- | --- |
| `ascensor` | Planta pulsada. Solo aquí interviene `CdcEnteros.retos` |
| `fichas` | En el reto, retirar una positiva envía 1 y completar la resta envía 5 |
| `signos` y `magnitud` | Dos fases del mismo ejercicio: primero el signo y luego el valor absoluto. Solo puntúa el acierto de `magnitud` |
| `orden` | Índice de opción incorrecta o resultado numérico final |
| `detector` | Lista de divisores seleccionados |
| `criba` | Número incorrecto o cantidad final de primos |
| `arbol` | Pareja incorrecta o lista final de factores con repetición |
| `paquetes` y `ciclos` | Número de lotes o segundos elegidos |

## Cambios sobre el paquete original

El paquete llegó verificado (motor 4/4 en Node; `prueba.html`, `cabina.test.html`, `sala.test.html` y `recorrido.test.html` correctos en Chromium). Se aplicaron estas adaptaciones mínimas, sin tocar la lógica matemática:

1. El `<h1>` de la nave pasa a `<h2>` (el `<h1>` de la página es del núcleo) y su selector CSS cambia a `.nave h2`.
2. Los seis fondos PNG se convierten a WebP y los `url()` de `ascensor.css` y `sala.css` apuntan a los `.webp`.
3. Se retiran las reglas `:focus-visible` propias de `ascensor.css` y `sala.css`: el anillo de foco lo pinta el núcleo (`.escenario :focus-visible`).
4. Nombres accesibles sin tocar el `textContent`: las casillas de la criba toman «7, primo» y «8, tachado» al clasificarse, y cada `<progress>` de paquetes y ciclos declara su `aria-label`.
5. Objetivos de al menos 24 px (botones de la tabla de la criba y control de deslizamiento) y texto de al menos 12 px (rótulos de la nave en pantallas estrechas).
6. Fichas explica qué vale cada ficha, separa «Practicar» del «Reto» y guía el reto 2 − (−3) en tres pasos con contador. Durante el reto se ocultan los botones que no intervienen y el acierto enlaza con 2 + 3. No cambian la condición de acierto ni los eventos `cdc-intento`.
7. El color al pasar el puntero no se aplica a los botones marcados: quedaban en blanco sobre blanco (Fichas y Detector).
8. `teoria.js` (nuevo) añade los apuntes de las nueve máquinas. `sala.js` abre la hoja en la primera visita a cada máquina, ofrece «Repasar la teoría» sin perder el ejercicio y muestra un post-it con la regla durante la práctica. Consultarlos no cuenta como pista.

En el paquete del tema 2 (`cdc-fracciones`; 49/49 en Node y tres páginas de control correctas):

1. Se retira su regla de foco y los fondos pasan a WebP.
2. Dos clases cambian de nombre para no chocar con las del núcleo y los apuntes: `.teoria` por `.explica` y `.volver` por `.mapa`.
3. El rótulo «03 · Mezclas» también se marca como activo al abrirlo; el paquete no lo hacía.
4. Las barras de geometría declaran `role="img"`, el control del microscopio mide al menos 24 px y «Partes de otra pieza (de 3)» pasa a «Trozos de otra pieza (cada pieza tiene 3)».
5. `teoria-fracciones.js` (nuevo) contiene los apuntes de las diez estaciones.

En el paquete del tema 3 (`cdc-potencias`; 43/43 en Node y página de control correcta):

1. Se retira su regla de foco y el fondo pasa a WebP.
2. `.mandos` pasa a `.controles` para no chocar con la barra de la hoja de teoría. El botón «← Central» se oculta porque esa barra ya incluye «← Ver la sala».
3. Los botones de simulación declaran `aria-pressed` desde el principio y los contadores del mapa miden al menos 12 px.
4. `teoria-potencias.js` (nuevo) contiene los apuntes de las siete estaciones.

## Ilustraciones: PNG originales y WebP

Los originales del paquete son seis PNG de 1672×941 con metadatos C2PA de OpenAI (gpt-image): se declaran como ilustraciones creadas con IA en `NOTICE`. Se versionan solo los WebP; los PNG se conservan en el paquete de origen. Conversión única con sharp, sin paso nuevo en la compilación:

```js
sharp('original.png').resize({width:1600}).webp({quality:78}).toFile('salida.webp')
```

| Archivo | PNG original (SHA-256) | WebP | Tamaño |
| --- | --- | --- | --- |
| cabina | `f86315ebd265ec6bf1c9e593062ca3a8257702bcfefa7282f3e877b02cc3c60f` | 1600×900 | 119 KB |
| clasificacion | `22751ffcc8cf2fcf3981fb094d2a20ed8d45fe74cfdcfeadd5c909448b14c9ce` | 1600×900 | 233 KB |
| fabrica | `f3159ec45cc59f682564c749cf8f759ecea2bd1f7100f5a8deb1826ccdd3355f` | 1600×900 | 197 KB |
| mesa | `1eedff84981140db843ae23dab5e37dff845d2d29e3861538a64095977b4e591` | 1600×900 | 167 KB |
| produccion | `49714bddc2ed0e02b5ef9be6b629c1c6f993e1cc10f945da75d97c824792c7d5` | 1600×900 | 268 KB |
| signos | `3e7a7dcd87100fa25bec12beffb90f137b49717b3b808cca322b7d840b459591` | 1600×900 | 206 KB |

Los seis WebP suman unos 1,19 MB (1 218 330 bytes). Los de los temas 2 y 3 se convierten igual, con calidad 58:

| Archivo | PNG original (SHA-256) | WebP | Tamaño |
| --- | --- | --- | --- |
| obrador | `8fee2f7966ae882e9882d2caeecb5307f8de940dd2d2aa4115b2a02eab3255d9` | 1600×900 | 245 KB |
| geometria | `48144861b14d49065591c3a42c2a4b2402f0a9327a2eb605f3e8874fb73966c8` | 1600×900 | 250 KB |
| mercado | `c65d3f7af8a55e32310a941ec1ddc2c6435c25f63480e948d34f0733f1acaea3` | 1600×900 | 330 KB |
| central (tema 3) | `ed9a438c24ab55aaf7d0dcc7d0f2e5fcf7c0136abe5dc71e22451c8dd2485b61` | 1600×900 | 239 KB |

## Acceso por el aula propia

La puerta del aula de 2.º ESO ya existía en el pasillo de Secundaria (nodo `dos`, rumbo 90) con el bloqueo «Aula cerrada», y la puerta de 1.º ESO (nodo `uno`, rumbo 90) vuelve a estar cerrada. Desde el aula propia (`aula-2eso.webp` y las paredes este y oeste), el puesto definitivo está en la estantería del aula (nodo `estante2`, rumbo 90, pin [50,51]): la puerta entra en el aula con «Entrar en 2.º ESO», el pin «Matemáticas» sobre la estantería central acerca en un clic y el botón «Repaso de Matemáticas» abre la materia en el segundo, como en 4.º. El fragmento `#matematicas-2eso` aterriza en la estantería, el enlace antiguo `#matematicas-1eso` también, y «Volver a la estantería» recupera esa vista; «Salir del aula» devuelve al pasillo delante de la puerta.

## Pruebas

- `node --test tests/camino-de-clase/matematicas-2eso.test.mjs` cubre el motor portado del paquete y la regla de dominio del adaptador con `node:vm` contra un escenario y un contexto falsos: tres retos distintos superan la máquina, repetir índice no cuenta, la ayuda no cuenta, los fallos no marcan, `signos` puntúa solo en `magnitud`, Fichas y Criba necesitan su único reto, los niveles del ascensor son retos distintos, `alCambiarProgreso` pone los recuentos a cero y la sala se recupera de `leerEstado` ignorando el estado inválido. También comprueba que los scripts del paquete no mencionan el núcleo ni la red.
- `node tests/camino-de-clase/matematicas-2eso.cjs` recorre las nueve máquinas contra `dist` (`npm run build` antes) a 1280×800, 844×390 y 390×844: el chip del cuaderno va de «Cuaderno 0/9» a «9/9» con la regla de dominio, no hay desbordes horizontales, el marco se desplaza en vertical y los controles son alcanzables, las seis ilustraciones cargan, hay un único `<h1>`, los objetivos miden al menos 24 px, la sala y el progreso sobreviven a recargar, Guardar/Recuperar/Borrar funcionan y no hay errores de página ni peticiones externas. La CI la ejecuta tras `lengua.cjs`.

- `node --test tests/camino-de-clase/matematicas-2eso-fracciones.test.mjs tests/camino-de-clase/matematicas-2eso-potencias.test.mjs` contiene las pruebas de los bancos de retos de los temas 2 y 3, portadas de los paquetes.
- `node tests/camino-de-clase/matematicas-2eso-temas.cjs` resuelve cuatro retos por estación en los tres tamaños, con clics reales. Comprueba que el primero, acertado con pista, no cuenta, la primera visita con teoría, el repaso a mitad de un reto, el post-it, el progreso, el cambio de tema, la recuperación de la vista y que ningún control quede tapado, pequeño o fuera del marco.

## Fuera de alcance

- La evaluación final de cada tema y del trimestre y el reto mixto del cierre.
- La ampliación de ejercicios y las mejoras artísticas del paquete.
- Las materias sin contenido del aula de 2.º (están dibujadas, sin pin ni acceso).

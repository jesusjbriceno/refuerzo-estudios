# Prompt para crear el centro y su plano

Genera los archivos JSON de `centros/<id>/`. Copia el prompt y adjunta la [referencia del recorrido](../crear-un-centro.md#referencia-del-recorrido) y el ejemplo del final.

Dibuja antes el plano en papel: un punto por cada parada y una línea por cada paso. Con cuatro o cinco paradas ya tienes un centro que se puede recorrer.

## Prompt

Actúas como diseñador de recorridos y vas a preparar los datos de un centro virtual para el proyecto Camino de Clase, un sitio estático que se recorre por imágenes fijas. Devuelve solo los JSON que se piden, sin tocar código.

### Mi centro

- Identificador: `<id en minúsculas y con guiones>`
- Nombre, web y año: `<nombre>`, `<https://…/>`, `<año>`
- Autoría y repositorio: `<nombre y web>`, `<https://github.com/…>`
- Descripción de la portada: `<una frase para buscadores y redes>`
- Imágenes de portada y materia: `<ruta relativa de la imagen de portada>`, `<ruta relativa de la imagen de las materias>`
- Ayuda y privacidad opcionales: `<alcance>, <referencia curricular> y <si hay bloqueos en días de partido>`; `<texto propio sobre el progreso>`
- Ambientación: `<instituto, castillo, museo, barco…>`
- Paradas y cómo se conectan: `<por ejemplo: patio → vestíbulo → pasillo → aula de 1.º>`
- Zonas que se ven pero están cerradas: `<…>`
- Cursos, periodos y materias, y en qué aula va cada una: `<…>`

### Reglas del plano

- El norte es 0, el este 90, el sur 180 y el oeste 270. En `xy`, el norte suma en la segunda coordenada y el este, en la primera.
- Cada salida une dos paradas alineadas en ese rumbo. Si se puede ir de A a B hacia el norte, añade también la vuelta de B a A hacia el sur, salvo que quieras un paso de un solo sentido.
- Una parada fuera de un aula necesita cuatro `vistas`, una por rumbo, aunque mire a una pared. Pueden repetir imagen.
- Un aula es una `sala` con `entrada` y cuatro `fondos`. Sus paradas llevan `sala` y no necesitan `vistas`.
- Cada materia necesita un primer plano al que se llegue desde la entrada del aula en un solo paso: una parada con `"estante": true` y su `escala`.
- `bloqueos` explica por qué no se puede pasar. No pongas salida y bloqueo en el mismo rumbo.
- Los textos de `etiqueta` y `atras` son órdenes breves: «Entrar en la biblioteca», «Volver al patio».
- Los nombres de las imágenes son `vistas/<id>-<parada>-<rumbo>.webp` y `aulas/<id>-<aula>-<rumbo>.webp`. También se admiten JPG y PNG.
- `descripcion` e `imagenes` (`portada` y `materia`) son obligatorios en `centro.json`; `ayuda` y `privacidad` son opcionales. Cada materia del catálogo puede llevar su texto `ayuda`; si falta, la ayuda usa su `descripcion`. Opcionalmente, `ayudaTitulo` y `ayudaOrden` permiten fijar el título y el orden con que aparece en la página de ayuda.

### Reglas de los puestos y del catálogo

- `pin` es la posición en la imagen, en porcentaje: `[horizontal, vertical]`. Separa los pines de una misma vista para que se puedan pulsar en un móvil.
- `materia` se escribe `<curso>/<id>` y tiene que existir en el catálogo. `accion` y `hash` no se repiten.
- En `recursos` van todos los archivos que publica la materia menos `materia.json`, `cuerpo.html` y `cabecera.html`.
- No inventes materias ni archivos. Si un dato falta, pregunta antes de generar.

### Formato de salida

1. Un plano en texto con las paradas y sus conexiones, para que lo revise antes de seguir.
2. Un bloque por archivo: `centro.json`, `navegacion.json`, `interacciones.json` y `catalogo.json`, con la misma forma que el ejemplo adjunto.
3. Una tabla con todas las imágenes que hay que producir: archivo, qué se ve, qué paradas o puertas aparecen y en qué lado.
4. Las dudas que queden abiertas.

## Ejemplo completo

Un centro mínimo que se compila tal cual: un vestíbulo, un aula, la estantería y una materia. Los cuatro primeros archivos van en `centros/valle-verde/`.

**centro.json**

```json
{
  "nombre": "Instituto Valle Verde",
  "url": "https://valleverde.example.org/",
  "anio": 2027,
  "autoria": {"nombre": "Equipo docente", "url": "https://valleverde.example.org/"},
  "repositorio": "https://github.com/ejemplo/valle-verde",
  "descripcion": "Un centro virtual de ejemplo con un aula y una materia.",
  "imagenes": {
    "portada": "vistas/valle-verde-vestibulo-0.webp",
    "materia": "aulas/valle-verde-aula1-90.webp"
  }
}
```

**navegacion.json**

```json
{
  "version": 1,
  "titulo": "Instituto Valle Verde",
  "inicio": {"nodo": "vestibulo", "rumbo": 0},
  "alias": {"aula": "aula1"},
  "salas": [
    {
      "id": "aula1",
      "nombre": "Aula de 1.º",
      "entrada": "aula1",
      "fondos": {
        "0": "aulas/valle-verde-aula1-0.webp",
        "90": "aulas/valle-verde-aula1-90.webp",
        "180": "aulas/valle-verde-aula1-180.webp",
        "270": "aulas/valle-verde-aula1-270.webp"
      }
    }
  ],
  "nodos": [
    {
      "id": "vestibulo",
      "nombre": "Vestíbulo",
      "xy": [0, 0],
      "vistas": {
        "0": "vistas/valle-verde-vestibulo-0.webp",
        "90": "vistas/valle-verde-vestibulo-90.webp",
        "180": "vistas/valle-verde-vestibulo-180.webp",
        "270": "vistas/valle-verde-vestibulo-270.webp"
      },
      "bloqueos": {"90": "Biblioteca · Abre pronto"},
      "salidas": {"0": {"a": "aula1", "etiqueta": "Entrar en el aula"}}
    },
    {
      "id": "aula1",
      "nombre": "Dentro del aula de 1.º",
      "xy": [0, 1],
      "sala": "aula1",
      "salidas": {
        "0": {"a": "estante1", "etiqueta": "Ir a la estantería"},
        "180": {"a": "vestibulo", "etiqueta": "Salir del aula", "atras": "Salir del aula"}
      }
    },
    {
      "id": "estante1",
      "nombre": "Estantería · Ciencias",
      "xy": [0, 2],
      "sala": "aula1",
      "estante": true,
      "escala": 3.75,
      "salidas": {"180": {"a": "aula1", "etiqueta": "Volver al aula", "atras": "Volver al aula"}}
    }
  ]
}
```

**interacciones.json**

```json
{
  "puestos": [
    {"materia": "1-eso/ciencias", "nodo": "estante1", "rumbo": 0, "pin": [50, 51], "accion": "ciencias", "orden": 50}
  ],
  "proximas": [],
  "pines": []
}
```

**catalogo.json**

```json
{
  "cursos": [{"id": "1-eso", "nombre": "1.º de ESO"}],
  "periodos": [{"id": "primer-trimestre", "nombre": "Primer trimestre", "abreviatura": "1.er trim."}],
  "materias": [
    {
      "curso": "1-eso",
      "id": "ciencias",
      "nombre": "Ciencias",
      "marca": "Cie.",
      "descripcion": "Experimentos breves sobre la materia y la energía.",
      "ayuda": "Experimentos breves con una hoja de apuntes y un reto final.",
      "hash": "ciencias-1eso",
      "entregas": [{"trimestre": "primer-trimestre", "recursos": ["ciencias.css", "ciencias.js"]}]
    }
  ]
}
```

La materia vive en `1-eso/ciencias/primer-trimestre/`, en la raíz del repositorio. Es la más pequeña que cumple el [contrato](../materias.md): una pregunta que cuenta para el progreso.

**1-eso/ciencias/primer-trimestre/materia.json**

```json
{
  "actividades": [
    {"id": "masa-hielo", "titulo": "El hielo que se funde", "tipo": "Experimento"}
  ],
  "acento": "#0b6e4f"
}
```

**1-eso/ciencias/primer-trimestre/cabecera.html**

```html
<link rel="stylesheet" href="ciencias.css">
```

**1-eso/ciencias/primer-trimestre/cuerpo.html**

```html
<template data-escenario>
  <section class="ciencias">
    <h2>El hielo que se funde</h2>
    <p>Un vaso cerrado contiene 100 g de hielo. ¿Cuánta agua habrá cuando se funda del todo?</p>
    <p>
      <button type="button" data-respuesta="90">90 g</button>
      <button type="button" data-respuesta="100">100 g</button>
      <button type="button" data-respuesta="110">110 g</button>
    </p>
    <p data-zona="explicacion"></p>
  </section>
</template>
<script src="ciencias.js"></script>
```

**1-eso/ciencias/primer-trimestre/ciencias.css**

```css
.ciencias{padding:24px;background:#fff8e6;color:#091536}
.ciencias button{min-width:72px;min-height:44px;font:inherit}
```

**1-eso/ciencias/primer-trimestre/ciencias.js**

```js
Materia.iniciar = function (escenario, contexto) {
  const explicacion = escenario.querySelector('[data-zona="explicacion"]')
  for (const boton of escenario.querySelectorAll('[data-respuesta]')) {
    boton.onclick = () => {
      const acierto = boton.dataset.respuesta === '100'
      explicacion.textContent = acierto
        ? 'Correcto: cambia el estado, pero la masa se conserva. Son 100 g de agua.'
        : 'Piensa en el vaso cerrado: no entra ni sale nada. Prueba otra vez.'
      contexto.anunciar(explicacion.textContent)
      if (acierto) contexto.marcarAprobada('masa-hielo')
    }
  }
}
```

Las ocho imágenes pueden ser provisionales. Esta orden, en Bash y desde la raíz, usa las de Camino de Clase hasta que tengas las tuyas:

```sh
for r in 0 90 180 270; do cp "vistas/Vista-uno-$r.webp" "vistas/valle-verde-vestibulo-$r.webp"; done
for r in 0 180; do cp aulas/aula-2eso.webp "aulas/valle-verde-aula1-$r.webp"; done
cp aulas/aula-2eso-este.webp aulas/valle-verde-aula1-90.webp
cp aulas/aula-2eso-oeste.webp aulas/valle-verde-aula1-270.webp
```

## Comprobar el resultado

1. Guarda los cuatro archivos en `centros/<id>/` y crea las imágenes y las materias que nombran. Para probar el recorrido sirven imágenes provisionales.
2. Ejecuta `CENTRO=<id> npm run build` con los [datos de privacidad de prueba](../crear-un-centro.md#4-compila-y-recorre-el-centro). Si un dato es incoherente, la compilación se detiene y dice qué campo hay que corregir. Pásale ese mensaje al asistente tal cual.
3. Recorre el centro entero con las flechas: gira en cada parada, entra y sal de cada aula y abre cada materia.

El [modelo de Blender](../demo.md) de Camino de Clase sirve de referencia para la altura y la lente de las cámaras. No hace falta Blender para crear un centro.

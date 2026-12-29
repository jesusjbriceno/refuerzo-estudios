# Crear un centro desde cero

De un fork a tu centro publicado. Primero montas un centro mínimo que funciona, con un vestíbulo, un aula y una materia; después lo cambias por el tuyo.

[1. Fork](#1-prepara-el-fork) · [2. Datos](#2-crea-los-datos-del-centro) · [3. Materia](#3-añade-la-primera-materia) · [4. Compilar](#4-compila-y-recorre-el-centro) · [5. Recorrido](#5-dibuja-tu-recorrido) · [6. Imágenes](#6-crea-tus-imágenes) · [7. Marca](#7-cambia-la-marca) · [8. Pruebas](#8-pasa-las-pruebas) · [9. Publicar](#9-publica) · [Referencia](#referencia-del-recorrido)

Necesitas Git, Node 24 y un editor. Las órdenes son para Bash; en Windows, usa WSL. No hace falta saber programar para el recorrido, pero sí algo de HTML y JavaScript para las materias. Si prefieres generarlos con un asistente de IA, usa la [colección de prompts](prompts/README.md) en los pasos 2, 3 y 6.

## 1. Prepara el fork

Haz un fork en GitHub, clónalo y crea una rama:

```sh
git clone https://github.com/<tu-usuario>/refuerzo-estudios.git
cd refuerzo-estudios
git switch -c mi-centro
npm ci
```

Elige un **id** para tu centro: minúsculas, números y guiones. Esta guía usa `valle-verde`, el del ejemplo.

**Conserva `centros/camino-de-clase/`, sus materias y sus imágenes.** Las pruebas del núcleo los usan como referencia. No se publican en tu sitio: solo sale lo que nombran los datos de tu centro.

## 2. Crea los datos del centro

```sh
mkdir -p centros/valle-verde
```

Copia ahí los cuatro primeros archivos del [ejemplo completo](prompts/centro.md#ejemplo-completo):

| Archivo | Qué describe |
| --- | --- |
| `centro.json` | Nombre, dirección web, año, autoría, repositorio, descripción e imágenes de portada y de materia |
| `navegacion.json` | El recorrido: aulas, paradas, vistas y pasos |
| `interacciones.json` | Dónde está cada materia dentro del recorrido |
| `catalogo.json` | Cursos, periodos y materias |

En `centro.json`:

- `url` termina en `/`.
- `repositorio` es el de tu fork. El pie, la ayuda y la privacidad enlazan ahí.
- `imagenes` admite JPG, PNG y WebP, con rutas sin espacios ni `?v=`.
- `ayuda` y `privacidad` son opcionales. Mira los de [Camino de Clase](../centros/camino-de-clase/centro.json).

Hay un quinto archivo opcional, `arte.json`, para la [galería de ilustraciones](arquitectura.md#galería-de-arte). Sin él no hay galería y nada falla.

Crea también las ocho imágenes provisionales con la [orden que cierra el ejemplo](prompts/centro.md#ejemplo-completo). Son de Camino de Clase, así que sus rótulos no coincidirán con tu materia hasta que las sustituyas en el paso 6.

## 3. Añade la primera materia

Cada entrega vive en `<curso>/<materia>/<trimestre>/`, en la raíz del repositorio. La del ejemplo es `1-eso/ciencias/primer-trimestre/`:

```sh
mkdir -p 1-eso/ciencias/primer-trimestre
```

Copia ahí los cinco archivos de la materia que trae el [ejemplo](prompts/centro.md#ejemplo-completo):

| Archivo | ¿Va en `recursos` del catálogo? |
| --- | --- |
| `materia.json`, `cuerpo.html` y `cabecera.html` | No. Son obligatorios en toda entrega |
| `ciencias.css`, `ciencias.js` y cualquier otro que use la página | Sí |

Para que aparezca, la materia necesita una entrada en `catalogo.json` y un puesto en `interacciones.json`; el ejemplo ya las tiene. No edites `comun/materias.js`.

Cuando escribas las tuyas, sigue el [contrato de una materia](materias.md): qué pone el núcleo, los apuntes, el progreso y la accesibilidad.

## 4. Compila y recorre el centro

`CENTRO` elige qué centro se compila. **Sin esa variable se compila Camino de Clase**, así que expórtala en cada terminal nueva. La política de privacidad también exige cuatro datos; para probar, basta con unos ficticios:

```sh
export CENTRO=valle-verde
export PRIVACIDAD_RESPONSABLE=Prueba PRIVACIDAD_NIF=00000000T
export PRIVACIDAD_DOMICILIO=Prueba PRIVACIDAD_EMAIL=prueba@example.org
npm run build
npm run dev
```

Abre `http://localhost:4321/`. Pulsa ↑ para entrar en el aula, ↑ para acercarte a la estantería y ↑ otra vez para abrir Ciencias. Si cambias los datos del centro o los archivos de una materia, detén `npm run dev` con `Ctrl+C` y vuelve a lanzarlo.

Si un dato no cuadra o falta un archivo, la compilación se detiene y lo nombra:

| Mensaje | Qué hacer |
| --- | --- |
| `No existe el centro «…»` | Revisa `CENTRO` y el nombre de la carpeta |
| `Datos del centro inválidos` | Corrige los campos que enumera |
| `Faltan archivos del centro «…»` | Crea los archivos de la lista o quítalos del JSON indicado entre paréntesis |
| `Faltan datos de privacidad` | Exporta las variables `PRIVACIDAD_*` |

Ya tienes un centro que funciona. Guárdalo en un commit antes de seguir.

## 5. Dibuja tu recorrido

Dibújalo antes en papel: un punto por parada y una línea por paso. Con cuatro o cinco paradas basta para empezar.

1. **Coloca las paradas en una cuadrícula.** `xy` es `[este, norte]`: ir al norte suma en el segundo número e ir al este, en el primero. Solo importa la dirección, no la distancia.
2. **Une las paradas con `salidas`.** La clave es el rumbo: `0` norte, `90` este, `180` sur y `270` oeste. Cada paso es de un solo sentido, así que añade también la vuelta.
3. **Pon cuatro `vistas` a cada parada**, una por rumbo, aunque alguna mire a una pared.
4. **Explica los pasos cerrados con `bloqueos`**, en rumbos que no tengan salida.

### Conectar un aula con el pasillo

Un aula es una `sala` más sus paradas. Son cuatro piezas:

1. En `salas`, la sala, con cuatro `fondos` (sus paredes) y una `entrada`: la parada a la que se llega al cruzar la puerta.
2. En `nodos`, la parada de entrada, con `sala` y sin `vistas`: usa los fondos.
3. En la parada del pasillo, una salida hacia la entrada; en la entrada, otra de vuelta. **Esa salida al pasillo es la puerta**, y la pared opuesta pasa a ser el frente del aula.
4. Delante del frente, la parada de la estantería, con `"estante": true` y `escala`, a un paso de la entrada.

En el ejemplo, la puerta del aula está al sur (`180`), así que el frente es el norte (`0`):

```text
estante1  [0, 2]   estantería, primer plano del frente
   ↑ 0   ↓ 180
aula1     [0, 1]   entrada de la sala
   ↑ 0   ↓ 180     la puerta
vestibulo [0, 0]   pasillo
```

Dentro de un aula se gira para ver las paredes laterales, pero no hacia la puerta: para salir, se mira al frente y se retrocede con ↓.

### Colocar una materia

Un puesto une una materia del catálogo con una parada y un rumbo:

- **En la estantería:** `nodo` es la parada `estante` y `rumbo`, el del frente. Puede haber varias; se cambia de una a otra con ← y →.
- **En una pared lateral:** `nodo` es una parada propia de la sala, a un paso de la entrada en ese rumbo. Lleva `pared`, el rótulo, y `atajo`, el lugar de su pin en la vista frontal. Biología y Filosofía de [Camino de Clase](../centros/camino-de-clase/interacciones.json) son ejemplos.

La [referencia](#referencia-del-recorrido) detalla todos los campos.

### Invisible Engine

El motor de este recorrido tiene un proyecto hermano, [Invisible Engine](https://github.com/jesusjbriceno/invisible-engine), dedicado solo a visitar espacios con imágenes. Su editor, [Studio](https://engine.universo-invisible.es/studio/), permite colocar posiciones, unirlas y probar el paseo en el navegador sin instalar nada. Sirve para ensayar la distribución y las fotos antes de escribir los datos.

También puedes traerte ese recorrido:

1. En Studio, pulsa **Exportar escenario** y guarda `escenario.json` en la raíz del repositorio. Un borrador guardado no sirve.
2. Si ya tienes `centros/valle-verde/navegacion.json`, el del ejemplo, bórralo o cámbiale el nombre: la orden no sobrescribe nada.
3. Ejecuta:

   ```sh
   npm run importar-studio -- escenario.json --centro valle-verde
   ```

4. Borra `escenario.json`: lleva dentro todas las imágenes y no hace falta subirlo.

Obtienes `centros/<id>/navegacion.json`, con las paradas y sus pasos, y una imagen por vista en `vistas/<id>-<parada>-<rumbo>`. El resto se escribe a mano:

| Qué | Dónde |
| --- | --- |
| Identidad y catálogo | `centro.json` y `catalogo.json`. En `centro.json`, `imagenes` tiene que nombrar archivos que existan |
| Aulas y estanterías | `navegacion.json`: todas las paradas llegan como pasillo, con `salas` vacía. Sigue [Conectar un aula con el pasillo](#conectar-un-aula-con-el-pasillo) |
| Textos de los botones, zonas y pasos cerrados | `etiqueta`, `atras`, `zona` y `bloqueos` en `navegacion.json` |
| Lugar de cada materia | `interacciones.json`: los puestos del ejemplo nombran paradas que ya no existen |

La orden rechaza, explicando el motivo y sin escribir nada:

- Escenarios que no sean de la versión 1, como los 3D.
- Paradas sin sus cuatro vistas, aunque Studio permita exportarlas.
- Imágenes que no vayan incrustadas en JPG, PNG o WebP, o que pasen de unos 12 MB. Un escenario capturado desde Blender guarda las imágenes aparte: móntalo antes en Studio.
- Archivos de más de 256 MB o con más de 2000 paradas.

Las cartelas y las imágenes a mitad de giro no se importan, porque este recorrido no las muestra. La orden dice cuántas omite. Las fotos se copian tal cual. Si alguna pesa más de 500 KB o no es horizontal, la orden avisa y la importa igualmente: corrígela con las [reglas del paso 6](#6-crea-tus-imágenes).

## 6. Crea tus imágenes

Haz una lista con todas las que nombra `navegacion.json`: cuatro por parada de pasillo y cuatro por aula. Una misma imagen puede servir para varios rumbos.

| Regla | Detalle |
| --- | --- |
| Carpeta y nombre | `vistas/<id>-<parada>-<rumbo>.webp` y `aulas/<id>-<aula>-<rumbo>.webp`, sin espacios ni tildes. Es una convención: vale cualquier ruta que coincida con el JSON |
| Formato | WebP por su peso. JPG y PNG también funcionan |
| Tamaño | Horizontal, 16:9, 828 × 466 px o más, y unos 120–270 KB |
| Cámara | Misma altura y misma lente en todas. Lo que se ve al fondo debe aparecer al llegar |
| Estantería | No tiene imagen propia: se amplía el fondo del aula. Coloca lo importante a un tercio de la altura, desde arriba |

Puedes conseguirlas de varias formas:

- **Ilustraciones con IA:** los [prompts de ilustraciones](prompts/ilustraciones.md) explican cómo mantener la coherencia entre vistas.
- **Fotos propias:** desde un punto fijo de cada parada, una por rumbo. Sin personas y con permiso del lugar.
- **Un modelo 3D propio:** una cámara por parada y rumbo, a la altura de los ojos. Invisible Engine puede [capturar un recorrido desde Blender](https://github.com/jesusjbriceno/invisible-engine/blob/main/docs/captura-blender.md).

Con fotos o capturas, puedes montar el recorrido en Studio e [importarlo](#invisible-engine) con sus imágenes.

`modelo/mapa.py` no sirve para tu edificio: genera el instituto de Camino de Clase, con sus pasillos, rótulos y cámaras escritos en el código. El [modelo](demo.md) sí es útil como referencia de altura y lente.

Anota en [NOTICE](../NOTICE) la procedencia de cada imagen y, si es el caso, la ayuda de la IA.

### Cuándo cambiar `?v=`

En `navegacion.json`, una ruta puede terminar en `?v=1`. Es la versión de esa imagen, para que el navegador no siga enseñando la copia que ya tiene guardada.

- **Sustituyes una imagen y conservas el nombre:** sube el número en todos los sitios donde aparezca, por ejemplo de `?v=1` a `?v=2`. Si no llevaba, añade `?v=1`.
- **Es una imagen nueva o con otro nombre:** no hace falta.

No lo uses en `centro.json`. Los CSS y JavaScript se versionan solos.

## 7. Cambia la marca

| Qué | Dónde |
| --- | --- |
| Logotipo de la portada, horizontal (el actual mide 960 × 320 px) | `logo.webp` |
| Icono de la pestaña | `favicon.svg` |
| Nombre y descripción del paquete | `package.json` y `package-lock.json` |
| Nombre del flujo, de la imagen de prueba y del ZIP | `.github/workflows/ci.yml` |
| Presentación del proyecto | `README.md` y `README.en.md` |
| Redirección de Matemáticas de 1.º a 2.º ESO | `deploy/nginx.conf` |

**Borra esa redirección:** es historia de Camino de Clase y, si publicas `1-eso/matematicas/primer-trimestre/`, la dejaría inaccesible. Son los dos bloques `location` de `/1-eso/matematicas/primer-trimestre`.

**No cambies:**

- `LICENSE`, `LICENSE-CONTENT.md` ni los créditos de `NOTICE`; añade los tuyos. El pie de tu sitio enlaza «Basado en Camino de Clase» por la misma razón.
- El prefijo `caminodeclase` de las claves de progreso y de las cachés (`comun/` y `scripts/sw.template.js`). Es interno y, si cambia, quien ya use tu sitio pierde lo guardado.
- El enlace **Pasillo** del cuaderno de accesos. Lleva al `alias` llamado `pasillo` y, si no lo declaras, al inicio.

## 8. Pasa las pruebas

Con `CENTRO` exportada, como en el paso 4:

```sh
npm test
```

Se ejecutan las pruebas del núcleo, que sirven para cualquier centro, y las de `tests/<id>/`, si creas esa carpeta para las tuyas. Las de `tests/camino-de-clase/` no se ejecutan.

Después recorre el sitio compilado con teclado y con un móvil en vertical: gira en cada parada, entra y sal de cada aula y abre cada materia. Las [pruebas de navegador](../CONTRIBUTING.md) `tests/materia-api.cjs` y `tests/foco.cjs --dist` también valen para tu centro.

### Integración continua

En tu fork de GitHub:

1. Activa los flujos en la pestaña **Actions**; en un fork empiezan desactivados.
2. En **Settings → Secrets and variables → Actions → Variables**, crea `CENTRO` con tu id. Es una variable, no un secreto. Sin ella se comprueba Camino de Clase.

La integración continua usa datos de privacidad ficticios. El ZIP que genera sirve para revisar el sitio, no para publicarlo.

## 9. Publica

El resultado es un sitio estático, sin cuentas ni base de datos. Sírvelo en la raíz de un dominio o subdominio: las páginas de error usan rutas absolutas.

1. **Prepara la privacidad.** Sigue [Preparar el aviso](privacidad.md#preparar-el-aviso): copia `.env.example` a `.env.prod` y rellena los datos reales de quien responde del sitio. Serán públicos en la página de privacidad. `.env.prod` no se sube a Git.
2. **Abre una terminal nueva.** Las variables de prueba del paso 4 tienen prioridad sobre `.env.prod`, también con Docker, y publicarías los datos ficticios.
3. **Elige cómo servirlo.**
   - **Con Docker:** añade `CENTRO=valle-verde` a `.env.prod` y ejecuta:

     ```sh
     docker compose --env-file .env.prod up --build -d
     ```

     Queda en el puerto 3014, con Nginx, las páginas de error y las cachés configuradas. Los detalles están en la [guía de despliegue](despliegue.md).
   - **Con otro alojamiento estático:** ejecuta `CENTRO=valle-verde npm run build` y sube el contenido de `dist/`. Las páginas de error y las cachés dependen de cómo se configure ese servidor.
4. **Comprueba lo publicado:** el nombre del centro, el pie, la privacidad con tus datos, una materia y el recorrido completo.

`npm run build` lee la privacidad de `.env.prod`, pero no `CENTRO`: fuera de Docker tiene que estar en el entorno.

Para numerar tus versiones, consulta [Preparar una versión](releases.md).

## Referencia del recorrido

La fuente es [scripts/esquemas.mjs](../scripts/esquemas.mjs). Los rumbos son `0`, `90`, `180` y `270`: van entre comillas cuando son claves y sin ellas en `rumbo`. Los campos desconocidos se ignoran sin avisar, así que revisa la ortografía.

### navegacion.json

| Campo | Obligatorio | Qué es |
| --- | --- | --- |
| `version` | Sí | Siempre `1` |
| `titulo` | Sí | Nombre del recorrido |
| `inicio` | Sí | `{"nodo": "…", "rumbo": 0}`: dónde empieza la visita |
| `alias` | Sí, puede ser `{}` | Enlaces directos: `{"aula": "aula1"}` hace que `#aula` lleve a esa parada |
| `salas` | Sí, puede ser `[]` | Las aulas |
| `nodos` | Sí | Las paradas |

**Cada sala** lleva `id`, `nombre`, `entrada` (una parada de esa sala) y `fondos` con los cuatro rumbos. Todo es obligatorio.

**Cada parada** de `nodos`:

| Campo | Obligatorio | Qué es |
| --- | --- | --- |
| `id`, `nombre` | Sí | El `id` no se repite |
| `xy` | Sí | `[este, norte]`. Dos paradas unidas comparten uno de los dos números |
| `salidas` | Sí, puede ser `{}` | Por rumbo, hacia dónde se avanza. La dirección tiene que coincidir con `xy` |
| `vistas` | Sí, fuera de un aula | Las cuatro imágenes. Dentro de un aula se usan los `fondos` |
| `sala` | En las paradas de un aula | `id` de la sala |
| `zona` | No | Texto que se muestra como lugar en vez de `nombre`. Útil si varias paradas son el mismo sitio |
| `bloqueos` | No | Por rumbo, por qué no se puede pasar: «Biblioteca · Abre pronto». Sin él se lee «Sin paso» |
| `atras` | No | Texto del botón de retroceder, ya desactivado, cuando no hay salida a la espalda |
| `estante` | No | `true` en el primer plano de una estantería |
| `escala` | No | Ampliación del fondo; `1` si falta. En el ejemplo, `3.75`. En una estantería solo se aplica si hay una materia |
| `intermedias` | No | Imágenes a mitad de giro, con las claves `45`, `135`, `225` y `315`. Se validan y se publican, pero **el recorrido todavía no las muestra**: puedes omitirlas |

**Cada salida**, por ejemplo `"0": {"a": "aula1", "etiqueta": "Entrar en el aula"}`:

| Campo | Obligatorio | Qué es |
| --- | --- | --- |
| `a` | Sí | Parada de destino |
| `etiqueta` | No | Texto del botón de avanzar. Si falta, «Avanzar por el pasillo» |
| `atras` | No | Texto del botón de retroceder cuando se sale de espaldas por aquí. Con `false`, no se puede retroceder por esta salida |

Retroceder usa la salida que queda a la espalda. En el aula del ejemplo, mirando al norte, se sale por la salida `180`, y su `atras` es lo que se lee en el botón: «Salir del aula».

### interacciones.json

Tiene tres listas obligatorias, que pueden estar vacías. Todo `pin` es `[horizontal, vertical]`, en porcentaje de la imagen desde la esquina superior izquierda.

**`puestos`**, dónde está cada materia:

| Campo | Obligatorio | Qué es |
| --- | --- | --- |
| `materia` | Sí | `<curso>/<id>`, como en el catálogo |
| `nodo`, `rumbo` | Sí | Desde dónde se abre |
| `pin` | Sí | Lugar del botón |
| `accion` | Sí | Nombre interno que no se repite. No uses `avanzar`, `retroceder`, `girarIzq` ni `girarDer` |
| `orden` | No | En una estantería, el centro horizontal del primer plano, en porcentaje, y el orden entre materias. Si falta, se usa el primer número de `pin` |
| `pared` | No | Rótulo de una materia que está en una pared lateral. Exige `atajo` |
| `atajo` | Con `pared` | Lugar de su pin en la vista frontal del aula |

**`proximas`** anuncia materias que aún no existen: `id`, `nombre` y `pin`. Se ven apagadas en la vista frontal de **todas** las aulas y desaparecen al publicar una materia con ese `id`, ese `nombre` o ese lugar.

**`pines`** añade botones de movimiento a una vista: `nodo`, `rumbo`, `pin`, `texto` y `accion` (`avanzar`, `retroceder`, `girarIzq` o `girarDer`). La compilación no comprueba que `nodo` exista.

La compilación rechaza dos materias, o una materia y un anuncio, que estén a menos de 10 puntos en horizontal y en vertical dentro de la misma vista.

### Cómo probar el recorrido

La compilación detecta paradas que no existen, direcciones que no cuadran con `xy`, vistas sin declarar, archivos que faltan y pines demasiado próximos. No detecta una vuelta olvidada, un `bloqueo` en un rumbo con salida ni una imagen equivocada. Para eso, recórrelo:

- [ ] En cada parada, gira cuatro veces a la derecha: vuelves a la vista de partida.
- [ ] Avanza y retrocede por cada paso: regresas al mismo sitio y con el mismo rumbo.
- [ ] En cada aula, mira las dos paredes laterales, acércate a la estantería y sal.
- [ ] Abre cada materia desde su pin y desde **Accesos**, y vuelve a la estantería.
- [ ] Abre cada `alias` en la dirección, por ejemplo `/#aula`.

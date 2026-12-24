# Colaborar en Camino de Clase

[English quick start](README.en.md) · [Roadmap](ROADMAP.md) · [Código de conducta](CODE_OF_CONDUCT.md)

Aceptamos propuestas en español e inglés. Puedes aportar una explicación mejor sin escribir código. We welcome issues and pull requests in English or Spanish, including classroom feedback without code.

## Para docentes y estudiantes

Abre una [propuesta didáctica](https://github.com/jesusjbriceno/refuerzo-estudios/issues/new?template=contenido.md). Describe el curso, el objetivo observable, la idea que suele confundirse y cómo verificar la respuesta. Aporta tu propio ejemplo o una fuente con permiso de reutilización. No incluyas fotografías de alumnos, nombres, calificaciones ni páginas escaneadas de manuales.

Por ejemplo, en Movimiento un alumno puede confundir velocidad final cero con distancia cero. Propón que prediga la distancia al frenar desde 72 km/h con −4 m/s². Al cabo de 5 s la velocidad llega a cero. El triángulo de la gráfica tiene área 5 × 20 / 2 = 50 m. Una buena pista invita a calcular esa área antes de mostrar la solución.

Para otra asignatura, indica qué cambiará el estudiante y qué observará. Una propuesta de Lengua podría comparar dos puntuaciones de una misma frase y explicar el cambio de sentido. Es una idea para explorar.

## Para desarrollo, diseño y revisión

1. Crea un fork y una rama corta, por ejemplo `git switch -c mejora/pista-frenada`. Reproduce el caso de partida siguiendo el [README](README.md).
2. Cambia una unidad didáctica o comportamiento por PR. Consulta la [arquitectura](docs/arquitectura.md). Documenta fuentes, supuestos, unidades, licencias y cambios de progreso cuando proceda.
3. Ejecuta las pruebas desde la raíz con Node 24. Prepara los valores de demostración de [privacidad](docs/privacidad.md) y parte de un directorio `.compilado` vacío. Para la prueba visual puedes usar el Chromium que instala Playwright. La instalación opcional se mantiene en un subdirectorio ignorado.

```sh
npm ci
npm test
npm install --prefix tests --no-save --package-lock=false playwright@1.56.1
npx --prefix tests playwright install chromium
PRIVACIDAD_RESPONSABLE=Demo PRIVACIDAD_NIF=X PRIVACIDAD_DOMICILIO=X PRIVACIDAD_EMAIL=a@example.org npm run build
node tests/navegador.cjs --dist
node tests/biologia.cjs --dist
node tests/lengua.cjs --dist
node tests/matematicas-2eso.cjs --dist
node tests/sinconexion.cjs --dist
node tests/compatibilidad.cjs
```

Para probar el uso sin conexión, sirve `dist` por HTTP (no abras `file://`, que no registra el service worker) y visita el inicio y una materia. El botón **Guardar para estudiar sin conexión** descarga esa materia; después puedes cortar la red o dejar el servidor colgado y recargar: la página debe abrir lo guardado en unos segundos. La prueba `tests/sinconexion.cjs --dist` automatiza ese recorrido con un servidor local que puede fallar o colgar las peticiones, y también comprueba que `file://` sigue funcionando.

`npm run build` ejecuta `scripts/distribuir.mjs --salida .compilado`, compila `src/` con Astro y pasa `scripts/relativizar.mjs dist` para dejar las URL relativas. `npm run dev` hace lo mismo con `.compilado` y arranca `astro dev`: sirve `/`, `/ayuda/`, `/privacidad/` y las materias (ver `docs/arquitectura.md`).

Las pruebas de compatibilidad usan las etiquetas locales v0.1.0 y v0.4.0 con perfiles temporales de Chrome. La portada vive en `src/pages/index.astro`, la ayuda en `src/pages/ayuda/index.astro` con su layout `src/layouts/Documento.astro`, la privacidad en `src/pages/privacidad/index.astro` con los datos de `scripts/privacidad.mjs`, y los errores en `src/pages/[codigo].astro` con `src/layouts/Error.astro`. Las materias se editan en `4-eso/<materia>/<trimestre>/cuerpo.html` (cuerpo HTML) y `cabecera.html` (estilos propios), y Astro las compila con `src/layouts/Materia.astro` y `src/pages/[...materia]/index.astro`; ninguna materia guarda un `index.html` de origen. El contrato de una materia, con sus archivos, el registro en el centro y el prompt para generar contenido, está en [docs/materias.md](docs/materias.md). Git normaliza los textos a LF.

El registro de materias no se edita en `comun/materias.js`: se deriva de `centros/<id>/catalogo.json` (datos académicos, entregas y compatibilidad) y de los `puestos` de `centros/<id>/interacciones.json` (posición y orden en el aula). Las páginas de Astro incrustan ambos datos al compilar para que el navegador funcione también desde `file://`.

La prueba en Chrome incluye la [caracterización del recorrido](tests/recorrido.cjs). Compara el inicio, los enlaces directos y lo que muestra cada una de las 36 poses (zona, botones y pines) con `tests/recorrido.esperado.json`. Si cambias el recorrido a propósito, ejecuta `node tests/recorrido.cjs --dist --actualizar` y revisa el diff de la referencia antes de confirmarlo.

Si usas Chrome instalado, define `CHROME_PATH` con la ruta del ejecutable en lugar de instalar Chromium. Para actualizar las capturas ejecuta `node tests/navegador.cjs --dist --capturas` y revisa las diferencias en [la demo](docs/demo.md). Usa un perfil de prueba.

4. Revisa teclado, móvil, movimiento reducido y los valores límite de los controles afectados. Para corregir una fórmula, incluye el cálculo independiente y una prueba que detecte el error anterior.
5. Abre la solicitud de cambios con las comprobaciones realizadas y las pendientes. Mantén fuera de Git las notas operativas, credenciales y datos personales. Comunica riesgos por la [vía privada](SECURITY.md).

Al aportar material debes poder distribuirlo bajo las [licencias del proyecto](README.md#licencias-y-atribución). Para imágenes añade procedencia, autoría, modificaciones y uso de IA cuando corresponda. En la revisión se comprobarán precisión, accesibilidad, derechos y archivos incluidos en el paquete.

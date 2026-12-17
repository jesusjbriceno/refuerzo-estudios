# Preparar una versión

[SemVer](https://semver.org/lang/es/) · [Historial](../CHANGELOG.md) · [Flujo de GitHub](../.github/workflows/ci.yml)

La última versión publicada es [0.1.0](https://github.com/jesusjbriceno/refuerzo-estudios/releases/tag/v0.1.0). VERSION indica el objetivo de desarrollo. Consulta las [releases publicadas](https://github.com/jesusjbriceno/refuerzo-estudios/releases) para saber qué se ha distribuido.

El contrato público incluye las rutas de acceso a los materiales y el significado de los datos guardados. Durante 0.x, aumenta el segundo número para añadir salas o cambiar esos contratos y el tercero para correcciones compatibles. Documenta cualquier ruptura y su migración. Desde 1.0.0, sube el mayor para incompatibilidades, el menor para funciones compatibles y el parche para correcciones.

1. Revisa las pruebas y la [demostración](demo.md). Revisa también el ZIP generado por la integración continua en main.
2. Actualiza VERSION y convierte el bloque pendiente del historial en un encabezado como `## [0.1.0] - AAAA-MM-DD` con la fecha real. Añade un nuevo bloque pendiente y fusiona los cambios revisados.
3. En el commit aprobado, crea y sube únicamente la etiqueta correspondiente, por ejemplo `git tag -a v0.1.0 -m "Cambio de Clase 0.1.0"` y `git push origin v0.1.0`.
4. La automatización verifica etiqueta, versión e historial, ejecuta las pruebas y crea un borrador con el ZIP. Requiere permiso de escritura de contenidos en el trabajo de release. Si falla, revisa el registro antes de reintentar. No muevas una etiqueta publicada.
5. Contrasta las notas con el historial. Descomprime el ZIP en una carpeta nueva, abre index.html, entra en Física y revisa créditos y recursos. Publica el borrador manualmente. El despliegue del servidor sigue un proceso independiente.

Para preparar solo los archivos locales, ejecuta `node scripts/distribuir.mjs` en una copia limpia con Node 24. Si dist ya contiene archivos, conserva o mueve esos archivos antes de repetir. La lista de distribución es explícita. Actualízala al incorporar recursos o materias.

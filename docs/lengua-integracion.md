# Lengua de 4.º ESO · Primera evaluación

Entrega con la API de la materia (T6, `Materia.iniciar`). La carpeta de contenido es `4-eso/lengua/primer-trimestre/`. La integración registró la materia en el catálogo del centro, le dio un puesto en la estantería del aula (nodo `3`, junto a Física y Matemáticas B) y añadió la prueba del escenario `tests/camino-de-clase/lengua.cjs` a la CI.

En la entrega del catálogo se necesitan estos campos, además de los datos de ubicación del centro. Los JSON de datos se listan también en `recursos`, como exige el contrato:

```json
{
  "trimestre": "primer-trimestre",
  "datos": ["banco"],
  "recursos": ["lengua.css", "actividades.js", "banco.json", "autores.jpg"]
}
```

El compilador consume `materia.json`, `cabecera.html`, `cuerpo.html` y los datos de `banco.json`. La interfaz monta cada sala una vez. Al cambiar de sala mantiene la ronda en memoria. Tras recargar recupera la última sala y empieza una ronda nueva. El núcleo gestiona los aprobados.

| Id | Condición de superación |
|---|---|
| plumas | Identificar las nueve firmas con reintentos |
| carta | Acertar al menos seis de ocho fragmentos |
| taller | Construir y clasificar doce palabras |
| hilos | Resolver quince relaciones en cinco casos |

La galería muestra los retratos de `autores.jpg` (ver más abajo). Las seis actividades restantes del plan aún no se registran.

## Prueba del escenario

`node tests/camino-de-clase/lengua.cjs` recorre las cuatro salas contra la página compilada (`npm run build` primero), en Chromium a 1280×800, 844×390 y 390×844, comprueba los avisos, el chip del cuaderno y que al recargar se recupera la sala activa. La CI la ejecuta tras `materia-api.cjs`.

La galería de «Nueve plumas» toma cada retrato de `autores.jpg`, una lámina de 3×3 de 1200 px (400 px por casilla, sin márgenes), en el mismo orden que `banco.plumas.autores`, fila a fila. Si se cambian, se añaden o se reordenan autores, hay que regenerar la lámina en ese mismo orden.

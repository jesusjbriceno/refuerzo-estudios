# Lengua de 4.º ESO · Primera evaluación

Entrega con la API de la materia (T6, `Materia.iniciar`). La carpeta de contenido es `4-eso/lengua/primer-trimestre/`. No incluye cambios de catálogo, estantería ni núcleo: el registro de la materia está en el catálogo del centro y la prueba del escenario en `tests/lengua.cjs`.

En la entrega del catálogo se necesitan estos campos, además de los datos de ubicación del centro. Los JSON de datos se listan también en `recursos`, como exige el contrato:

```json
{
  "trimestre": "primer-trimestre",
  "datos": ["banco"],
  "recursos": ["lengua.css", "actividades.js", "banco.json"]
}
```

El compilador consume `materia.json`, `cabecera.html`, `cuerpo.html` y los datos de `banco.json`. La interfaz monta cada sala una vez. Al cambiar de sala mantiene la ronda en memoria. Tras recargar recupera la última sala y empieza una ronda nueva. El núcleo gestiona los aprobados.

| Id | Condición de superación |
|---|---|
| plumas | Identificar las nueve firmas con reintentos |
| carta | Acertar al menos seis de ocho fragmentos |
| taller | Construir y clasificar doce palabras |
| hilos | Resolver quince relaciones en cinco casos |

La galería usa iniciales. Falta integrar la lámina de retratos. Las seis actividades restantes del plan aún no se registran.

## Prueba del escenario

`node tests/lengua.cjs` recorre las cuatro salas contra la página compilada (`npm run build` primero), en Chromium a 1280×800, 844×390 y 390×844, comprueba los avisos, el chip del cuaderno y que al recargar se recupera la sala activa. La CI la ejecuta tras `materia-api.cjs`.

# Conversaciones de Filosofía

El [café](../4-eso/filosofia/primer-trimestre/cafe.json) usa JSON UTF-8 y se carga por HTTP en las fuentes. La distribución incluye una copia incrustada en la página. Los textos se muestran como texto plano. Cada opción dirige a otro nodo por su identificador.

## Contrato de la versión 1

- `personajes` contiene los nombres en el orden de las filas del retrato, empezando en cero.
- `mesas` contiene una entrada por personaje y un debate final. Cada entrada tiene `inicio` (identificador de nodo), `titulo` y `nota` de repaso.
- `nodos` asocia identificadores estables con `personaje` (fila), `expresion` (columna 0 pensativa, 1 escéptica o 2 sonriente), `texto` y `opciones`. Cada opción contiene `texto` y `destino`. Una lista vacía termina la conversación.
- El lector actual usa una lámina de tres filas y tres columnas. El progreso guarda únicamente identificadores de inicio completados si el alumno lo solicita.

Ejecutar `node --test tests/camino-de-clase/filosofia.test.mjs` para comprobar referencias, accesibilidad de cada nodo y existencia de caminos de salida.

## Futuro editor independiente

Usar este café como caso de prueba para importar, editar y exportar sin perder conexiones ni cambiar identificadores. Permitir previsualizar ramas y localizar errores antes de exportar. Para otros proyectos conviene separar las referencias a retratos de los índices y permitir distintas cantidades de personajes. YAML podría ser una opción de edición que se convierta a JSON al exportar.

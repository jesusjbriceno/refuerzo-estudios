# Prompts para crear tu propio centro

Colección para quien hace un fork de Camino de Clase y quiere montar su centro virtual con ayuda de un asistente de IA. Cada prompt se copia, se rellenan los campos entre `<>` y se envía con los documentos que indica.

| Paso | Prompt | Qué obtienes | Adjunta |
| --- | --- | --- | --- |
| 1 | [Centro y plano](centro.md) | Los JSON de `centros/<id>/`: identidad, recorrido, puestos y catálogo | [Datos de un centro](../arquitectura.md#datos-de-un-centro) |
| 2 | [Ilustraciones](ilustraciones.md) | Vistas del recorrido, aulas, escenas de materia, láminas de retratos y los datos de la galería | Una imagen de tu estilo, si ya la tienes |
| 3 | [Materia](materia.md) | Una materia completa que cumple el contrato | [Contrato de una materia](../materias.md) |
| 4 | [Auditoría](auditoria.md) | Un informe con lo que hay que corregir antes de integrar lo generado | El paquete recibido y [el contrato](../materias.md) |

El orden importa: el plano dice qué vistas hay que dibujar y el catálogo, qué materias hay que generar. La auditoría se pasa a cada entrega, y mejor en una conversación distinta de la que la generó.

## Antes de empezar

[Crear un centro desde cero](../crear-un-centro.md) explica el proceso completo, del fork a la publicación, y todos los campos del recorrido. Estos prompts ayudan en sus pasos 2, 3 y 6.

1. Haz un fork, clónalo y crea una rama. Necesitas Node 24.
2. Elige un identificador para tu centro, en minúsculas y con guiones, y crea `centros/<id>/`. Conserva `centros/camino-de-clase/` y sus materias: varias pruebas las usan como referencia.
3. Compila siempre con `CENTRO=<id>`. Antes, prepara los datos de [privacidad](../privacidad.md).

Si dibujas el recorrido con [Invisible Engine Studio](https://engine.universo-invisible.es/studio/), exporta `escenario.json` y pásalo a `centros/<id>/navegacion.json` y `vistas/` con `npm run importar-studio -- escenario.json --centro <id>`. La [guía](../crear-un-centro.md#invisible-engine) explica qué importa y qué queda por escribir a mano.

## Reglas comunes

- **Revisa lo que recibes.** Un asistente puede equivocarse en un dato, una solución o una licencia. Quien publica responde del contenido.
- **No compartas datos personales.** Ni nombres, fotos, calificaciones o trabajos de estudiantes, ni los datos privados de tu configuración.
- **Usa materiales propios o con permiso.** No adjuntes páginas escaneadas de manuales ni pidas imitar a un artista vivo.
- **Declara la ayuda de la IA.** Anota en `NOTICE` qué se generó, con qué herramienta y bajo qué licencia. Conserva los créditos de Camino de Clase en lo que reutilices.

## Qué queda fuera de los datos del centro

La descripción de la portada, las imágenes (`centro.imagenes`), los textos de la ayuda y la privacidad (`centro.ayuda` y `centro.privacidad`), y la ayuda de cada materia viven en `centros/<id>/centro.json` y `catalogo.json`. Estos elementos siguen en el código y se cambian a mano en un fork:

- Los avisos de falta de conexión (`scripts/sw.template.js`). El aviso de giro y la página sin conexión ya usan el nombre de tu centro.
- El logotipo (`logo.webp`) y el icono (`favicon.svg`).
- La redirección de Matemáticas (`deploy/nginx.conf`), propia de Camino de Clase.

La lista completa, con lo que conviene no tocar, está en [Cambia la marca](../crear-un-centro.md#7-cambia-la-marca).

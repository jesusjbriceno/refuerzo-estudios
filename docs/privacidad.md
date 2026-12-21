# Privacidad en cada instalación

El sitio funciona sin cuentas, analítica, anuncios ni cookies de aplicación. En Física, Matemáticas B y Biología, antes de pulsar Guardar o Recuperar no se consulta ni escribe el progreso. El almacenamiento local sirve exclusivamente para reanudar el repaso solicitado. No se genera un identificador de alumno ni un registro de consentimiento. El borrado elimina también las claves antiguas de la materia en el mismo origen. Filosofía consulta su propia clave al abrir la página para reanudar las actividades si se activó el guardado. Se desactiva y borra desde Mi cuaderno. Matemáticas conserva también los niveles y los talleres superados si se ha activado el guardado. No se almacenan borradores, respuestas escritas ni exámenes.

## Consulta durante el estudio

Los enlaces del pasillo, del panel de progreso y del pie de Física abren la política en otra pestaña o ventana. La sesión original permanece abierta. El navegador decide cómo presentar la nueva página.

## Preparar el aviso

Copia [.env.example](../.env.example) a `.env.prod` fuera del control de versiones y completa los campos PRIVACIDAD_* para el responsable, NIF, domicilio, correo y plazo real de conservación. Los valores del entorno tienen prioridad. Comprueba los proveedores, transferencias, registros, plazos y bases jurídicas del servicio real antes de publicar. Los datos del aviso son públicos en el HTML final.

Consulta [Despliegue](../DESPLIEGUE.md). Ejecuta `npm run build` y sirve solo `dist`. El aviso se genera en `dist/privacidad/index.html` desde [src/pages/privacidad/index.astro](../src/pages/privacidad/index.astro) con los datos que reúne [scripts/privacidad.mjs](../scripts/privacidad.mjs). En el ZIP de demostración se usan valores ficticios. Para producción recompila con los valores de la instalación. No incluyas ficheros .env en el paquete.

## Referencias

- [LSSI, artículos 10 y 22.2](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758)
- [Guía de la AEPD sobre el uso de las cookies](https://www.aepd.es/guias/guia-cookies.pdf)
- [RGPD, en especial artículos 5, 6, 12 y 13](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32016R0679)

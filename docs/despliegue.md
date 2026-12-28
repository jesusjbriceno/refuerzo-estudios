# Despliegue de Camino de Clase

Dominio del proyecto · [caminodeclase.es](https://caminodeclase.es/)

Cómo se construye y se ejecuta el sitio. La infraestructura concreta (servidor, panel, DNS) se gestiona
aparte y no se documenta en este repositorio.

## Ficheros

- `Dockerfile` — build en dos etapas: compila con `npm ci && npm run build` (Astro en transición, según [esquema.md](esquema.md)) y sirve `dist/`. Incluye los avisos de licencia y deja fuera la documentación operativa y las pruebas.
- `deploy/nginx.conf` — estática con `/salud`, sin caché para HTML, caché de un año para `/_astro/` y de una semana para las imágenes. Incluye la redirección de Matemáticas de 1.º a 2.º ESO, propia de Camino de Clase: un fork debe borrarla.
- `docker-compose.yml` — servicio `web` (nginx), puerto 3014 del host y healthcheck contra `/salud`.

## Elegir el centro

`CENTRO` indica qué carpeta de `centros/` se compila. Sin ella se publica Camino de Clase. En Docker, añade `CENTRO=<id>` al archivo que pasas con `--env-file`; Compose la entrega como argumento de construcción. Fuera de Docker, defínela en el entorno: `CENTRO=<id> npm run build`. El proceso completo está en [Crear un centro desde cero](crear-un-centro.md).

## Datos personales y política de privacidad

La política de privacidad es una página de Astro ([src/pages/privacidad/index.astro](../src/pages/privacidad/index.astro)) y se rellena en la compilación: [scripts/privacidad.mjs](../scripts/privacidad.mjs) toma los datos de `.env.prod` (excluido por `.gitignore` y `.dockerignore`) o del entorno. En Docker los argumentos de construcción llegan al proceso de compilación. En ausencia de datos la compilación falla; nunca se publica la política sin sus datos.

Variables requeridas: `PRIVACIDAD_RESPONSABLE`, `PRIVACIDAD_NIF`, `PRIVACIDAD_DOMICILIO` y `PRIVACIDAD_EMAIL`. Opcional: `PRIVACIDAD_CONSERVACION`.

En Docker se pasan como argumentos de construcción desde Compose:

```bash
cp .env.example .env.prod          # rellena los valores; .env.prod no se versiona
docker compose --env-file .env.prod up --build -d
```

La integración continua (`.github/workflows/ci.yml`) usa siempre valores de ejemplo, fijados en el propio flujo, para comprobar que el sitio construye y sirve. No publiques el ZIP que genera: su política de privacidad no es real. El centro se elige con la variable `CENTRO` del repositorio.

## Uso local

```bash
docker compose --env-file .env.prod up --build
curl -I http://localhost:3014/            # 200
curl -I http://localhost:3014/privacidad/ # 200
curl    http://localhost:3014/salud       # ok
curl -I http://localhost:3014/Dockerfile  # 404
```

## Publicación

Sitio estático servido por nginx en un contenedor; sin cuentas ni base de datos. El material y las
soluciones son públicos (ver [esquema.md](esquema.md)). Se publica como servicio de compose en un servidor propio; los
detalles de ese servidor no se documentan aquí.

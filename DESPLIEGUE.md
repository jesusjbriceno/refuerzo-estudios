# Despliegue de Cambio de Clase

Dominio del proyecto · [cambiodeclase.es](https://cambiodeclase.es/)

Cómo se construye y se ejecuta el sitio. La infraestructura concreta (servidor, panel, DNS) se gestiona
aparte y no se documenta en este repositorio.

## Ficheros

- `Dockerfile` — build en dos etapas: si hay `package.json` compila (Astro, según ESQUEMA.md) y sirve `dist/`;
  en el modo actual ejecuta [la lista de distribución](scripts/distribuir.mjs). Incluye los avisos de licencia y deja fuera la documentación operativa y las pruebas.
- `deploy/nginx.conf` — estática con `/salud`, sin caché para HTML, caché larga para `/_astro/` e imágenes.
- `docker-compose.yml` — servicio `web` (nginx), puerto 3014 del host y healthcheck contra `/salud`.

## Uso local

```bash
docker compose up --build
curl -I http://localhost:3014/            # 200
curl    http://localhost:3014/salud       # ok
curl -I http://localhost:3014/Dockerfile  # 404
```

## Publicación

Sitio estático servido por nginx en un contenedor; sin cuentas ni base de datos. El material y las
soluciones son públicos (ver ESQUEMA.md). Se publica como servicio de compose en un servidor propio; los
detalles de ese servidor no se documentan aquí.

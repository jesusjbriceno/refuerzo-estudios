# Despliegue

Cómo se construye y se ejecuta el sitio. La infraestructura concreta (servidor, panel, DNS) se gestiona
aparte y no se documenta en este repositorio.

## Ficheros

- `Dockerfile` — build en dos etapas: si hay `package.json` compila (Astro, según ESQUEMA.md) y sirve `dist/`;
  si no, sirve el HTML/JS plano tal cual (prototipo actual). No mete en la imagen `deploy/`, `*.md`, `*.test.*`
  ni `instituto.py`.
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
soluciones son públicos (ver ESQUEMA.md). Se publica como servicio de compose en un servidor OCI con Dokploy.

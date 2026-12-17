# syntax=docker/dockerfile:1
#
# Sitio de refuerzo de estudios («Camino de Clase»).
# - Sin package.json, empaqueta únicamente los recursos declarados en scripts/distribuir.mjs.
# - Cuando se monte Astro (ver ESQUEMA.md), teniendo package.json con un
#   script `build` que genere dist/, esta misma imagen lo detecta y lo compila.

FROM node:22-alpine AS build
# Datos de la política de privacidad: llegan como argumentos de construcción
# desde .env.prod o las variables del entorno; nunca están en el repositorio.
ARG PRIVACIDAD_RESPONSABLE
ARG PRIVACIDAD_NIF
ARG PRIVACIDAD_DOMICILIO
ARG PRIVACIDAD_EMAIL
ARG PRIVACIDAD_CONSERVACION
WORKDIR /app
COPY . .
RUN set -e; \
    mkdir -p /sitio; \
    if [ -f package.json ]; then \
      if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; \
      else npm install --no-audit --no-fund; fi; \
      npm run build; \
      cp -r dist/. /sitio/; \
    else \
      node scripts/distribuir.mjs && cp -r dist/. /sitio/; \
    fi; \
    cp LICENSE NOTICE LICENSE-CONTENT.md /sitio/; \
    test -f /sitio/index.html

FROM nginx:1.27-alpine
COPY --from=build /sitio /usr/share/nginx/html
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

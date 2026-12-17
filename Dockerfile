# syntax=docker/dockerfile:1
#
# Sitio de refuerzo de estudios («Entreclases»).
# - Mientras el sitio sea HTML/JS plano (sin package.json) se sirve tal cual.
# - Cuando se monte Astro (ver ESQUEMA.md), teniendo package.json con un
#   script `build` que genere dist/, esta misma imagen lo detecta y lo compila.

FROM node:22-alpine AS build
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
      for f in *; do \
        case "$f" in \
          Dockerfile|docker-compose.yml|deploy|*.md|*.test.*|instituto.py) ;; \
          *) cp -r "$f" /sitio/ ;; \
        esac; \
      done; \
    fi; \
    cp LICENSE NOTICE LICENSE-CONTENT.md /sitio/; \
    test -f /sitio/index.html

FROM nginx:1.27-alpine
COPY --from=build /sitio /usr/share/nginx/html
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

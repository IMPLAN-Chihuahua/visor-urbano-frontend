FROM docker.io/node:14.21.3-alpine AS buildimage

RUN apk add gettext

RUN mkdir /app
WORKDIR /app

COPY package-lock.json ./
COPY package.json ./

RUN npm ci

COPY .browserslistrc ./
COPY angular.json ./
COPY src/ src/
COPY tsconfig.app.json ./
COPY tsconfig.base.json ./
COPY tsconfig.json ./
COPY tslint.json ./

COPY scripts/container/environment.prod.ts ./

ARG VU_SERVER_ORIGIN
ARG VU_GEOSERVER_URL
ARG VU_SERVER_ORIGIN_DJANGO
ARG VU_DJANGO_AUTH_TOKEN

ARG VU_MAP_ZOOM
ARG VU_MAP_X
ARG VU_MAP_Y
ARG VU_MAP_SRS
ARG VU_MAP_BASE_LAYER
ARG VU_MAP_BASE_LAYER_ATTRIBUTION
ARG VU_MAP_MUNICIPIO_LAYER
ARG VU_MAP_ESTADO_LAYER
ARG VU_MAP_ESTADO_CQL_FILTER
ARG VU_MAP_PREDIOS_LAYER
ARG VU_MAP_PREDIOS_LAYER_ID
ARG VU_MAP_CROQUIS_BASE
ARG VU_MAP_CROQUIS_BASE_STYLE
ARG VU_MAP_CROQUIS_PREDIO_STYLE
ARG VU_MAP_DEFAULT_ROUTE
ARG VU_MAP_COLONIAS_LAYER
ARG VU_MAP_CONSTRUCCIONES_LAYER
ARG VU_MAP_SHOWS_CONSTRUCCIONES

ARG VU_FICHA_LAYERS
ARG VU_FICHA_STYLES

ARG VU_SITE_TITLE
ARG VU_SITE_FACEBOOK_URL
ARG VU_SITE_TWITTER_URL
ARG VU_SITE_INSTAGRAM_URL
ARG VU_SITE_YOUTUBE_URL
ARG VU_SITE_FEDIVERSE_URL
ARG VU_SITE_VIDEO_EMBED
ARG VU_SITE_DATOS_URL
ARG VU_SITE_NORMATIVIDAD_URL

RUN envsubst < environment.prod.ts > src/environments/environment.prod.ts

RUN npx ng build --prod

FROM docker.io/nginx:1.23.1-alpine

COPY --from=buildimage /app/dist/visorurbano /var/lib/vu/public

COPY scripts/container/nginx.conf /etc/nginx/templates/nginx.conf.template

ENV NGINX_ENVSUBST_OUTPUT_DIR=/etc/nginx
ENV NGINX_LISTEN=80

CMD ["nginx", "-e", "stderr", "-g", "daemon off;"]

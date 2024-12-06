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

RUN envsubst < environment.prod.ts > src/environments/environment.prod.ts

RUN npx ng build --prod

FROM docker.io/nginx:1.23.1-alpine

COPY --from=buildimage /app/dist/visorurbano /var/lib/vu/public

COPY scripts/container/nginx.conf /etc/nginx/templates/nginx.conf.template

ENV NGINX_ENVSUBST_OUTPUT_DIR=/etc/nginx
ENV NGINX_LISTEN=80

CMD ["nginx", "-e", "stderr", "-g", "daemon off;"]

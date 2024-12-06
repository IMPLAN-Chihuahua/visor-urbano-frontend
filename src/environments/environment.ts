// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
    production: false,
    hmr: false,
    SERVER_ORIGIN: 'http://localhost:8000/',
    SERVER_ORIGIN_GEO_SERVER: 'https://geoserver.iux.com.mx/geoserver',
    SERVER_ORIGIN_MAPA_JALISCO: 'https://mapa.jalisco.gob.mx',
    SERVER_ORIGIN_DJANGO: 'http://localhost:9000',
    DJANGO_AUTH_TOKEN: '123456',

    SITE_TITLE: 'Visor Urbano',
    SITE_FACEBOOK_URL: '',
    SITE_TWITTER_URL: '',
    SITE_INSTAGRAM_URL: '',
    SITE_YOUTUBE_URL: '',
    SITE_FEDIVERSE_URL: '',
    SITE_VIDEO_EMBED: 'https://www.youtube.com/embed/gi36o_sZORE',
    SITE_DATOS_URL: '',
    SITE_NORMATIVIDAD_URL: '',
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.

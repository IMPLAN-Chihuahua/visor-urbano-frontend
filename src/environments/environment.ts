// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
    production: false,
    hmr: false,
    SERVER_ORIGIN: 'http://localhost:8000/',
    GEOSERVER_URL: 'https://datahub.mpiochih.gob.mx',
    SERVER_ORIGIN_DJANGO: 'http://localhost:9000',
    DJANGO_AUTH_TOKEN: '123456',

    MAP_ZOOM: 7,
    MAP_X: -104,
    MAP_Y: 21.6,
    MAP_SRS: 'EPSG:4326',
    MAP_BASE_LAYER: 'visorurbano:mapaBase',
    MAP_BASE_LAYER_ATTRIBUTION: 'Gobierno de Jalisco',
    MAP_MUNICIPIO_LAYER: 'visorurbano:chih_limite_municipal',
    MAP_ESTADO_LAYER: 'visorurbano:chih_lim_estatal_utmz13n',
    MAP_ESTADO_CQL_FILTER: '',
    MAP_PREDIOS_LAYER: 'visorurbano:predio_urbano',
    MAP_PREDIOS_LAYER_ID: 'fid',
    MAP_CROQUIS_BASE: 'visorurbano:croquis',
    MAP_CROQUIS_BASE_STYLE: '',
    MAP_CROQUIS_PREDIO_STYLE: 'chih_predio_detalle',
    MAP_DEFAULT_ROUTE: 'mapa/',
    MAP_COLONIAS_LAYER: 'chih_colonias_ine',
    MAP_CONSTRUCCIONES_LAYER: 'chih_construcciones',
    MAP_SHOWS_CONSTRUCCIONES: false,
    MAP_LOCALIDAD_SOURCE: 'predios', // can be 'predios' or 'layer'
    MAP_LOCALIDAD_COLUMN: 'NOM_LOC',
    MAP_LOCALIDADES_LAYER: '', // only if MAP_LOCALIDAD_SOURCE is 'layer'
    MAP_CALLE_COLUMN: 'NOM_VIAL',
    MAP_NUM_COLUMN: 'NUM_EXT',
    MAP_PREDIOS_LAYER_CATASTRAL: 'CVE_CAT',
    MAP_SEARCH_TYPE: 'geocoding', // can be 'geocoding' or 'code'

    FICHA_LAYERS: 'visorurbano:predio_urbano,chih_zonificacion_secundaria_2023,visorurbano:chih_calles_implan,visorurbano:predio_urbano',
    FICHA_STYLES: 'chih_manzanas_catastro,,,chih_predio_detalle',

    SITE_TITLE: 'Visor Urbano',
    SITE_FACEBOOK_URL: '',
    SITE_TWITTER_URL: '',
    SITE_INSTAGRAM_URL: '',
    SITE_YOUTUBE_URL: '',
    SITE_FEDIVERSE_URL: '',
    SITE_VIDEO_EMBED: 'https://www.youtube.com/embed/gi36o_sZORE',
    SITE_DATOS_URL: '',
    SITE_NORMATIVIDAD_URL: '',
    SITE_MUNICIPIO_URL: '',
    SITE_COLOR_ACCENT: '#70CE68',
    LICENCIA_NAME: 'Licencia de Funcionamiento',
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.

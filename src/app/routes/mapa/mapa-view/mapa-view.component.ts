import {Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import {FormControl} from '@angular/forms';
import {MapaService} from '../../../services/mapa/mapa.service';
import {Municipio} from '../../../models/mapa/Muinicipio';
import {MapaBase} from '../../../models/mapa/MapaBase';
import {CapaMapa} from '../../../models/mapa/CapaMapa';
import {Observable, Subscription} from 'rxjs';
import {CapaWMS} from '../../../models/mapa/CapaWMS';
// @ts-ignore
import proj4 from 'proj4';
import {map, startWith} from 'rxjs/operators';
import {Router} from '@angular/router';
import {FuseUtils} from '@fuse/utils/index';

import {MediaObserver, MediaChange} from '@angular/flex-layout';
import {fuseAnimations} from '@fuse/animations';
import * as turf from '@turf/turf';
import {environment} from '@env/environment';
import {InfoComponent} from '../shared/info/info.component';
import {MatBottomSheet} from '@angular/material/bottom-sheet';
import {Vector} from "ol/source";
import {Feature} from "ol";
import {Polygon} from "ol/geom";
import {Projection} from "ol/proj"
import {SheetDibujarComponent} from '../shared/sheet-dibujar/sheet-dibujar.component';


@Component({
    selector: 'app-mapa-view',
    templateUrl: './mapa-view.component.html',
    styleUrls: ['./mapa-view.component.scss'],
    animations: fuseAnimations
})
export class MapaViewComponent implements OnInit {
    active: boolean;
    nombre: string;
    private mediaSub: Subscription;

    constructor(
        private apivujService: MapaService,
        private router: Router,
        private _mediaObserver: MediaObserver,
        private _bottomSheet: MatBottomSheet) {
        this.mediaSub = this._mediaObserver.media$.subscribe((res: MediaChange) => {
            // console.log(res.mqAlias, 'Alias');
            this.activeMedia = res.mqAlias;
            if (this.activeMedia == 'xs') {
                this.removeActive();
            } else {
                this.addActive();
                this.barraOpen = true;
            }
        })
    }

    @ViewChild('barraLateral', {static: true}) barraLateral: ElementRef;
    @ViewChild('formularioDinamico') formularioDinamico: ElementRef;
    @ViewChild(InfoComponent) infoComponent: InfoComponent;
    errorFormulario = false;
    errorFormularioMessage = [];
    //zoom: number = 7.8;
    mapZoom: number = 7;
    pasoT: number = 1;
    errorActividadSelected = false;
    activeMedia;
    barraOpen = false;
    barraIOpen = false;
    municipioControl = new FormControl();
    mapaBaseControl = new FormControl();
    municipios: Municipio[] = [];
    mapasBase: MapaBase[] = [];
    municipioCoords = [];
    busquedaDomicilioCoords = [];
    estadoCoords = [];
    predioCoords = [];
    aolInteraction = '';
    predioCentroide = [];
    predioArea = '';
    coord: any;
    prediocoord: any;
    direccionInput: boolean = true;
    capasMunicipio: Observable<CapaMapa[]>;
    capasWMS: CapaWMS[] = [];
    mapaBase = {
        bgcolor: '#75cff0',
        id: 2,
        label: 'Mapbox Outdoors',
        url: 'https://api.mapbox.com/styles/v1/mapbox/outdoors-v11/tiles/256/{z}/{x}/{y}?access_token=pk.eyJ1Ijoibml6aGlzYWViYSIsImEiOiJjanZwZXNpeWYwZDcxNDlwOXVhejg1Yno3In0.kqEaQSkVaFMpKKtx0FyNRA',
        value: 'mapbox-outdoors-v11'
    };
    construccionCoords = [];
    datosPredio: any = {
        localidad: {},
        colonia: {},
        domicilio: {},
        calle: "",
        area_predio: 0,
        area_construccion: 0,
        denue: [],
        escuelas: [],
        centros_salud: [],
        edificios_gobierno: [],
        espacio_publico: [],
        url_minimapa: "",
        cuerpos_agua: {},
    };
    municipioId = 0;
    municipio = {
        id: 0,
        nombre: ''
    };
    buscar_domicilio = "";
    dibujoSource = new Vector({wrapX: false});
    dibujoFeature = new Feature({
        geometry: new Polygon([]),
        name: 'Dibujo'
    })


    filteredOptions: Observable<Municipio[]>;
    filteredActividades: Observable<any[]>;
    mapasBasefilteredOptions: Observable<MapaBase[]>;

    capasDiv = true;

    actividadesEconomicas: any;

    actividaddSeleccionada: any;

    controlActividades = new FormControl();

    camposDiamicosMunicipio: any;
    datosDinamicosActual = {};

    actividadSelected;
    cargandoMunicipio = false;
    dataEnvioPredio: any = {};

    // @ViewChild('aolview') aolview: ElementRef;
    @ViewChild('aolview') aolview: any;
    @ViewChild('aolmap') aolmap: any;
    @ViewChild('aolfeature') aolfeature: any;
    @ViewChild('limiteEstatal') limiteEstatal: any;
    @ViewChild('aolfeaturePredio') aolfeaturePredio: any;
    @ViewChild('dibujoPredio') dibujoPredio: any;
    @ViewChild('municipios') searchElement: ElementRef;
    @ViewChild('tramiteList') tramiteList: ElementRef;
    @ViewChild('toolTipT') toolTipT;

    @Input('idMunicipio') idActualIngresado: string;


    ngOnInit(): void {


		setTimeout(() => {
          this.aolmap.instance.on('moveend', (e) => {
            this.mapZoom = e.map.getView().getZoom()
            const getView = e.map.getView()
            const getCenter = e.map.getView().getCenter()
            console.log('map-move-end: ' + this.mapZoom)
            console.log('map-move-end: ', getView)
            console.log('map-move-end: ', getCenter)
            if (this.mapZoom >= 10) {
                // comprobar si el centro está en el poligono del municipio de la ruta
                // si no, cambiar la ruta a la del municipio donde cae
                // si está fuera del estado no hacer nada
                console.log("zoom mayor que 11")
            } else {
                this.municipioUnselected();
            }
          });
        }, 10)

        //console.log(this.idActualIngresado, 'Municipio acutal');
        this.capasWMS = [
            {
                value: 'catastro',
                label: 'Catastro',
                url: `${environment.SERVER_ORIGIN_GEO_SERVER}/gwc/service/wms?`,
                layers: 'VUJ:catastro',
                tiled: true,
                visible: true,
                attribution: 'Gobierno de Jalisco',
                opacity: 1.0,
                serverType: 'geoserver',
                format: 'image/png8',
                cqlFilter: 'municipio_id>0'
            },
        ];
        proj4.defs('EPSG:32613', '+proj=utm +zone=13 +ellps=WGS84 +datum=WGS84 +units=m +no_defs');
        proj4('EPSG:32613');
        this.apivujService.getMunicipios().subscribe(
            response => {
                this.municipios = response;
                if (this.idActualIngresado != '') {
                    this.idActualIngresado = this.idActualIngresado.replace(/-/g, " ")
                    let i = FuseUtils.filterArrayByString(this.municipios, this.idActualIngresado);
                    this.municipio = i[0];
                    this.municipioSelected();
                }
            },
            error => {
                //console.log(error)
            }
        );
        this.apivujService.getMapasBase().subscribe(
            response => {
                this.mapasBase = response;
            },
            error => {
                // console.log(error)
            }
        );

        this.apivujService.getWFSFeature(
            `${environment.SERVER_ORIGIN_GEO_SERVER}/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:estado&count=1&outputFormat=application/json&cql_filter=cve_ent=14`
        ).subscribe(estado => {
            this.estadoCoords = [];
            estado.features[0].geometry.coordinates[0].forEach(val => {
                this.estadoCoords.push(proj4('EPSG:32613', 'EPSG:4326', val));
            });

            setTimeout(() => {
                if (this.municipio.id > 0) {
                    const extent = this.limiteEstatal.instance.O.geometry.getExtent();
                    console.log("extent", extent)
                    this.aolview.instance.fit(extent, {duration: 0})
                }
            }, 100)
        })

        this.filteredOptions = this.municipioControl.valueChanges.pipe(
            startWith(''),
            map(value => typeof value === 'string' ? value : value.nombre),
            map(nombre => nombre ? this._filter(nombre) : this.municipios.slice())
        );

        this.mapasBasefilteredOptions = this.mapaBaseControl.valueChanges.pipe(
            startWith(''),
            map(value => typeof value === 'string' ? value : value.label),
            map(label => label ? this._mapaBaseFilter(label) : this.mapasBase.slice())
        );
    }


    displayFn(municipio: Municipio): string {
        if (municipio) {
            this.municipioId = municipio.id;
            this.municipio = municipio;
            return municipio && municipio.nombre ? municipio.nombre : '';
        }
    }

    openBottomSheet(): void {
        let sheet = this._bottomSheet.open(SheetDibujarComponent);
        sheet.afterDismissed().subscribe(res => {
            // console.log("res", res);
            if (!res) {
                this.aolInteraction = ''
                this.dibujoPredio.instance.clear()
                if (this.predioCoords.length > 0)
                    this.barraIOpen = true
            }
            this.aolInteraction = res;
            if (res === 'draw') {
                this.predioCoords = []
                this.dibujoPredio.instance.clear()
            } else {
                this.aolInteraction = ''
                if (this.predioCoords.length > 0)
                    this.barraIOpen = true
            }
        })
    }

    municipioUnselected(): void {
        this.direccionInput = false;
        this.buscar_domicilio = "";
        this.busquedaDomicilioCoords = [];
        this.router.navigate([`/mapa/`]);
        this.municipioId = 0;
        this.municipio = {id: 0, nombre: ''};
        this.buscar_domicilio = "";
        this.municipioCoords = [];
        this.capasMunicipio = undefined;
    }

    municipioSelected(): void {
        this.direccionInput = false;
        this.buscar_domicilio = "";
        this.busquedaDomicilioCoords = [];
        this.router.navigate([`/mapa/${this.municipio.nombre.replace(/ /g, "-")}`]);
        this.apivujService.getGirosMunicipio(this.municipio.id).subscribe((response: any) => {
            this.cargandoMunicipio = true;
            this.actividadesEconomicas = response;
            this.filteredActividades = response;
        }, error => {
        });

        this.apivujService.getGeomMunicipio(this.municipio.id).subscribe(
            response => {
                const capaswms = this.capasWMS;
                capaswms[0].cqlFilter = `municipio_id=${this.municipio.id}`;
                this.capasWMS = [];
                this.municipioCoords = [];
                response.geometry.coordinates[0].forEach(val => {
                    this.municipioCoords.push(proj4('EPSG:32613', 'EPSG:4326', val));
                });
                const extent = this.aolfeature.instance.O.geometry.getExtent();
                setTimeout(() => {
                    this.capasWMS = capaswms;
                    this.aolview.instance.fit(
                        extent, {duration: 1000});
                }, 300);
            },
            error => {
                // console.log(error)
            }
        );
        this.apivujService.getCapasMunicipio(this.municipio.id).subscribe(
            response => {
                this.capasMunicipio = response;
                console.log("this.capasMunicipio", this.capasMunicipio)
            }, error => {
                // console.log(error)
            }
        );
    }

    barraProcesar(event) {
        this.barraOpen = event;
    }

    iniciarTramiteButton(event): void {
        setTimeout(() => { // this will make the execution after the above boolean has changed
            this.searchElement.nativeElement.focus();
            this.toolTipT.show();
            //console.log(this.toolTipT);
        }, 0);
    }

    ubicar_domicilio(domicilio) {
        //console.log("domicilio", domicilio)
        //console.log("municipio", this.municipio)
        this.apivujService.getGoogleMapsGeo(
            `https://maps.googleapis.com/maps/api/geocode/json?address=${domicilio}, ${this.municipio.nombre}, Jalisco&key=AIzaSyAPJOFYKRav1z3IxoK-URalWtPY4KKTAb0`
        ).subscribe(res_domicilio => {
            if (res_domicilio.results.length > 0) {
                //console.log("coord, ", res_domicilio)
                const viewport = res_domicilio.results[0].geometry.viewport;
                this.busquedaDomicilioCoords = [res_domicilio.results[0].geometry.location.lng, res_domicilio.results[0].geometry.location.lat]

                const punto = turf.point(this.busquedaDomicilioCoords)

                //console.log("this.punto", punto)
                //console.log("this.municipioCoords", this.municipioCoords)
                const municipio = turf.polygon([this.municipioCoords])
                //console.log("this.municipioCoords", municipio)
                if (turf.booleanWithin(punto, municipio)) {
                    const extent = [viewport.southwest.lng, viewport.southwest.lat, viewport.northeast.lng, viewport.northeast.lat]
                    this.aolview.instance.fit(extent, {duration: 1000})
                } else {
                    this.busquedaDomicilioCoords = [];
                    //console.log("no está dentro del municipio");
                }
            }
        });
    }

    getCoord(event: any): void {
        const clickCoord32613 = proj4('EPSG:4326', 'EPSG:32613', event.coordinate);
        if (this.mapZoom >= 11) {
        if (this.municipio.id > 0 && this.aolInteraction === '') {
            this.actividaddSeleccionada = '';
            this.datosDinamicosActual = {};
            this.infoComponent.cancelarTramite();

            this.barraIOpen = false;

            this.pasoT = 1;
            const w = proj4('EPSG:4326', 'EPSG:32613', event.coordinate);
            console.log("event.coordinate", event.coordinate)
            this.apivujService.getWFSFeature(
                `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:predios&count=1&outputFormat=application/json&cql_filter=CONTAINS(geom, POINT (${clickCoord32613[0]} ${clickCoord32613[1]}))`
            ).subscribe(
                response => {
                    if (response.numberMatched > 0 && this.aolInteraction === '' && !this.predioCoords.includes(event.coordinate)) {
                        //console.log("response.features[0].properties", response.features[0].properties)
                        this.dibujoPredio.instance.clear()
                        if (response.features[0].properties.municipio_id === this.municipio.id) {
                            this.datosPredio.area_construccion = 0;
                            this.datosPredio.area_predio = response.features[0].properties.superficie_m2;
                            const poly = [];
                            response.features[0].geometry.coordinates[0].forEach(val => {
                                poly.push(proj4('EPSG:32613', 'EPSG:4326', val));
                            });
                            // const extent = this.aolfeaturePredio.instance.O.geometry.getExtent();
                            this.predioCoords = poly;
                            const wktstr = 'POLYGON (' +
                                response.features[0].geometry.coordinates.map((ring) => {
                                    return '(' + ring.map((p) => {
                                        return p[0] + ' ' + p[1];
                                    }).join(', ') + ')';
                                }).join(', ') + ')';
                            const bbox = turf.bbox(turf.buffer(turf.polygon([poly]), 50, {units: 'meters'}));
                            setTimeout(() => {
                                this.aolview.instance.fit(
                                    turf.bbox(turf.buffer(turf.polygon([poly]), 10, {units: 'meters'})), {
                                        duration: 500,
                                        padding: [0, 0, 0, 300]
                                    });
                            }, 100);
                            //console.log("Imprimir mapa")
                            this.datosPredio.url_minimapa = `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WMS&version=1.3.0&request=GetMap&FORMAT=image/png8&layers=VUJ:MapaJaliscoMapaBase,VUJ:catastro,VUJ:predios&exceptions=application/vnd.ogc.se_inimage&CRS=EPSG:4326&width=600&height=600&styles=,,VUJ:Predio&cql_filter=INCLUDE;INCLUDE;id=${response.features[0].properties.id}&BBOX=${bbox[1]},${bbox[0]},${bbox[3]},${bbox[2]}`
                            this.apivujService.getWFSFeature(
                                `https://mapa.jalisco.gob.mx/geos/vector/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=vjal:r101&outputFormat=application/json&cql_filter=WITHIN(geom, ${wktstr})`
                            ).subscribe(r101 => {
                                if (r101.numberMatched > 0) {
                                    this.datosPredio.escuelas = r101;
                                }
                            });
                            this.apivujService.getWFSFeature(
                                `https://mapa.jalisco.gob.mx/geos/vector/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=vjal:r102&outputFormat=application/json&cql_filter=WITHIN(geom, ${wktstr})`
                            ).subscribe(r102 => {
                                if (r102.numberMatched > 0) {
                                    this.datosPredio.centros_salud = r102;
                                }
                            });
                            this.apivujService.getWFSFeature(
                                `https://mapa.jalisco.gob.mx/geos/vector/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=vjal:r104&outputFormat=application/json&cql_filter=WITHIN(geom, ${wktstr})`
                            ).subscribe(r104 => {
                                if (r104.numberMatched > 0) {
                                    this.datosPredio.edificios_gobierno = r104;
                                }
                            });
                            this.apivujService.getWFSFeature(
                                `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:localidades&outputFormat=application/json&cql_filter=CONTAINS(geom, POINT (${w[0]} ${w[1]}))`
                            ).subscribe(localidad => {
                                this.datosPredio.localidad = {}
                                if (localidad.numberMatched > 0) {
                                    this.datosPredio.localidad = localidad.features[0].properties;
                                }
                            });
                            this.apivujService.getWFSFeature(
                                `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:colonias&outputFormat=application/json&cql_filter=CONTAINS(geom, POINT (${w[0]} ${w[1]}))`
                            ).subscribe(colonia => {
                                this.datosPredio.colonia = {}
                                if (colonia.numberMatched > 0) {
                                    this.datosPredio.colonia = colonia.features[0].properties;
                                }
                            });
                            this.apivujService.getWFSFeature(
                                `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:denue&outputFormat=application/json&cql_filter=WITHIN(geom, ${wktstr})`
                            ).subscribe(denue => {
                                if (denue.numberMatched > 0) {
                                    this.datosPredio.denue = denue;
                                }
                            });
                            this.apivujService.getWFSFeature(
                                `https://api.vuj.maptitude.xyz/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:espaciopublico&outputFormat=application/json&cql_filter=WITHIN(geom, ${wktstr})`
                            ).subscribe(epublico => {
                                this.datosPredio.espacio_publico = []
                                if (epublico.numberMatched > 0) {
                                    console.log('epublico', epublico);
                                    this.datosPredio.espacio_publico = epublico.features;
                                }
                            });
                            this.apivujService.getWFSFeature(
                                `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:cuerposagua&outputFormat=application/json&cql_filter=DWITHIN(geom, ${wktstr}, 25, meters)`
                            ).subscribe(agua => {
                                if (agua.numberMatched > 0) {
                                    this.datosPredio.cuerpos_agua = agua;
                                }
                            });
                            this.apivujService.getWFSFeature(
                                `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:construccion2&outputFormat=application/json&cql_filter=WITHIN(geom, ${wktstr})`
                            ).subscribe(res => {
                                this.construccionCoords = [];
                                if (res.numberMatched > 0) {
                                    const bloques = [];
                                    res.features.forEach(feat => {
                                        const featpoly = [];
                                        feat.geometry.coordinates[0].forEach(coord => {
                                            featpoly.push(proj4('EPSG:32613', 'EPSG:4326', coord));
                                        });
                                        this.datosPredio.area_construccion += feat.properties.superficie_m2;
                                        bloques.push(featpoly);
                                    });
                                    console.log('this.datosPredio', this.datosPredio);
                                    this.construccionCoords = bloques;
                                }
                                this.barraIOpen = true;
                                //this.tramiteList.nativeElement.style.cssText = 'display:inline';
                                // alert(JSON.stringify(this.datosPredio));
                            });
                            this.cargandoMunicipio = true;
                            this.apivujService.getRequisitosMunicipio(this.municipio.id).subscribe((response: any) => {
                                //  console.log(response);
                                response.data.forEach(element => {
                                    this.datosDinamicosActual[element.name] = element;
                                    if (element.requerido == 3) {
                                        this.datosDinamicosActual[element.name].visible = false;
                                    }
                                });
                                this.cargandoMunicipio = false;
                                this.camposDiamicosMunicipio = response.data;
                            }, error => {
                                this.cargandoMunicipio = false;
                            });
                            this.apivujService.getGoogleMapsGeo(
                                `https://maps.googleapis.com/maps/api/geocode/json?latlng=${event.coordinate[1]},${event.coordinate[0]}&key=AIzaSyAPJOFYKRav1z3IxoK-URalWtPY4KKTAb0`
                            ).subscribe(domicilio => {
                                this.datosPredio.domicilio = {}
                                this.datosPredio.calle = ""
                                //console.log("google", domicilio)
                                if (domicilio.results.length > 0) {
                                    // console.log('domicilio', domicilio.results[0]);
                                    const addr = domicilio.results[0]
                                    const formaddr = addr.formatted_address.split(",")[0];
                                    this.datosPredio.domicilio = domicilio.results[0];
                                    this.datosPredio.calle = formaddr;
                                }
                            });
                        } else {
                            this.predioCoords = []
                        }
                    } else {
                        console.log("else")
                        console.log("this.aolInteraction", this.aolInteraction)
                        console.log("this.predioCoords", this.predioCoords)
                        console.log("this.dibujoPredio", this.dibujoPredio)
                        console.log("this.datosPredio", this.datosPredio)
                        console.log("this.dibujoPredio.instance", this.dibujoPredio.instance)
                        console.log("response.numberMatched", response.numberMatched)
                        if (response.numberMatched === 0) {
                            this.openBottomSheet()
                        }
                    }
                },
                error => {
                    //  console.log(error)
                }
            );
        }
        } else {
            console.log("aqui zoom")
            this.apivujService.getWFSFeature(
                    `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:municipio&count=1&outputFormat=application/json&cql_filter=CONTAINS(geom, POINT (${clickCoord32613[0]} ${clickCoord32613[1]}))`
                ).subscribe(response => {
                    if (response.numberReturned === 1) {
                        const mun = response.features[0]
                        this.municipio.id = mun.properties.id
                        this.municipio.nombre = mun.properties.nombre
                        this.municipioId = mun.properties.id
                        this.municipioSelected()
                    }
                });
        }
    }


    addActive() {
        this.barraOpen = true;
        // this._renderer.addClass(this.barraLateral.nativeElement, 'active');
    }

    removeActive() {
        this.barraOpen = false;
        //  this._renderer.removeClass(this.barraLateral.nativeElement, 'active');
    }

    getDatosEscuelas(coord): void {
        this.apivujService.getWFSFeature(
            `https://mapa.jalisco.gob.mx/geos/vector/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=vjal:r101&outputFormat=application/json&cql_filter=WITHIN(geom, ${coord})`
        ).subscribe(response => response.numberMatched > 0 ? this.datosPredio.escuelas = response : this.datosPredio.escuelas = []);
    }

    getDatosCentrosSalud(coord): void {
        this.apivujService.getWFSFeature(
            `https://mapa.jalisco.gob.mx/geos/vector/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=vjal:r102&outputFormat=application/json&cql_filter=WITHIN(geom, ${coord})`
        ).subscribe(response => response.numberMatched > 0 ? this.datosPredio.centros_salud = response : this.datosPredio.centros_salud = []);
    }

    getDatosEdificiosGobierno(coord): void {
        this.apivujService.getWFSFeature(
            `https://mapa.jalisco.gob.mx/geos/vector/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=vjal:r104&outputFormat=application/json&cql_filter=WITHIN(geom, ${coord})`
        ).subscribe(response => {
            response.numberMatched > 0 ? this.datosPredio.edificios_gobierno = response : this.datosPredio.edificios_gobierno = []
        }, error => {
            this.datosPredio.denue = []
        });
    }

    getDatosLocalidad(centroide): void {
        this.apivujService.getWFSFeature(
            `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:localidades&outputFormat=application/json&cql_filter=CONTAINS(geom, POINT (${centroide[0]} ${centroide[1]}))`
        ).subscribe(response => {
            response.numberMatched > 0 ? this.datosPredio.localidad = response.features[0].properties : this.datosPredio.localidad = {}
        }, error => {
            this.datosPredio.denue = []
        });
    }

    getDatosColonia(centroide): void {
        this.apivujService.getWFSFeature(
            `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:colonias&outputFormat=application/json&cql_filter=CONTAINS(geom, POINT (${centroide[0]} ${centroide[1]}))`
        ).subscribe(response => {
            response.numberMatched > 0 ? this.datosPredio.colonia = response.features[0].properties : this.datosPredio.colonia = {}
        }, error => {
            this.datosPredio.denue = []
        });
    }

    getDatosDenue(coord): void {
        this.apivujService.getWFSFeature(
            `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:denue&outputFormat=application/json&cql_filter=WITHIN(geom, ${coord})`
        ).subscribe(response => {
            response.numberMatched > 0 ? this.datosPredio.denue = response : this.datosPredio.denue = []
        }, error => {
            this.datosPredio.denue = []
        });
    }

    getDatosEspacioPublico(coord): void {
        this.apivujService.getWFSFeature(
            `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:espaciopublico&outputFormat=application/json&cql_filter=WITHIN(geom, ${coord})`
        ).subscribe(response => response.numberMatched > 0 ? this.datosPredio.espacio_publico = response.features : this.datosPredio.espacio_publico = []);
    }


    dibujoTerminado(event): void {
        this.barraIOpen = false
        console.log("event", event.feature.getGeometry().getCoordinates())
        const polygon = turf.polygon(event.feature.getGeometry().getCoordinates())
        const centroid = turf.centroid(polygon);
        const area = turf.area(polygon);
        console.log("polygon", polygon)
        console.log("centroid", centroid)
        console.log("area", area)

        this.datosPredio.area_predio = turf.area(polygon);
        this.datosPredio.area_construccion = 0;
        this.predioCoords = event.feature.getGeometry().getCoordinates()[0]

        const poly32613 = []

        event.feature.getGeometry().getCoordinates()[0].forEach(val => {
            poly32613.push(proj4('EPSG:4326', 'EPSG:32613', val))
        })

        console.log("poly32613", poly32613)

        const wktstr = 'POLYGON (' +
            event.feature.getGeometry().getCoordinates().map((ring) => {
                return '(' + ring.map((p) => {
                    return p[0] + ' ' + p[1];
                }).join(', ') + ')';
            }).join(', ') + ')';

        console.log("wktstr", wktstr)

        const centroide32613 = proj4('EPSG:4326', 'EPSG:32613', centroid.geometry.coordinates);
        const bbox = turf.bbox(turf.buffer(polygon, 50, {units: 'meters'}));

        console.log("w", centroide32613)

        const polyPredioWKT32613 = 'POLYGON (' +
            [poly32613].map((ring) => {
                return '(' + ring.map((p) => {
                    return p[0] + ' ' + p[1];
                }).join(', ') + ')';
            }).join(', ') + ')';

        // falta lo del mini mapa al dibujar, hay que crear una capa temporal o algo asi
        //this.datosPredio.url_minimapa = `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WMS&version=1.3.0&request=GetMap&FORMAT=image/png8&layers=VUJ:MapaJaliscoMapaBase,VUJ:catastro,VUJ:predios&exceptions=application/vnd.ogc.se_inimage&CRS=EPSG:4326&width=600&height=600&styles=,,VUJ:Predio&cql_filter=INCLUDE;INCLUDE;id=777&BBOX=${bbox[1]},${bbox[0]},${bbox[3]},${bbox[2]}`

        this.getDatosEscuelas(polyPredioWKT32613)
        this.getDatosCentrosSalud(polyPredioWKT32613)
        this.getDatosEdificiosGobierno(polyPredioWKT32613)
        this.getDatosLocalidad(centroide32613)
        this.getDatosColonia(centroide32613)
        this.getDatosDenue(polyPredioWKT32613)
        this.getDatosEspacioPublico(polyPredioWKT32613)


        this.apivujService.getWFSFeature(
            `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:cuerposagua&outputFormat=application/json&cql_filter=DWITHIN(geom, ${polyPredioWKT32613}, 25, meters)`
        ).subscribe(agua => {
            if (agua.numberMatched > 0) {
                this.datosPredio.cuerpos_agua = agua;
            }
        });

        this.cargandoMunicipio = true;
        this.apivujService.getRequisitosMunicipio(this.municipio.id).subscribe((response: any) => {
            response.data.forEach(element => {
                this.datosDinamicosActual[element.name] = element;
                if (element.requerido == 3) {
                    this.datosDinamicosActual[element.name].visible = false;
                }
            });
            this.cargandoMunicipio = false;
            this.camposDiamicosMunicipio = response.data;
        }, error => {
            this.cargandoMunicipio = false;
        });
        this.apivujService.getGoogleMapsGeo(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${centroid.geometry.coordinates[1]},${centroid.geometry.coordinates[0]}&key=AIzaSyAPJOFYKRav1z3IxoK-URalWtPY4KKTAb0`
        ).subscribe(domicilio => {
            this.datosPredio.domicilio = {}
            this.datosPredio.calle = ""
            //console.log("google", domicilio)
            if (domicilio.results.length > 0) {
                // console.log('domicilio', domicilio.results[0]);
                const addr = domicilio.results[0]
                const formaddr = addr.formatted_address.split(",")[0];
                this.datosPredio.domicilio = domicilio.results[0];
                this.datosPredio.calle = formaddr;
            }
        });
        this.barraIOpen = true

        setTimeout(() => {
            this.aolview.instance.fit(
                turf.bbox(turf.buffer(polygon, 10, {units: 'meters'})), {
                    duration: 500,
                    padding: [0, 0, 0, 300]
                });
            this.aolInteraction = ''; // para terminar de dibujar, dejar de hacer interactivo
            console.log("this.datosPredio", this.datosPredio)
        }, 500);
    }


    private _filter(nombre: string): Municipio[] {
        const filterValue = nombre.toLowerCase();
        // console.log(filterValue)
        return this.municipios.filter(option => option.nombre.toLowerCase().indexOf(filterValue) === 0);
    }

    private _mapaBaseFilter(nombre: string): MapaBase[] {
        const filterValue = nombre.toLowerCase();
        return this.mapasBase.filter(option => option.label.toLowerCase().indexOf(filterValue) === 0);
    }


}




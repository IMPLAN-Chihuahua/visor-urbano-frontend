import {Component, ElementRef, Input, OnInit, ViewChild, Renderer2} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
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
import {MatDialog} from '@angular/material/dialog';
import {DialogSuccessComponent} from '../dialog-success/dialog-success.component';
import {FuseMatchMediaService} from '@fuse/services/match-media.service';
import {MediaObserver, MediaChange} from '@angular/flex-layout';
import {fuseAnimations} from '@fuse/animations';
import * as turf from '@turf/turf';
import { environment } from '@env/environment';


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

    constructor(private apivujService: MapaService,
                private router: Router,
                private _formBuilder: FormBuilder,
                private dialog: MatDialog,
                private _fuseMatchMediaService: FuseMatchMediaService,
                private _mediaObserver: MediaObserver,
                private _renderer: Renderer2,
    ) {
       // console.log(this.barraLateral);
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
    errorFormulario = false;
    errorFormularioMessage = [];
    errorActividadSelected=false;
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
        url_minimapa: "",
        cuerpos_agua: {},
    };
    municipioId = undefined;
    municipio = {
        id: 0,
        nombre: ''
    };
    buscar_domicilio = "";

    predioForm: FormGroup;
    predioForm2: FormGroup;

    filteredOptions: Observable<Municipio[]>;
    filteredActividades: Observable<any[]>;
    mapasBasefilteredOptions: Observable<MapaBase[]>;

    pasoT: number = 1;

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
    @ViewChild('aolfeaturePredio') aolfeaturePredio: any;
    @ViewChild('municipios') searchElement: ElementRef;
    @ViewChild('tramiteList') tramiteList: ElementRef;
    @ViewChild('toolTipT') toolTipT;

    @Input('idMunicipio') idActualIngresado: string;


    ngOnInit(): void {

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

    createFromPredio() {
        this.predioForm = this._formBuilder.group({
            nombre: ['', Validators.required],
            calle: [this.datosPredio.calle, Validators.required],
            colonia: [this.datosPredio.colonia.nombre || '', Validators.required],
            localidad: [this.datosPredio.localidad.nombre || '', Validators.required],
            actividad: ['', Validators.required],
            superficie: ['', [Validators.required, Validators.min(1),Validators.max(1000)]],
        });
        //console.log(this.predioForm);
    }

    displayFn(municipio: Municipio): string {
        if (municipio) {
            this.municipioId = municipio.id;
            this.municipio = municipio;
            return municipio && municipio.nombre ? municipio.nombre : '';
        }
    }

    getMunicipioId(): number {
        return this.municipio.id;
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
            this.filteredActividades = this.controlActividades.valueChanges
                .pipe(startWith(''), map(value => this._filterActividades(value)));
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
                this.capasMunicipio = response; //<<------ este hay que regresarlo, solo está comentado para ver las calles
            },
            error => {
               // console.log(error)
            }
        );
    }

    iniciarTramite(): void {
        this.pasoT = 2;
        this.createFromPredio();
    }
    barraProcesar(event){
        this.barraOpen = event;
    }
    
    iniciarTramiteButton(event): void {
        setTimeout(() => { // this will make the execution after the above boolean has changed
            this.searchElement.nativeElement.focus();
            this.toolTipT.show();
            //console.log(this.toolTipT);
        }, 0);
    }

    cancelarTramite() {
        this.barraIOpen = false;
        //this.tramiteList.nativeElement.style.cssText = 'display:none';
        this.pasoT = 1;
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
        if (this.municipio.id > 0) {
            this.actividaddSeleccionada = '';
            this.datosDinamicosActual = {};
            //console.log("event.coordinate", event.coordinate)
            this.datosPredio = {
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
                url_minimapa: "",
                datosPredio: {},
            };
            this.barraIOpen = false;
            //this.tramiteList.nativeElement.style.cssText = 'display:none';
            this.pasoT = 1;
            const w = proj4('EPSG:4326', 'EPSG:32613', event.coordinate);
            this.apivujService.getWFSFeature(
                `https://api-visorurbano.jalisco.gob.mx/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:predios&count=1&outputFormat=application/json&cql_filter=CONTAINS(geom, POINT (${w[0]} ${w[1]}))`
            ).subscribe(
                response => {
                    if (response.numberMatched > 0) {
                        //console.log("response.features[0].properties", response.features[0].properties)
                        if (response.features[0].properties.municipio_id === this.municipio.id) {
                            this.datosPredio.area_construccion = 0;
                            this.datosPredio.area_predio = response.features[0].properties.superficie_m2;
                            const poly = [];
                            response.features[0].geometry.coordinates[0].forEach(val => {
                                poly.push(proj4('EPSG:32613', 'EPSG:4326', val));
                            });
                            const extent = this.aolfeaturePredio.instance.O.geometry.getExtent();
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
                                //    console.log('this.datosPredio', this.datosPredio);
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
                        this.predioCoords = []
                    }
                },
                error => {
                  //  console.log(error)
                }
            );

        }
    }


    campoDinamicoFunction(e) {
        if (e.campo_afectado != '') {
            if (e.campo_afectado.includes(',')) {
                let arrayAfectado = e.campo_afectado.split(',');
                for (let index = 0; index < arrayAfectado.length; index++) {
                    const element = arrayAfectado[index];
                    if (e.value == this.datosDinamicosActual[element].condicion_visible) {
                        this.datosDinamicosActual[element].visible = true;
                    } else {
                        this.datosDinamicosActual[element].visible = false;
                        this.datosDinamicosActual[element].value = null;
                    }
                }
            } else {
                if (e.value == this.datosDinamicosActual[e.campo_afectado].condicion_visible) {

                    this.datosDinamicosActual[e.campo_afectado].visible = true;
                } else {
                    this.datosDinamicosActual[e.campo_afectado].visible = false;
                    this.datosDinamicosActual[e.campo_afectado].value = null;

                }
            }

        }
    }

    consultarRequisitos() {
        //console.log(this.predioForm,typeof this.actividadSelected);
        if (this.predioForm.valid) {
            this.errorFormulario = false;
            this.dataEnvioPredio = this.predioForm.value;
        } else {
            this.errorFormulario = true;
        }
        if(typeof this.actividadSelected=='undefined'){
        
            this.errorFormulario = true;
            this.errorActividadSelected=true;
          //  return;
        }else{
          //  this.errorFormulario = false;
            this.errorActividadSelected=false;
        }
        this.errorFormularioMessage=[];

        let camposDinamicos = {};
        this.dataEnvioPredio['id_municipio'] = this.municipio.id;
        this.dataEnvioPredio['municipio'] = this.municipio.nombre;
        this.dataEnvioPredio['codigo_scian'] = this.actividadSelected;
        this.dataEnvioPredio['nombre_scian'] = this.actividaddSeleccionada;
        this.dataEnvioPredio['superficie_propiedad'] = this.datosPredio.area_predio;
        this.dataEnvioPredio['url_minimapa'] = this.datosPredio.url_minimapa;
        this.dataEnvioPredio['restricciones'] = new Object();
        switch (this.datosDinamicosActual['quien_tramita'].value) {
            case 'carta_poder':
                this.dataEnvioPredio['caracter'] = 'Carta poder';
                if (this.datosDinamicosActual['carta_poder_rad'].value == 'persona_fisica') {
                    this.dataEnvioPredio['tipo_persona'] = 'Fisica';
                } else {
                    this.dataEnvioPredio['tipo_persona'] = 'Moral';
                }
                break;
            case 'propietario':
                this.dataEnvioPredio['caracter'] = 'Propietario';
                if (this.datosDinamicosActual['propietario_rad'].value == 'propietario_i') {
                    this.dataEnvioPredio['tipo_persona'] = 'Fisica';
                } else {
                    this.dataEnvioPredio['tipo_persona'] = 'Moral';
                }
                break;
            case 'arrendatario':
                this.dataEnvioPredio['caracter'] = 'Arrendatario';
                if (this.datosDinamicosActual['arrendatario_rad'].value == 'arrendatario_i') {
                    this.dataEnvioPredio['tipo_persona'] = 'Fisica';
                } else {
                    this.dataEnvioPredio['tipo_persona'] = 'Moral';
                }
                break;

        }

        if(this.datosPredio.area_predio<this.dataEnvioPredio.superficie){
            if((this.datosPredio.area_predio*.7)>this.datosPredio.area_construccion){
              //  console.log('Error es mayor la superficie y menor del 70 %');
                this.dataEnvioPredio['restricciones']['bloque_construccion_actividad']= true;
                
            }else{
                this.dataEnvioPredio['restricciones']['bloque_construccion_actividad']= false;
            }
        }else{
            this.dataEnvioPredio['restricciones']['bloque_construccion_actividad']= false;
        }
        this.dataEnvioPredio['restricciones']['escuelas']= this.datosPredio.escuelas.length > 0 ? true: false;
        this.dataEnvioPredio['restricciones']['edificios_gobierno']= this.datosPredio.edificios_gobierno.length > 0 ? true: false;
        this.dataEnvioPredio['restricciones']['centros_salud']= this.datosPredio.edificios_gobierno.length > 0 ? true: false;
        this.dataEnvioPredio['restricciones']['cuerpos_agua']= ( typeof this.datosPredio.cuerpos_agua =='undefined' ) ? false: true;
        //console.log(this.datosPredio.cuerpos_agua);
        this.camposDiamicosMunicipio.forEach(element => {
            if (element.requerido == 1) {
                if (element.value) {
                    camposDinamicos[element.name] = element.value;
                } else {
                    this.errorFormularioMessage.push(element.description);
                    this.errorFormulario = true;
                }
            }
            if (element.requerido == 3 && this.datosDinamicosActual[element.name].visible) {
                if (element.value) {
                    camposDinamicos[element.name] = element.value;
                } else {
                    this.errorFormularioMessage.push(element.description);
                    this.errorFormulario = true;
                }
            }

        });
       // console.log(this.errorFormularioMessage);
        if (this.errorFormulario == true) {
            return;
        }
        this.dataEnvioPredio['camposDinamicos'] = camposDinamicos;

        //console.log(this.dataEnvioPredio);
        this.apivujService.consultaRequisitos(this.dataEnvioPredio).subscribe((x: any) => {
            this.cancelarTramite();
            this.openSuccessDialog();
            window.open(`${environment.SERVER_ORIGIN}${x.data.url}`, "_blank");
        });
      //  console.log(JSON.stringify(this.dataEnvioPredio));

    }

    openSuccessDialog(): void {
        this.dialog.open(DialogSuccessComponent, {
            width: '505px',
            height: '479px',
            id: 'successDialog',
            disableClose: true,
            panelClass: 'myDialogStyle'
        });
    }

    actividadSeleccionada(v) {
        //console.log(v);
        this.actividadSelected = v.codigo;
        this.actividaddSeleccionada = v.SCIAN;
        this.predioForm.get('nombre').errors
    }

    addActive() {
        this.barraOpen = true;
        // this._renderer.addClass(this.barraLateral.nativeElement, 'active');
    }

    removeActive() {
        this.barraOpen = false;
        //  this._renderer.removeClass(this.barraLateral.nativeElement, 'active');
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

    private _filterActividades(value) {
        const filterValue = value.toLowerCase();
        //console.log(filterValue);
        return this.actividadesEconomicas.filter(option => option.SCIAN.toLowerCase().includes(filterValue));
    }

}
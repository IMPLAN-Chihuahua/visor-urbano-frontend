import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MapaService } from '../../../services/mapa/mapa.service';
import { Municipio } from '../../../models/mapa/Muinicipio';
import { MapaBase } from '../../../models/mapa/MapaBase';
import { CapaMapa } from '../../../models/mapa/CapaMapa';
import { Observable } from 'rxjs';
import { CapaWMS } from '../../../models/mapa/CapaWMS';
// @ts-ignore
import proj4 from 'proj4';
import { map, startWith } from 'rxjs/operators';
import { Router } from '@angular/router';
import { style } from '@angular/animations';
import { FuseUtils } from '@fuse/utils/index';
import { ErrorStateMatcher } from '@angular/material/core';
import {MatDialog} from '@angular/material/dialog';
import { saveAs } from 'file-saver';
import { DialogSuccessComponent } from '../dialog-success/dialog-success.component';


@Component({
    selector: 'app-mapa-view',
    templateUrl: './mapa-view.component.html',
    styleUrls: ['./mapa-view.component.scss']
})
export class MapaViewComponent implements OnInit {
    active: boolean;
    nombre: string;

    constructor(private apivujService: MapaService,
        private router: Router,
        private _formBuilder: FormBuilder,
        private dialog: MatDialog) {
    }

    municipioControl = new FormControl();
    mapaBaseControl = new FormControl();
    municipios: Municipio[] = [];
    mapasBase: MapaBase[] = [];
    // municipioGeom = {geometry: undefined};
    municipioCoords = [];
    predioCoords = [];
    coord: any;
    prediocoord: any;
    direccionInput: boolean = true;
    capasMunicipio: Observable<CapaMapa[]>;
    // tslint:disable-next-line:max-line-length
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
    };
    municipioId = undefined;
    municipio = {
        id: 0,
        nombre: ''
    };

    predioForm: FormGroup;

    filteredOptions: Observable<Municipio[]>;
    filteredActividades: Observable<any[]>;
    mapasBasefilteredOptions: Observable<MapaBase[]>;

    pasoT: number = 1;

    actividadesEconomicas: any;

    actividaddSeleccionada: any;

    controlActividades = new FormControl();

    camposDiamicosMunicipio: any;
    datosDinamicosACtual = new Object();

    actividadSelected;

    dataEnvioPredio: any = new Object();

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
        console.log(this.idActualIngresado, 'Municipio acutal');
        /* this.capasWMS = [
          {
            value: 'manzanas',
            label: 'Manzanas',
            url: 'https://api.vuj.maptitude.xyz/geoserver/VUJ/ows',
            layers: 'VUJ:manzanas',
            visible: true,
            attribution: 'Gobierno de Jalisco',
            opacity: 1.0,
            serverType: 'geoserver',
            format: 'image/png8',
            cqlFilter: 'municipio_id=1'
          },
          {
            value: 'predios',
            label: 'Predios',
            url: 'https://api.vuj.maptitude.xyz/geoserver/VUJ/ows',
            layers: 'VUJ:predios',
            visible: true,
            attribution: 'Gobierno de Jalisco',
            opacity: 1.0,
            serverType: 'geoserver',
            format: 'image/png8',
            cqlFilter: 'municipio_id=1'
          },
        ]; */
        this.capasWMS = [
            {
                value: 'catastro',
                label: 'Catastro',
                url: 'https://api.vuj.maptitude.xyz/geoserver/VUJ/ows',
                layers: 'VUJ:catastro',
                visible: true,
                attribution: 'Gobierno de Jalisco',
                opacity: 1.0,
                serverType: 'geoserver',
                format: 'image/png8',
                cqlFilter: 'municipio_id=0'
            },
        ];
        proj4.defs('EPSG:32613', '+proj=utm +zone=13 +ellps=WGS84 +datum=WGS84 +units=m +no_defs');
        proj4('EPSG:32613');
        this.apivujService.getMunicipios().subscribe(
            response => {
                this.municipios = response;
                console.log('this.municipios');
                console.log(this.municipios);
                if (this.idActualIngresado != '') {
                    this.idActualIngresado = this.idActualIngresado.replace(/-/g, " ")
                    let i = FuseUtils.filterArrayByString(this.municipios, this.idActualIngresado);
                    console.log(i, 'Información del actual municipio filter array');
                    this.municipio = i[0];
                    this.municipioSelected();
                }
            },
            error => console.log(error)
        );
        this.apivujService.getMapasBase().subscribe(
            response => {
                this.mapasBase = response;
                console.log('this.mapasBase');
                console.log(this.mapasBase);
            },
            error => console.log(error)
        );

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
            superficie: ['', [Validators.required, Validators.min(1)]],
        });
        console.log(this.predioForm);
    }

    displayFn(municipio: Municipio): string {
        if (municipio) {
            console.log(municipio);
            this.municipioId = municipio.id;
            this.municipio = municipio;
            console.log(this);
            console.log(this.municipioId);
            // this.getMunicipios(municipio.id);
            return municipio && municipio.nombre ? municipio.nombre : '';
        }
    }


    getMunicipioId(): number {
        console.log('getMunicipioId aqui', this.municipio.id);
        return this.municipio.id;
    }

    municipioSelected(): void {
        console.log('changed');
        this.direccionInput = false;
        console.log(this.filteredOptions, 'Opciones');
        this.router.navigate([`/mapa/${this.municipio.nombre.replace(/ /g, "-")}`]);
        console.log(this.municipio);
        this.apivujService.getGirosMunicipio(this.municipio.id).subscribe((response: any) => {

            this.actividadesEconomicas = response;
            this.filteredActividades = response;
            console.log(this.actividadesEconomicas);
            this.filteredActividades = this.controlActividades.valueChanges
                .pipe(
                    startWith(''),

                    map(value => this._filterActividades(value))
                );
        }
            , error => {
            });

        this.apivujService.getGeomMunicipio(this.municipio.id).subscribe(
            response => {
                const capaswms = this.capasWMS;
                capaswms[0].cqlFilter = `municipio_id=${this.municipio.id}`;
                // capaswms[1].cqlFilter = `municipio_id=${this.municipio.id}`;
                this.capasWMS = [];
                console.log('capasWMS');
                console.log('capasWMS', this.capasWMS);
                // this.municipioGeom = response;
                this.municipioCoords = response.geometry.coordinates[0][0];
                console.log('this.municipioGeom');
                console.log('municipio', this.municipio);
                // console.log(this.municipioGeom);
                console.log(this.municipioCoords);
                console.log(this.aolmap.instance);
                console.log('this.aolview.instance', this.aolview.instance);
                console.log('this.aolview', this.aolview);
                console.log('this.aolview', response.geometry.coordinates);
                console.log('this.aolfeature', this.aolfeature.instance.O.geometry);
                const extent = this.aolfeature.instance.O.geometry.getExtent();
                setTimeout(() => {
                    this.capasWMS = capaswms;
                    this.aolview.instance.fit(
                        extent,
                        { easing: ((t: number) => 10) });
                }, 200);
            },
            error => console.log(error)
        );
        this.apivujService.getCapasMunicipio(this.municipio.id).subscribe(
            response => {
                this.capasMunicipio = response;
                console.log('this.capasMunicipio');
                console.log(response);
                console.log(this.capasMunicipio);
            },
            error => console.log(error)
        );
    }

    iniciarTramite(): void {
        this.pasoT = 2;
        this.createFromPredio();
    }

    iniciarTramiteButton(): void {

        setTimeout(() => { // this will make the execution after the above boolean has changed
            this.searchElement.nativeElement.focus();
            this.toolTipT.show();
            console.log(this.toolTipT);
        }, 0);
    }

    cancelarTramite(){
        this.tramiteList.nativeElement.style.cssText = 'display:none';
        this.pasoT = 1;
    }


    getCoord(event: any): void {
        this.actividaddSeleccionada = '';
        this.datosDinamicosACtual = new Object();
        this.datosPredio= {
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
        };
        this.tramiteList.nativeElement.style.cssText = 'display:none';
        this.pasoT = 1;
        const w = proj4('EPSG:4326', 'EPSG:32613', event.coordinate);
        console.log(w);
        this.apivujService.getWFSFeature(
            `https://api.vuj.maptitude.xyz/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:predios&count=1&outputFormat=application/json&cql_filter=CONTAINS(geom, POINT (${w[0]} ${w[1]}))`
        ).subscribe(
            response => {
                if (response.numberMatched > 0) {
                    /* // console.log('wfs');
                    // console.log(response);
                    // console.log(response.features[0].geometry.coordinates[0]); */
                    this.datosPredio.area_construccion = 0;
                    this.datosPredio.area_predio = response.features[0].properties.superficie_m2;
                    const poly = [];
                    response.features[0].geometry.coordinates[0].forEach(val => {
                        poly.push(proj4('EPSG:32613', 'EPSG:4326', val));
                    });
                    const extent = this.aolfeaturePredio.instance.O.geometry.getExtent();
                setTimeout(() => {
                    
                    this.aolview.instance.fit(
                        extent,
                        { easing: ((t: number) => 10) });
                }, 100);
                    /* console.log(response.features[0].geometry.coordinates[0]);
                    console.log(poly); */
                    this.predioCoords = poly;
                    // console.log('predioCoords', this.predioCoords);

                    const wktstr = 'POLYGON (' +
                        response.features[0].geometry.coordinates.map((ring) => {
                            return '(' + ring.map((p) => {
                                return p[0] + ' ' + p[1];
                            }).join(', ') + ')';
                        }).join(', ') + ')';
                    // console.log(wktstr);
                    this.apivujService.getWFSFeature(
                        `https://mapa.jalisco.gob.mx/geos/vector/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=vjal:r101&outputFormat=application/json&cql_filter=WITHIN(geom, ${wktstr})`
                    ).subscribe(r101 => {
                        if (r101.numberMatched > 0) {
                            console.log('r101', r101);
                            this.datosPredio.escuelas = r101;
                        }
                    });
                    this.apivujService.getWFSFeature(
                        `https://mapa.jalisco.gob.mx/geos/vector/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=vjal:r102&outputFormat=application/json&cql_filter=WITHIN(geom, ${wktstr})`
                    ).subscribe(r102 => {
                        if (r102.numberMatched > 0) {
                            console.log('r102', r102);
                            this.datosPredio.centros_salud = r102;
                        }
                    });
                    this.apivujService.getWFSFeature(
                        `https://mapa.jalisco.gob.mx/geos/vector/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=vjal:r104&outputFormat=application/json&cql_filter=WITHIN(geom, ${wktstr})`
                    ).subscribe(r104 => {
                        if (r104.numberMatched > 0) {
                            console.log('r104', r104);
                            this.datosPredio.edificios_gobierno = r104;
                        }
                    });
                    this.apivujService.getWFSFeature(
                        `https://api.vuj.maptitude.xyz/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:localidades&outputFormat=application/json&cql_filter=CONTAINS(geom, POINT (${w[0]} ${w[1]}))`
                    ).subscribe(localidad => {
                        this.datosPredio.localidad = {}
                        if (localidad.numberMatched > 0) {
                            console.log('localidad', localidad);
                            this.datosPredio.localidad = localidad.features[0].properties;
                        }
                    });
                    this.apivujService.getWFSFeature(
                        `https://api.vuj.maptitude.xyz/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:colonias&outputFormat=application/json&cql_filter=CONTAINS(geom, POINT (${w[0]} ${w[1]}))`
                    ).subscribe(colonia => {
                        this.datosPredio.colonia = {}
                        if (colonia.numberMatched > 0) {
                            console.log('colonia', colonia);
                            this.datosPredio.colonia = colonia.features[0].properties;
                        }
                    });
                    this.apivujService.getWFSFeature(
                        `https://api.vuj.maptitude.xyz/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:denue&outputFormat=application/json&cql_filter=WITHIN(geom, ${wktstr})`
                    ).subscribe(denue => {
                        if (denue.numberMatched > 0) {
                            console.log('denue', denue);
                            this.datosPredio.denue = denue;
                        }
                    });
                    this.apivujService.getWFSFeature(
                        `https://api.vuj.maptitude.xyz/geoserver/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:construccion2&outputFormat=application/json&cql_filter=WITHIN(geom, ${wktstr})`
                    ).subscribe(res => {
                        this.construccionCoords = [];
                        if (res.numberMatched > 0) {
                            console.log('segundo subscribe', res);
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
                        this.tramiteList.nativeElement.style.cssText = 'display:inline';
                        // alert(JSON.stringify(this.datosPredio));
                    });
                    this.apivujService.getRequisitosMunicipio(this.municipio.id).subscribe((response: any) => {

                        console.log(response);
                        response.data.forEach(element => {
                            console.log(element);
                            this.datosDinamicosACtual[element.name] = element;
                            if (element.requerido == 3) {
                                this.datosDinamicosACtual[element.name].visible = false;
                            }
                        });
                        this.camposDiamicosMunicipio = response.data;
                    }
                        , error => {
                        });

                    this.apivujService.getGoogleMapsGeo(
                        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${event.coordinate[1]},${event.coordinate[0]}&key=AIzaSyAPJOFYKRav1z3IxoK-URalWtPY4KKTAb0`
                    ).subscribe(domicilio => {
                        this.datosPredio.domicilio = {}
                        this.datosPredio.calle = ""
                        console.log("google", domicilio)
                        if (domicilio.results.length > 0) {
                            console.log('domicilio', domicilio.results[0]);
                            const addr = domicilio.results[0]
                            const formaddr = addr.formatted_address.split(",")[0];
                            this.datosPredio.domicilio = domicilio.results[0];
                            this.datosPredio.calle = formaddr;
                        }
                    });
                }
            },
            error => console.log(error)
        );
    }

    campoDinamicoFunction(e) {

        if (e.campo_afectado != '') {
            if (e.campo_afectado.includes(',')) {
                let arrayAfectado = e.campo_afectado.split(',');
                for (let index = 0; index < arrayAfectado.length; index++) {
                    const element = arrayAfectado[index];
                    if (e.value == this.datosDinamicosACtual[element].condicion_visible) {

                        this.datosDinamicosACtual[element].visible = true;
                    } else {
                        this.datosDinamicosACtual[element].visible = false;
                        this.datosDinamicosACtual[element].value = null;

                    }

                }

            } else {
                if (e.value == this.datosDinamicosACtual[e.campo_afectado].condicion_visible) {

                    this.datosDinamicosACtual[e.campo_afectado].visible = true;
                } else {
                    this.datosDinamicosACtual[e.campo_afectado].visible = false;
                    this.datosDinamicosACtual[e.campo_afectado].value = null;

                }
            }

        }
    }

    consultarRequisitos() {
        console.log(this.predioForm.get('nombre'));
        if (this.predioForm.valid) {
            this.dataEnvioPredio = this.predioForm.value;
        }


        let camposDinamicos = new Object();
        this.dataEnvioPredio['id_municipio'] = this.municipio.id;
        this.dataEnvioPredio['municipio'] = this.municipio.nombre;
        this.dataEnvioPredio['codigo_scian'] = this.actividadSelected;
        this.dataEnvioPredio['nombre_scian'] = this.actividaddSeleccionada;
        this.dataEnvioPredio['superficie_propiedad'] = this.datosPredio.area_predio;
        /*
        switch (this.datosDinamicosACtual['quien_tramita']) {
            case 'carta_poder':
              this.dataEnvioPredio['caracter']='Carta poder';
              if(this.datosDinamicosACtual['carta_poder_rad']=='persona_fisica'){
                  this.dataEnvioPredio['tipo_persona']='Fisica';
              }else{
                  this.dataEnvioPredio['tipo_persona']='Moral';
              }
                break;
            case 'propietario':
              this.dataEnvioPredio['caracter']='Propietario';
              if(this.datosDinamicosACtual['propietario_rad']=='propietario_i'){
                  this.dataEnvioPredio['tipo_persona']='Fisica';
              }else{
                  this.dataEnvioPredio['tipo_persona']='Moral';
              }
                break;
            case 'arrendatario':
              this.dataEnvioPredio['caracter']='Arrendatario';
              if(this.camposDiamicosMunicipio['arrendatario_rad']=='arrendatario_i'){
                  this.dataEnvioPredio['tipo_persona']='Fisica';
              }else{
                  this.dataEnvioPredio['tipo_persona']='Moral';
              }
                break;
        
        }
        */

        this.camposDiamicosMunicipio.forEach(element => {
            if (element.value) {
                camposDinamicos[element.name] = element.value;
            }
        });
        this.dataEnvioPredio['camposDinamicos'] = camposDinamicos;

        console.log(this.dataEnvioPredio);
        this.apivujService.consultaRequisitos(this.dataEnvioPredio).subscribe((x:any) => {
            window.open(x.data.url, "_blank");
          /*  saveAs(new Blob([x.], {type: MIME_TYPES[EXT]}), fileName);
            var file = new Blob([x.data], {
                type: 'application/pdf'
              });
              var fileURL = URL.createObjectURL(file);
              var a = document.createElement('a');
              a.href = fileURL;
              a.target = '_blank';
              a.download = 'pdfFile.pdf';
              document.body.appendChild(a);
              a.click(); */
        });
        console.log(JSON.stringify(this.dataEnvioPredio));

    }

    openSuccessDialog(errore: string): void{
        let dialogRef = this.dialog.open(DialogSuccessComponent, {
            width: '505px',
            height:'479px',
            id:'successDialog',
            disableClose:true,

            panelClass: 'myDialogStyle'
        });
    }
    actividadSeleccionada(v) {
        console.log(v);
        this.actividadSelected = v.codigo;
        this.actividaddSeleccionada = v.SCIAN;
        this.predioForm.get('nombre').errors
    }

    private _filter(nombre: string): Municipio[] {
        const filterValue = nombre.toLowerCase();
        console.log(filterValue)
        return this.municipios.filter(option => option.nombre.toLowerCase().indexOf(filterValue) === 0);
    }

    displayMapaBaseFn(mapaBase: MapaBase): string {
        this.mapaBase = mapaBase;
        console.log('mapaBase', this.mapaBase);
        return mapaBase && mapaBase.label ? mapaBase.label : '';
    }

    private _mapaBaseFilter(nombre: string): MapaBase[] {
        const filterValue = nombre.toLowerCase();
        return this.mapasBase.filter(option => option.label.toLowerCase().indexOf(filterValue) === 0);
    }

    private _filterActividades(value) {
        const filterValue = value.toLowerCase();
        console.log(filterValue);
        return this.actividadesEconomicas.filter(option => option.SCIAN.toLowerCase().includes(filterValue));
    }

}
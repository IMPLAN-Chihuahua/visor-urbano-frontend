import {Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren} from '@angular/core';
import {CapaMapa} from '../../../models/mapa/CapaMapa';
import {environment} from "@env/environment";
import {fuseAnimations} from '@fuse/animations';
// @ts-ignore
import proj4 from 'proj4';
import * as ol from "openlayers";
import {LocalStorageService} from "@shared/services/storage.service";
import {MapaService} from "../../../services/mapa/mapa.service";
import {MatDialog} from "@angular/material/dialog";
import {Observable} from "rxjs";

@Component({
    selector: 'app-impacto',
    templateUrl: './impacto.component.html',
    styleUrls: ['./impacto.component.scss'],
    animations: fuseAnimations
})
export class ImpactoComponent implements OnInit {
    mapZoom: number = 8;
    WMSInfo = {mostrar: false, contenido: []};
    capasMunicipio: Observable<CapaMapa[]>;
    aolInteraction: string = '';
    municipioCoords = [];
    coord;
    isLoading: boolean = false;
    panelHerramientas = false;
    herramientaActiva: string = 'capas'
    popUp: ol.Overlay;

    @ViewChild('impactoFeatureMunicipio') impactoFeatureMunicipio: any;
    @ViewChild('impactoMap') impactoMap: any;
    @ViewChild('impactoView') impactoView: any;
    @ViewChild('popUps') popUps: ElementRef;
    @ViewChildren('SourceWMS') SourceWMS: QueryList<any>;

    constructor(
        private _store: LocalStorageService,
        private _mapaService: MapaService,
        private _matDialog: MatDialog,
    ) {
    }

    ngOnInit(): void {
        proj4.defs('EPSG:32613', '+proj=utm +zone=13 +ellps=WGS84 +datum=WGS84 +units=m +no_defs');
        proj4('EPSG:32613');
        this.getData()
    }

    onClickOverMap(event: any): void {
        const clickCoord4326 = event.coordinate;
        const clickCoord32613 = proj4('EPSG:4326', 'EPSG:32613', clickCoord4326);
        console.log(this.impactoView.instance)
        const resolution = this.impactoView.instance.getResolution()
        console.log(resolution)

        console.log("onClickOverMap", event)
        console.log(this.aolInteraction)

        if (this.aolInteraction === 'info') {

            this.WMSInfo = {mostrar: false, contenido: []};
            this.WMSInfo.mostrar = true
            let urlsInfo = []
            this.popUp = new ol.Overlay({
                element: this.popUps.nativeElement,
                position: event.coordinate,
                autoPan: true,
                autoPanAnimation: {
                    source: event.coordinate
                }
            });
            let d = this.popUp.setPosition(clickCoord4326);
            this.impactoMap.instance.addOverlay(this.popUp);
            let idt = ol.Map;
            if (this.SourceWMS.length) {
                this.SourceWMS.forEach(source => {
                    const layersName = source.instance.getParams().LAYERS.split(":")
                    let nombreCapa
                    layersName.length === 2 ? nombreCapa = layersName[1] : nombreCapa = layersName[0]
                    const urlInfo = source.instance.getGetFeatureInfoUrl(clickCoord4326, resolution, 'EPSG:4326',
                        {'INFO_FORMAT': 'application/json', FEATURE_COUNT: 10})
                    urlsInfo.push([nombreCapa, urlInfo])
                })
                if (urlsInfo.length) {
                    urlsInfo.forEach(url => {
                        this._mapaService.getWFSFeature(url[1]).subscribe(response => {
                            if (response.numberReturned > 0) {
                                // filtrar solo vectores
                                this.WMSInfo.contenido.push({nombre: url[0], datos: response})
                            }
                        })
                    })
                }
            }
        }
    }

    setHerramientaActiva(event) {
        this.herramientaActiva = event
    }

    setInteraction(event) {
        this.aolInteraction = event
    }

    dataTableKeyValue(data) {
        console.log("data", data)
        const d = Object.entries(data).map(val => {
            return {clave: val[0], valor: String(val[1])}
        })
        console.log("d", d)
        return d
    }

    quitarPopupInfo(): void {
        this.WMSInfo = {mostrar: false, contenido: []};
    }

    obtenerInfo() {
        //this.limpiarMapa()
        this.aolInteraction = 'info';
    }

    showNombreCapa(data) {
        return data.split(".")[0]
    }

    getData() {
        this.isLoading = true;
        let user = this._store.get('usr')
        this._mapaService.getGeomMunicipio(user.id_municipio).subscribe(
            municipio => {
                this.municipioCoords = [];
                this.isLoading = false;
                municipio.geometry.coordinates[0].forEach(val => {
                    this.municipioCoords.push(proj4('EPSG:32613', 'EPSG:4326', val));
                });
                console.log("this.municipioCoords", this.municipioCoords)
                const extent = this.impactoFeatureMunicipio.instance.O.geometry.getExtent();
                setTimeout(() => {
                    this.impactoView.instance.fit(extent, {duration: 200});
                }, 150);
            },
            (error) => {
                this.isLoading = false;
                // console.log(error);
            }
        )
        this._mapaService.getCapasMunicipio(user.id_municipio).subscribe(
            response => {
                this.capasMunicipio = response;
            }, error => {
                // console.log(error)
            }
        );
    }

}

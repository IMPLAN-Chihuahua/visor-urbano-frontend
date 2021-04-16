import {Component, OnInit, ViewChild} from '@angular/core';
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
    mapZoom: number = 7;
    WMSInfo = {mostrar: false, contenido: []};
    capasMunicipio: Observable<CapaMapa[]>;
    aolInteraction: string = '';
    municipioCoords = [];
    coord;
    isLoading: boolean = false;
    panelHerramientas = false;
    herramientaActiva: string = 'capas'

    @ViewChild('impactoFeatureMunicipio') impactoFeatureMunicipio: any;
    @ViewChild('impactoView') impactoView: any;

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
        console.log("onClickOverMap", event)
    }

    setHerramientaActiva(event) {
        this.herramientaActiva = event
    }

    dataTableKeyValue(data) {
        return Object.entries(data).map(val => {
            return {clave: val[0], valor: String(val[1])}
        })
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
                    this.impactoView.instance.fit(extent, {duration: 1000});
                }, 300);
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

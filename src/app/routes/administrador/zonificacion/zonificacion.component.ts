import {Component, OnInit} from '@angular/core';
import {CapaMapa} from '../../../models/mapa/CapaMapa';
import {environment} from "@env/environment";
// @ts-ignore
import proj4 from 'proj4';
import * as ol from "openlayers";
import {LocalStorageService} from "@shared/services/storage.service";
import {MapaService} from "../../../services/mapa/mapa.service";
import {MatDialog} from "@angular/material/dialog";

@Component({
    selector: 'app-zonificacion',
    templateUrl: './zonificacion.component.html',
    styleUrls: ['./zonificacion.component.scss']
})
export class ZonificacionComponent implements OnInit {
    mapZoom: number = 7;
    WMSInfo = {mostrar: false, contenido: []};
    capasMunicipio = new CapaMapa;
    aolInteraction: string = '';
    municipioCoords = [];
    coord;
    isLoading: boolean = false;

    constructor(
        private _store: LocalStorageService,
        private _mapaService: MapaService,
        private _matDialog: MatDialog,
    ) {
    }

    ngOnInit(): void {
    }

    onClickOverMap(event: any): void {
        console.log("onClickOverMap")
    }

    quitarPopupInfo(): void {
        this.WMSInfo = {mostrar: false, contenido: []};
    }

    dataTableKeyValue(data) {
        return Object.entries(data).map(val => {
            return {clave: val[0], valor: String(val[1])}
        })
    }

    showNombreCapa(data) {
        return data.split(".")[0]
    }

    comercialPoligonoTerminado(event): void {
        let geojsonDenue = []
        let filtroActividades;
        let cqlFilter = "";
        const denuebaseurl = `${environment.SERVER_ORIGIN_GEO_SERVER}/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:denue&outputFormat=application/json&srsName=EPSG:4326&cql_filter=`
        const municipiosbaseurl = `${environment.SERVER_ORIGIN_GEO_SERVER}/ows?service=WFS&request=GetFeature&version=2.0.0&typename=VUJ:municipio&outputFormat=application/json&cql_filter=`

    }

    getData() {
        let user = this._store.get('usr')
        console.log()
        this._mapaService.getCapasMunicipio(user.id_municipio).subscribe(
            (capas: any) => {
                this.isLoading = !!!capas;
            },
            (error) => {
                this.isLoading = false;
                // console.log(error);
            }
        )
    }

}

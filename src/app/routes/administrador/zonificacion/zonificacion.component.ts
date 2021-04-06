import {Component, OnInit} from '@angular/core';
import {CapaMapa} from '../../../models/mapa/CapaMapa';
import {environment} from "@env/environment";
// @ts-ignore
import proj4 from 'proj4';
import * as ol from "openlayers";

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

    constructor() {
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

}

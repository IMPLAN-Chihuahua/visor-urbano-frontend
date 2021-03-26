import {Component, OnInit} from '@angular/core';

@Component({
    selector: 'app-zonificacion',
    templateUrl: './zonificacion.component.html',
    styleUrls: ['./zonificacion.component.scss']
})
export class ZonificacionComponent implements OnInit {
    mapZoom: number = 7;
    WMSInfo = {mostrar: false, contenido: []};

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

}

import {Component, OnInit, Input, Output, EventEmitter} from '@angular/core';
import {fuseAnimations} from '@fuse/animations';
import {Observable} from 'rxjs';

@Component({
    selector: 'app-map-sidebar',
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.scss'],
    animations: fuseAnimations
})
export class SidebarComponent implements OnInit {
    @Input('activeMedia') activeMedia: any;
    @Input('barraIOpen') barraIOpen: any;
    @Input('barraInfoOpen') barraInfoOpen: any = false;
    @Input() panelHerramientasIsOpen: boolean;
    @Input() municipioId: number = 0;

    @Output() barra = new EventEmitter<boolean>();
    @Output() newTramite = new EventEmitter<boolean>();
    @Output() panelHerramientasStatus = new EventEmitter<boolean>();
    @Output() panelHerramientasHerramientaActiva = new EventEmitter<boolean>();
    barraI = false;

    constructor() {
    }

    ngOnInit(): void {
        console.log(this.activeMedia);
        //  this.activeMedia.pipe(r=> r).subscribe(respuesta => console.log(respuesta));
        if (this.activeMedia == 'xs') {
            // this.removeActive();
        } else {
            //   this.addActive();
            this.barraI = true;
        }
    }

    removeActive() {
        this.barraI = false;
        this.barra.emit(false);
    }

    iniciarTramiteButton(): void {
        this.newTramite.emit(true);
    }

    panelHerramientasButton(value): void {
        this.panelHerramientasIsOpen = !this.panelHerramientasIsOpen
        console.log("this.panelCapasIsOpen", this.panelHerramientasIsOpen)
        this.panelHerramientasStatus.emit(this.panelHerramientasIsOpen);
        this.panelHerramientasHerramientaActiva.emit(value);
    }


}

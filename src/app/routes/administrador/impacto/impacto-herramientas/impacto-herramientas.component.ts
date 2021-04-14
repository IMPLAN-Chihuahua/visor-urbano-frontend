import {Component, Input, Output, EventEmitter, OnChanges, SimpleChanges} from '@angular/core';

@Component({
    selector: 'app-impacto-herramientas',
    templateUrl: './impacto-herramientas.component.html',
    styleUrls: ['./impacto-herramientas.component.scss']
})
export class ImpactoHerramientasComponent implements OnChanges {
    @Input() capasMunicipio: any;
    @Input() herramientaActiva: string;
    @Input() mapaInteraccion: string;
    @Input() sourceMediciones: any;
    @Output() capasMunicipioChange = new EventEmitter();
    @Output() dibujoAnalisisComercial: EventEmitter<string> = new EventEmitter<string>()
    @Output() mapaInteraccionSeleccionado: EventEmitter<string> = new EventEmitter<string>()
    capaOpacidad: number = undefined;

    constructor() {
    }

    capasMunicipioWMS(): any {
        return this.capasMunicipio ? this.capasMunicipio.filter(val => val.type === 'wms') : []
    }

    updateCapasMunicipio(): void {
        if (this.capasMunicipio) {
            this.capasMunicipioChange.emit(this.capasMunicipio)
        }
    }

    updateMapaInteraccion(value): void {
        this.mapaInteraccionSeleccionado.emit(value)
        //this.limpiarMediciones.emit(true)
    }

    dibujarAnalisis(value) {
        this.dibujoAnalisisComercial.emit(value);
    }

    ngOnChanges(changes: SimpleChanges) {
        this.updateCapasMunicipio();
    }

}

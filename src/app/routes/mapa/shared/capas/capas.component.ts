import {Component, Input, Output, EventEmitter, OnChanges, SimpleChanges} from '@angular/core';


@Component({
    selector: 'app-capas',
    templateUrl: './capas.component.html',
    styleUrls: ['./capas.component.scss']
})
export class CapasComponent implements OnChanges {
    @Input() capasMunicipio: any;
    @Input() herramientaActiva: string;
    @Input() mapaInteraccion: string;
    @Input() sourceMediciones: any;
    @Output() capasMunicipioChange = new EventEmitter();
    @Output() limpiarMediciones = new EventEmitter();
    @Output() dibujoAnalisisComercial: EventEmitter<string> = new EventEmitter<string>()
    @Output() mapaInteraccionSeleccionado: EventEmitter<string> = new EventEmitter<string>()
    capaOpacidad: number = undefined;

    constructor() {
    }

    print(val) {
        console.log(val)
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
    }


    borrarMediciones(): void {
        this.limpiarMediciones.emit(true)
    }





    dibujarAnalisis(value) {
        console.log(value);
        this.dibujoAnalisisComercial.emit(value);
    }

    ngOnChanges(changes: SimpleChanges) {
        this.updateCapasMunicipio();
    }

}

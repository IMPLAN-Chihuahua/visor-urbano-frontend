import {Component, Input, Output, EventEmitter, OnChanges, SimpleChanges} from '@angular/core';

@Component({
    selector: 'app-capas',
    templateUrl: './capas.component.html',
    styleUrls: ['./capas.component.scss']
})
export class CapasComponent implements OnChanges {
    @Input() capasMunicipio: string;
    @Input() herramientaActiva: string;
    @Input() mapaInteraccion: string;
    @Output() capasMunicipioChange = new EventEmitter();
    @Output() dibujoAnalisisComercial: EventEmitter<string> = new EventEmitter<string>()
    @Output() mapaInteraccionSeleccionado: EventEmitter<string> = new EventEmitter<string>()
    capaOpacidad: number = undefined;

    constructor() {
    }

    print(val) {
        console.log(val)
    }

    updateCapasMunicipio(): void {
        if (this.capasMunicipio) {
            this.capasMunicipioChange.emit(this.capasMunicipio)
            this.mapaInteraccionSeleccionado.emit(this.mapaInteraccion)
        }
    }

    dibujarAnalisis(value) {
        console.log(value);
        this.dibujoAnalisisComercial.emit(value);
    }

    ngOnChanges(changes: SimpleChanges) {
        this.updateCapasMunicipio();
    }

}

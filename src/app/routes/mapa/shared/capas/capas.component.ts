import {Component, Input, Output, EventEmitter, OnChanges, SimpleChanges} from '@angular/core';

@Component({
    selector: 'app-capas',
    templateUrl: './capas.component.html',
    styleUrls: ['./capas.component.scss']
})
export class CapasComponent implements OnChanges {
    @Input() capasMunicipio: any;
    @Output() capasMunicipioChange = new EventEmitter();
    capaOpacidad: number = undefined;

    constructor() {
    }

    updateCapasMunicipio(): void {
        if (this.capasMunicipio) {
            this.capasMunicipioChange.emit(this.capasMunicipio)
        }
    }

    valueChange(): void {
        this.capasMunicipioChange.emit(this.capasMunicipio)
    }

    ngOnChanges(changes: SimpleChanges) {
        this.updateCapasMunicipio();
    }

}

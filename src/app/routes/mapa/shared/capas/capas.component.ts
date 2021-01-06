import {Component, OnInit, Input, Output, EventEmitter, OnChanges, SimpleChanges, ViewChild} from '@angular/core';

@Component({
    selector: 'app-capas',
    templateUrl: './capas.component.html',
    styleUrls: ['./capas.component.scss']
})
export class CapasComponent implements OnInit, OnChanges {
    @Input() capasMunicipio: any;
    @Output() capasMunicipioChange = new EventEmitter();
    capaOpacidad: number = undefined;

    constructor() {
    }

    updateCapasMunicipio(): void {
        if (this.capasMunicipio) {
            console.log("this.capasMunicipio updateCapasMunicipio", this.capasMunicipio)
            this.capaOpacidad = undefined;
            this.capasMunicipioChange.emit(this.capasMunicipio)
        }
    }

    valueChange(): void {
        console.log("valueChange", this.capasMunicipio)
        this.capasMunicipioChange.emit(this.capasMunicipio)
    }

    ngOnChanges(changes: SimpleChanges) {
        console.log("changes", changes.capasMunicipio)
        this.updateCapasMunicipio();
    }

    ngOnInit(): void {
    }


}

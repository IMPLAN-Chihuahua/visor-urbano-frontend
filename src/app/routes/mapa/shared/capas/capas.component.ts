import {Component, OnInit, Input, Output, EventEmitter, OnChanges, SimpleChanges, ViewChild} from '@angular/core';

@Component({
    selector: 'app-capas',
    templateUrl: './capas.component.html',
    styleUrls: ['./capas.component.scss']
})
export class CapasComponent implements OnInit, OnChanges {
    @Input() capasMunicipio: any;
    @Output() capasMunicipioChange = new EventEmitter();

    constructor() {
    }

    updateCapasMunicipio(): void {
        console.log("this.capasMunicipio updateCapasMunicipio", this.capasMunicipio)
        this.capasMunicipioChange.emit(this.capasMunicipio)
    }

    cambiarOpacidad(indice): void {
        console.log("cambiar opacidad", indice)
    }



    ngOnChanges(changes: SimpleChanges) {
        console.log("changes", changes.capasMunicipio)
        if (this.capasMunicipio && !changes.capasMunicipio.firstChange) {
            console.log("si capas")
            this.capasMunicipio.forEach(capa => {
                if (capa.opacity === "2.00")
                    capa.opacity = "0.7"
            })
            this.updateCapasMunicipio();
        }
    }

    ngOnInit(): void {
    }


}

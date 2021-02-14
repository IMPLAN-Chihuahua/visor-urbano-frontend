import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {FormGroup} from "@angular/forms";
import {MatDialogRef} from "@angular/material/dialog";
import {CapaMapa} from "../../../../models/administrador/capaMapa.model";

@Component({
    selector: 'app-capas-municipio-dialog',
    templateUrl: './capas-municipio-dialog.component.html',
    styleUrls: ['./capas-municipio-dialog.component.scss']
})
export class CapasMunicipioDialogComponent implements OnInit {
    public modelCapa: CapaMapa = new CapaMapa();
    public capaForm: FormGroup;
    public action: string;
    public dialogTitle: string;
    errors = [];
    @ViewChild("errorsdiv") errorDiv: ElementRef;

    constructor(
        public matDialogRef: MatDialogRef<CapasMunicipioDialogComponent>,
    ) {
    }

    ngOnInit(): void {
    }

    tipoRequisitoClear(): void {
        console.log("tipoRequisitoClear")
    }

    addOpcion(): void {
        console.log("addOpcion")
    }

    removeOpcion(): void {
        console.log("removeOpcion")
    }

}

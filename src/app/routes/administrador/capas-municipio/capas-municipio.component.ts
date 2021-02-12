import {Component, OnInit} from '@angular/core';
import {MatDialog} from "@angular/material/dialog";
import {FormGroup} from "@angular/forms";
import {CapasMunicipioDialogComponent} from "./capas-municipio-dialog/capas-municipio-dialog.component";

@Component({
    selector: 'app-capas-municipio',
    templateUrl: './capas-municipio.component.html',
    styleUrls: ['./capas-municipio.component.scss']
})
export class CapasMunicipioComponent implements OnInit {
    dialogRef;

    constructor(
        private _matDialog: MatDialog,
    ) {
    }

    ngOnInit(): void {
    }

    agregarCapa() {
        console.log("agregarCapa")
        this.dialogRef = this._matDialog.open(CapasMunicipioDialogComponent, {
            // width:'30%',
            panelClass: 'requisito-form-dialog',
            data: {
                action: 'new'
            },
        });
        this.dialogRef.afterClosed()
            .subscribe((response: FormGroup) => {
                //this.getData();
            });
    }

}

import {Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import {RolesService} from 'app/services/administrador/roles/roles.service';
import {CapaMapa} from '../../../../models/administrador/capaMapa.model';
import Swal from 'sweetalert2';

@Component({
    templateUrl: './capas-municipio-dialog.component.html',
    styleUrls: ['./capas-municipio-dialog.component.scss']
})
export class CapasMunicipioDialogComponent implements OnInit {

    public modelCapa: CapaMapa = new CapaMapa();
    public capaForm: FormGroup;
    public action: string;
    public dialogTitle: string;

    formTipoWMS: boolean = false

    constructor(public matDialogRef: MatDialogRef<CapasMunicipioDialogComponent>,
                @Inject(MAT_DIALOG_DATA) private _data: any,
                private fb: FormBuilder,
                private roleService: RolesService) {
        this.action = _data.action;
    }

    ngOnInit(): void {
        this.dialogTitle = this._data.dialogTitle || '';
        if (this._data.action == 'new') {
        } else {
            this.modelCapa = this._data.role;
        }
        this.capaForm = this.fb.group({
            id: [this.modelCapa.id],
            value: [this.modelCapa.value, Validators.required],
            label: [this.modelCapa.label, Validators.required],
            type: [this.modelCapa.type, Validators.required],
            version: [this.modelCapa.version],
            attribution: [this.modelCapa.attribution, Validators.required],
            visible: [this.modelCapa.visible],
            url: [this.modelCapa.url, Validators.required],
            layers: [this.modelCapa.layers, Validators.required],
            projection: [this.modelCapa.projection, Validators.required],

        });
    }

    capaMunicipioClear(event) {
        console.log(event)
        event.value === 'wms' ? this.formTipoWMS = true : this.formTipoWMS = false

    }

    saveRole() {
        if (this.action == 'edit') {
            this.roleService.storeRoles(this.capaForm.value)
                .subscribe(resp => {
                    Swal.fire({
                        title: 'Exito!',
                        text: 'Guardado Correctamente!',
                        icon: 'success',
                        confirmButtonText: 'Ok'
                    });
                })
        } else {

            this.roleService.storeRoles(this.capaForm.value)
                .subscribe(resp => {
                    Swal.fire({
                        title: 'Exito!',
                        text: 'Guardado Correctamente!',
                        icon: 'success',
                        confirmButtonText: 'Ok'
                    });
                })
        }
    }
}
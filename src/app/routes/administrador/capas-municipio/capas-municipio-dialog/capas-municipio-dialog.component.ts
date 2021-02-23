import {Component, Inject, OnInit, Output, EventEmitter, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import {RolesService} from 'app/services/administrador/roles/roles.service';
import {CapaMapa} from '../../../../models/administrador/capaMapa.model';
import Swal from 'sweetalert2';
import {LocalStorageService} from "@shared/services/storage.service";
import {MapaService} from "../../../../services/mapa/mapa.service";

@Component({
    templateUrl: './capas-municipio-dialog.component.html',
    styleUrls: ['./capas-municipio-dialog.component.scss']
})
export class CapasMunicipioDialogComponent implements OnInit {

    public capaMapa: CapaMapa;
    public capaForm: FormGroup;
    public action: string;
    public dialogTitle: string;

    formTipoWMS: boolean = false

    constructor(public matDialogRef: MatDialogRef<CapasMunicipioDialogComponent>,
                @Inject(MAT_DIALOG_DATA) private _data: any,
                private _formBuilder: FormBuilder,
                private roleService: RolesService,
                private _store: LocalStorageService,
                private _mapaService: MapaService) {
        this.action = _data.action;

        if (this.action === 'edit') {
            console.log("editrr", this._data)
            this.dialogTitle = 'Editar capa';
            this.capaMapa = _data.data;
        } else {
            this.dialogTitle = 'Agregar capa';
            this.capaMapa = new CapaMapa({});
        }

        this.capaForm = this.createCapaForm('xyz');
    }

    createCapaForm(type): FormGroup {
        if (!this.capaMapa.type.length) {
            this.capaMapa.type = type
        }
        if (this.capaMapa.type === 'wms') {
            this.formTipoWMS = true
        }
        return this._formBuilder.group({
            id: [this.capaMapa.id],
            value: [this.capaMapa.value, [Validators.required, Validators.pattern('^[a-zA-Z]+$')]],
            label: [this.capaMapa.label, Validators.required],
            type: [this.capaMapa.type, Validators.required],
            url: [this.capaMapa.url, [Validators.required, Validators.pattern('https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+\{\}.~#?&//=]*)')]],
            attribution: [this.capaMapa.attribution, Validators.required],
            order: [this.capaMapa.order, Validators.required],
            opacity: [this.capaMapa.opacity],
            version: [this.capaMapa.version],
            visible: [this.capaMapa.visible],
            layers: [this.capaMapa.layers],
            projection: [this.capaMapa.projection],
            format: [this.capaMapa.format],
        });
    }

    ngOnInit() {
        this.dialogTitle = this._data.dialogTitle || '';
        if (this._data.action == 'new') {
            // algo
        } else {
            //this.modelCapa = this._data.role;
        }
    }

    agregarCapa(): void {
        let datosCapa = this.capaForm.value
        let user = this._store.get('usr')
        datosCapa.owner = 1
        datosCapa.municipality = [user.id_municipio]

        if (datosCapa.type === 'xyz') {
            datosCapa.layers = "xyz"
            datosCapa.projection = "xyz"
            datosCapa.format = "xyz"
            datosCapa.version = "1.0"
        }
        this.matDialogRef.close(this.capaForm)

        this._mapaService.agregarCapaMunicipio(datosCapa).subscribe(response => {
            setTimeout(() => {
                Swal.fire({
                    title: 'Exito!',
                    text: 'Guardado Correctamente!',
                    icon: 'success',
                    confirmButtonText: 'Ok'
                });
            }, 1000)
        })
    }

    actualizarCapa(data): void {
        let datosCapa = this.capaForm.value
        let user = this._store.get('usr')
        datosCapa.owner = 1

        datosCapa.municipality = [user.id_municipio]

        if (datosCapa.type === 'xyz') {
            datosCapa.layers = "xyz"
            datosCapa.projection = "xyz"
            datosCapa.format = "xyz"
            datosCapa.version = "1.0"
        }

        this.matDialogRef.close(this.capaForm)

        this._mapaService.actualizarCapaMunicipio(datosCapa).subscribe(response => {
            Swal.fire({
                title: 'Exito!',
                text: 'Guardado Correctamente!',
                icon: 'success',
                confirmButtonText: 'Ok'
            });
        })
    }

    capaMunicipioClear(event) {
        event.value === 'wms' ? this.formTipoWMS = true : this.formTipoWMS = false
        this.capaForm = this.createCapaForm(event.value);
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
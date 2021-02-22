import {Component, Inject, OnInit, Output, EventEmitter} from '@angular/core';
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
    @Output() capasMunicipioChange = new EventEmitter();

    public modelCapa: CapaMapa = new CapaMapa();
    public capaForm: FormGroup;
    public action: string;
    public dialogTitle: string;

    formTipoWMS: boolean = false

    constructor(public matDialogRef: MatDialogRef<CapasMunicipioDialogComponent>,
                @Inject(MAT_DIALOG_DATA) private _data: any,
                private fb: FormBuilder,
                private roleService: RolesService,
                private _store: LocalStorageService,
                private _mapaService: MapaService,
    ) {
        this.action = _data.action
    }

    ngOnInit() {
        this.dialogTitle = this._data.dialogTitle || '';
        if (this._data.action == 'new') {
            // algo
        } else {
            //this.modelCapa = this._data.role;
        }
        this.capaForm = this.fb.group({
            id: [this.modelCapa.id],
            value: [this.modelCapa.value, [Validators.required, Validators.pattern('^[a-zA-Z]+$')]],
            label: [this.modelCapa.label, Validators.required],
            type: [this.modelCapa.type, Validators.required],
            url: [this.modelCapa.url, [Validators.required, Validators.pattern('https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+\{\}.~#?&//=]*)')]],
            attribution: [this.modelCapa.attribution, Validators.required],
            order: [this.modelCapa.order, Validators.required],
            opacity: [this.modelCapa.opacity],
            version: [this.modelCapa.version],
            visible: [this.modelCapa.visible],
            layers: [this.modelCapa.layers],
            projection: [this.modelCapa.projection],
            format: [this.modelCapa.format],
        });
    }

    guardar(): void {
        let datosCapa = this.capaForm.value
        let user = this._store.get('usr')
        console.log("user", user)

        datosCapa.municipality = [user.id_municipio]

        if (datosCapa.type === 'xyz') {
            datosCapa.layers = "xyz"
            datosCapa.projection = "xyz"
            datosCapa.format = "xyz"
            datosCapa.version = "1.0"
            datosCapa.owner = 1
        }

        console.log("_store", this._store)
        console.log("_data", this._data)

        console.log("user", user)
        this.matDialogRef.close(this.capaForm)

        console.log("datosCapa", datosCapa)
        this._mapaService.agregarCapaMunicipio(datosCapa).subscribe(response => {
            console.log("agregarCapaMunicipio", response)
            // output mandar getData()
            this.capasMunicipioChange.emit(this.getCapasMunicipioList())
        })
    }

    async getCapasMunicipioList() {
        let user = this._store.get('usr')
        console.log("user", user)
        console.log("user id", user.id_municipio)
        const listaCapas = await this._mapaService.getCapasMunicipio(user.id_municipio)
        console.log("listaCapas", listaCapas)
        return listaCapas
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
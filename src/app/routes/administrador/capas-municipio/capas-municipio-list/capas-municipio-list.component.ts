import {Component, OnInit, TemplateRef, ViewChild} from '@angular/core';
import {MtxGridColumn} from "@ng-matero/extensions";
import {MapaService} from '../../../../services/mapa/mapa.service'
import {LocalStorageService} from "@shared/services/storage.service";

@Component({
    selector: 'app-capas-municipio-list',
    templateUrl: './capas-municipio-list.component.html',
    styleUrls: ['./capas-municipio-list.component.scss']
})
export class CapasMunicipioListComponent implements OnInit {
    @ViewChild('accionesTpl', {static: true}) accionesTpl: TemplateRef<any>;

    columns: MtxGridColumn[] = [];
    list = [];
    total = 0;
    isLoading = true;
    disabledCheck = false;
    page = 0;
    editId = 0;
    query = {
        order: 'desc',
        page: 0,
    };
    dialogRef;

    constructor(private _mapaService: MapaService,
                private _store: LocalStorageService,
    ) {
    }

    ngOnInit(): void {
        this.columns = [
            {
                header: 'Nombre de capa',
                field: 'label',
                description: 'Nombre de la capa'
            },
            {
                header: 'Tipo', field: 'type',
                description: 'Tipo de servicio de capa'
                //formatter: (data) => this.getType(data.type)
            },
            {
                header: 'Visible',
                field: 'visible',
                description: 'Indica si la capa es visible de forma predeterminada'
            },
            {
                header: 'Activa',
                field: 'active',
                description: 'Indica si la capa está activa para mostrar al público'
            },
            {
                header: 'Opacidad',
                field: 'opacity',
                description: 'Opacidad inicial de la capa en el mapa'
            },
            {
                header: 'Formato',
                field: 'format',
                description: 'Formato de imagen (solo aplica en WMS)'
            },
            {
                header: 'Orden',
                field: 'order',
            },
            {
                header: 'Acciones',
                field: 'id',
                type: 'button',
                cellTemplate: this.accionesTpl
                /*
                buttons: [
                    {
                        type: 'icon',
                        tooltip: 'Subir',
                        text: 'Subir',
                        icon: 'keyboard_arrow_up',
                        click: (data) => this.editCapa(data)
                    },
                    {
                        type: 'icon',
                        tooltip: 'Bajar',
                        text: 'Bajar',
                        icon: 'keyboard_arrow_down',
                        click: (data) => this.editCapa(data)
                    },
                    {
                        type: 'icon',
                        tooltip: 'Editar',
                        color: 'primary',
                        text: 'Editar',
                        icon: 'create',
                        click: (data) => this.editCapa(data)
                    },
                    {
                        type: 'icon',
                        tooltip: 'Eliminar',
                        color: 'warn',
                        text: 'Eliminar',
                        icon: 'delete',
                        click: (data) => this.editCapa(data)
                    },

                ],
                */
            }
        ];
        this.getData();
    }

    subirCapa(val) {
        console.log("subirCapa", val)
    }

    bajarCapa(val) {
        console.log("bajarCapa", val)
    }

    editarCapa(val) {
        console.log("editarCapa", val)
    }

    eliminarCapa(val) {
        console.log("eliminarCapa", val)
    }

    isUpDisabled(data): boolean {
        console.log("isUpDisabled", data)
        return (data.order <= 0 || data.order >= 1001)
    }

    getData() {
        let user = this._store.get('usr')
        console.log("get data")
        this._mapaService.getCapasMunicipio(user.id_municipio).subscribe(
            (capas: any) => {
                console.log("capas", capas)
                this.list = capas
                this.total = capas.length
                this.isLoading = false;
            },
            (error) => {
                this.isLoading = false;
                //  console.log(error);
            }
        )
    }

}

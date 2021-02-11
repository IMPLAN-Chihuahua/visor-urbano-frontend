import {Component, OnInit, TemplateRef, ViewChild} from '@angular/core';
import {MtxGridColumn} from "@ng-matero/extensions";
import {MapaService} from '../../../../services/mapa/mapa.service'

@Component({
    selector: 'app-capas-municipio-list',
    templateUrl: './capas-municipio-list.component.html',
    styleUrls: ['./capas-municipio-list.component.scss']
})
export class CapasMunicipioListComponent implements OnInit {
    @ViewChild('statusTpl', { static: true }) statusTpl: TemplateRef<any>;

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

    constructor(private _mapaService: MapaService) {
    }

    ngOnInit(): void {
        this.columns = [{
            header: 'Nombre de capa',
            field: 'label',
            description: 'Nombre de la capa'
        },
            ///{ header: 'Fundamento', field: 'fundamento', },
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
                field: 'acciones',
                type: 'button',
                buttons: [
                    {
                        type: 'icon',
                        tooltip: 'Editar',
                        color: 'primary',
                        text: 'Editar',
                        iif: (data) => data.id_municipio,
                        icon: 'create',
                        click: (data) => this.editRequisito(data)
                    },
                    //  { type: 'icon',tooltip:'Dar de baja', color: 'warn', text: 'Baja', icon: 'delete' }
                ],
            }
        ];
        this.getData();
    }

    editRequisito(data) {
        console.log("editRequisito", data)
    }

    getData() {
        console.log("get data")
        this._mapaService.getCapasMunicipio(1).subscribe(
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

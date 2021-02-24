import { Component, OnInit, TemplateRef, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { MtxGridColumn } from "@ng-matero/extensions";
import { RolesService } from "app/services/administrador/roles/roles.service";
import { PageEvent } from "@angular/material/paginator";
import { MisTramitesService } from "../mis-tramites.service";
import { TokenService } from '@core/authentication/token.service';
import { EmitirLicenciaComponent } from '../emitir-licencia/emitir-licencia.component';
import { environment } from '@env/environment';
import { OrdenPagoComponent } from '../orden-pago/orden-pago.component';
@Component({
    selector: "tramites-list",
    templateUrl: "./list.component.html",
    styleUrls: ["./list.component.scss"],
})
export class ListComponent implements OnInit {
    columns: MtxGridColumn[] = [];
    columnsRole: MtxGridColumn[] = [];

    @ViewChild("statusTpl", { static: true }) statusTpl: TemplateRef<any>;
    role;
    tabs=1;
    filtro = '';
    list = [];
    total = 0;
    isLoading = true;
    page = 0;
    editId = 0;
    query = {
        order: "desc",
        page: 0,
    };
    dialogRef;

    constructor(
        private _matDialog: MatDialog,
        private _listado: MisTramitesService,
        private _formBuilder: FormBuilder,
        private _token: TokenService,
    ) {
        this.role = this._token.get().role;
    }

    ngOnInit(): void {
       
        this.makeTable();
        
        this.getData();
    }
    btoaf(f) {
        return btoa(f);
    }

    onClick(tab){
        // console.log(tab)
        if(tab.index+1 == 2){
            this.getDataRev();
        }else{
            this.getData();
        }
        this.tabs=tab.index+1;
        
    }
    getNextPage(e: PageEvent) {
        this.page = e.pageIndex + 1;
        this.query.page = e.pageIndex;
        this.getData();
    }

    getStatus(item) {
        switch (item) {

            case 1:
                return '<li class="text-success">Aprobado</li>';
                break;
            case 2:
                return '<li class="text-danger">Desechado</li>';
                break;
            case 3:
                return '<li class="text-warning">Prevención</li>';
                break;
            case 4:
                return '<li class="text-warning">Aprobado por director</li>';
                break;
            default:
                return '<li class="text-default">Nuevo</li>';
                break;
        }
    }

    verLicencia(row) {
        window.open(`${environment.SERVER_ORIGIN}${row.pdf_licencia}`, '_blank')
    }
    verOrden(row) {
        window.open(`${environment.SERVER_ORIGIN}${row.orden_pago}`, '_blank')
    }

    emitirDialog(row) {
        this.dialogRef = this._matDialog.open(EmitirLicenciaComponent, {
            panelClass: 'emitir-form-dialog',
            data: {
                action: 'new',
                data: row
            }
        });
        this.dialogRef.afterClosed()
            .subscribe((response: FormGroup) => {
                this.getData();
            });
    }
    ordenDialog(row) {
        this.dialogRef = this._matDialog.open(OrdenPagoComponent, {
            panelClass: 'orden-form-dialog',
            data: {
                action: 'new',
                data: row
            }
        });
        this.dialogRef.afterClosed()
            .subscribe((response: FormGroup) => {
                this.getData();
            });
    }


    getData(event = '') {
        this.filtro = event;
        if (event == '' || event.length > 3) {
            this.isLoading = true;

            this._listado.getData(this.page, this.filtro).subscribe(
                (res: any) => {
                    console.log(res);
                    this.total = res.total;
                    this.list = res.data.data;
                    this.isLoading = false;
                },
                (error) => {
                    this.isLoading = false;
                    console.log(error);
                }
            );
        }
    }
    getDataRev(event = '') {
        this.filtro = event;
        if (event == '' || event.length > 3) {
            this.isLoading = true;

            this._listado.getData(this.page, this.filtro).subscribe(
                (res: any) => {
                    console.log(res);
                    this.total = res.total;
                    this.list = res.data.data;
                    this.isLoading = false;
                },
                (error) => {
                    this.isLoading = false;
                    console.log(error);
                }
            );
        }
    }

    makeTable(){
        const MESES = [
            "Enero",
            "Febrero",
            "Marzo",
            "Abril",
            "Mayo",
            "Junio",
            "Julio",
            "Agosto",
            "Septiembre",
            "Octubre",
            "Noviembre",
            "Diciembre",
        ];
        switch (this.role) {
            case 1:
                this.columns = [
                    {
                        header: "Folio",
                        field: "folio",
                        width: '100px'
                    },
                    {
                        header: "Direccion",
                        field: "calle",
                        formatter: (item) => {
                            return `${item.calle} col - ${item.colonia}`;
                        },
                    },
                    {
                        header: "Municipio",
                        field: "municipio",
                        // formatter: item => this.getStatus(item.status_actual)
                    },
                    {
                        header: "SCIAN",
                        field: "nombre_scian",
                    },
                    {
                        header: "Fecha de ingreso",
                        field: "fecha_inicio_tramite",
                        formatter: (item) => {
                            const f = new Date(this.role > 2 ? item.fecha_inicio_tramite : item.created_at);
                            return `${f.getDate()} de ${MESES[f.getMonth()]} de ${f.getFullYear()}`
                        }
                    },
                    
                    {
                        header: "Acciones",
                        pinned: "right",
                        field: "Acciones",
                        cellTemplate: this.statusTpl,
                    },
                ];
            
                break;
                case 2:
                case 3:
                    this.columns = [
                        {
                            header: "Folio",
                            field: "folio",
                            width: '100px'
                        },
                        {
                            header: "Direccion",
                            field: "calle",
                            formatter: (item) => {
                                return `${item.calle} col - ${item.colonia}`;
                            },
                        },
                        {
                            header: "SCIAN",
                            field: "nombre_scian",
                        },
                        {
                            header: "Fecha de ingreso",
                            field: "fecha_inicio_tramite",
                            formatter: (item) => {
                                const f = new Date(this.role > 2 ? item.fecha_inicio_tramite : item.created_at);
                                return `${f.getDate()} de ${MESES[f.getMonth()]} de ${f.getFullYear()}`
                            }
                        },
                        {
                            header: "Estatus",
                            field: "status",
                             formatter: item => this.getStatus(item.status_actual)
                        },
                        {
                            header: "Acciones",
                            pinned: "right",
                            field: "Acciones",
                            cellTemplate: this.statusTpl,
                        },
                    ];
                    break
                case 4:

                    this.columns = [
                        {
                            header: "Folio",
                            field: "folio",
                            width: '100px'
                        },
                        {
                            header: "Direccion",
                            field: "calle",
                            formatter: (item) => {
                                return `${item.calle} col - ${item.colonia}`;
                            },
                        },
                        {
                            header: "SCIAN",
                            field: "nombre_scian",
                        },
                        {
                            header: "Fecha de ingreso",
                            field: "fecha_inicio_tramite",
                            formatter: (item) => {
                                const f = new Date(this.role > 2 ? item.fecha_inicio_tramite : item.created_at);
                                return `${f.getDate()} de ${MESES[f.getMonth()]} de ${f.getFullYear()}`
                            }
                        },
                        {
                            header: "Estatus",
                            field: "status",
                             formatter: item => this.getStatus(item.status_actual)
                        },
                        {
                            header: "Acciones",
                            pinned: "right",
                            field: "Acciones",
                            cellTemplate: this.statusTpl,
                        },
                    ];
                
                break
            default:
                break;
        }
        
    }
}

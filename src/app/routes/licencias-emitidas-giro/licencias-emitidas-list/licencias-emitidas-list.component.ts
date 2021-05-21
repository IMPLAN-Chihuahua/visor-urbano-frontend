import { Component, OnInit, TemplateRef, ViewChild } from "@angular/core";
import { FormControl, FormGroup, FormBuilder } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { MtxGridColumn } from "@ng-matero/extensions";
import { RolesService } from "app/services/administrador/roles/roles.service";
import { UserroleService } from "app/services/administrador/usuarios/userrole.service";
import { HistoricoLicenciaService } from "app/services/historico/historico-licencia.service";
import { PageEvent } from "@angular/material/paginator";
import { environment } from "@env/environment";
import Swal from "sweetalert2";

@Component({
    templateUrl: "./licencias-emitidas-list.component.html",
    styleUrls: ["./licencias-emitidas-list.component.scss"],
})
export class LicenciasEmitidasListComponent implements OnInit {
    columns: MtxGridColumn[] = [];
    columnsRole: MtxGridColumn[] = [];
    filter = new FormControl("");
    @ViewChild("statusTpl", { static: true }) statusTpl: TemplateRef<any>;
    @ViewChild("statusTplPago", { static: true })
    statusTplPago: TemplateRef<any>;
    updateUser = false;
    list = [];
    total = 0;
    isLoading = true;
    page = 0;
    editId = 0;
    query = {
        order: "desc",
        page: 0,
    };
    server = environment.SERVER_ORIGIN;
    constructor(
        private _matDialog: MatDialog,
        private _historicoLicencia: HistoricoLicenciaService,
        private router: Router
    ) {}
    ngOnInit(): void {
        // ${environment.SERVER_ORIGIN}
        this.columns = [
            {
                header: "Folio Licencia",
                field: "folio",
            },
            { header: "Actividad comercial", field: "actividad_comercial" },
            { header: "Dirección", field: "calle" },
            { header: "Codigo Giro", field: "codigo_scian" },
            {
                header: "Fecha de emición",
                field: "fecha_emicion",
                formatter: (data) => {
                    let f = new Date(data.fecha_emicion);
                    return `${f.getDate()}/${f.getMonth()}/${f.getFullYear()}`;
                },
            },
            { header: "Año de la licencia", field: "anio_licencia" },
            {
                header: "Estatus pago",
                field: "status_pago",
                cellTemplate: this.statusTplPago,
            },
            {
                header: "Acciones",
                field: "municipio",
                cellTemplate: this.statusTpl,
            },
        ];
        this.getData();
    }
    async seguro($event, row) {
        if(row.status_pago==1) return;
        $event.returnValue = false;
        await Swal.fire({
            title: "Confirmar pago",
            text: 'Actualizar el estatus de la licencia a "Pagada"',
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Confirmar",
            cancelButtonText: "Cencelar",
        }).then((result) => {
            if (result.isConfirmed) {
                $event.returnValue = true;
                //row.status_pago=1;
                this.pagada(row);
                return true;
            } else {
                return false;
            }
        });
    }
    pagada(row) {
        this.isLoading = true;
        this._historicoLicencia.licenciaPagada(row.id, 1).subscribe(
            (r: any) => {
                row.status_pago = 1;
                this.isLoading = false;
            },
            (e) => {
                this.isLoading = false;
            }
        );
    }

    getData() {
        this.isLoading = true;
        this._historicoLicencia
            .getLicenciasEmitidas(this.page, this.filter.value)
            .subscribe(
                (res: any) => {
                    this.total = res.total;
                    this.list = res.data["data"];
                    //console.log(this.list);
                    this.isLoading = false;
                },
                (error) => {
                    this.isLoading = false;
                    //console.log(error);
                }
            );
    }
    getNextPage(e: PageEvent) {
        this.page = e.pageIndex + 1;
        this.query.page = e.pageIndex;
        this.getData();
    }
    btoaf(f) {
        return btoa(f);
    }
}

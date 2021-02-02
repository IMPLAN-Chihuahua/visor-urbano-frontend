import { Component, OnInit, TemplateRef, ViewChild } from "@angular/core";
import { FormBuilder } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { MtxGridColumn } from "@ng-matero/extensions";
import { RolesService } from "app/services/administrador/roles/roles.service";
import { PageEvent } from "@angular/material/paginator";
import { MisTramitesService } from "../mis-tramites.service";

@Component({
    selector: "tramites-list",
    templateUrl: "./list.component.html",
    styleUrls: ["./list.component.scss"],
})
export class ListComponent implements OnInit {
    columns: MtxGridColumn[] = [];
    columnsRole: MtxGridColumn[] = [];

    @ViewChild("statusTpl", { static: true }) statusTpl: TemplateRef<any>;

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
        private _formBuilder: FormBuilder
    ) {}

    ngOnInit(): void {
        this.columns = [
            {
                header: "Folio",
                field: "folio",
                width:'100px'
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
                header: "Acciones",
                pinned: "right",
                field: "Acciones",
                cellTemplate: this.statusTpl,
            },
        ];
        this.getData();
    }

    getNextPage(e: PageEvent) {
        this.page = e.pageIndex + 1;
        this.query.page = e.pageIndex;
        this.getData();
    }

    getData() {
        this.isLoading = true;
        this._listado.getData(this.page).subscribe(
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

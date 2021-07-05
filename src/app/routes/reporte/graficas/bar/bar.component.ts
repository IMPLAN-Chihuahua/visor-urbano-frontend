import { Component, OnInit, Input, SimpleChanges } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { BarService } from "./bar.service";
import { DetalleDialogComponent } from "../detalle-dialog/detalle-dialog.component";

@Component({
    selector: "grafica-bar",
    templateUrl: "./bar.component.html",
    styleUrls: ["./bar.component.scss"],
})
export class BarComponent implements OnInit {
    loading: boolean = true;
    data = [];
    @Input() extra = null;
    @Input() muni = null;
    @Input() fil = null;
    result;
    view: any[] = [1000, 400];

    // options
    showXAxis = true;
    showYAxis = true;
    gradient = false;
    showLegend = true;

    showXAxisLabel = true;
    xAxisLabel = "Mes";
    showYAxisLabel = true;
    yAxisLabel = "Licencias emitidas";
    dialogRef;

    colorScheme = {
        domain: ["#70CE68", "#ABE2F5", "#A0D89B"],
    };
    constructor(public _bar: BarService, private _matDialog: MatDialog) {}

    ngOnInit(): void {
        if (this.extra == null) {
            this._bar.getData().subscribe(
                (r: any) => {
                    if (r.data) {
                        this.data = r.data;
                        this.loading = false;
                    }
                },
                (e) => console.log(e)
            );
        } else {
            this.data = this.extra;
            this.loading = false;
        }
    }

    onSelect(data) {
        if (!data.extra) {
            data = this.data.find((obj) => obj.name == data);
            if (!data) return;
        }
        // console.log(data);
        let d = {
            fecha_inicio: this.fil.f_inicio ?? 0,
            fecha_fin: this.fil.f_fin ?? 0,
            municipio: this.muni.extra ?? 0,
            mes: data.extra,
        };
        this._bar
            .getListado(d)
            .toPromise()
            .then((res: any) => {
                this.dialogRef = this._matDialog.open(DetalleDialogComponent, {
                    panelClass: "detalle-form-dialog",
                    data: {
                        data: res,
                        action: "list",
                    },
                    width: "70%",
                });
                this.dialogRef.afterClosed().subscribe((response: any) => {});
            })
            .catch((e) => console.error(e));
        // console.log(d);
    }
}

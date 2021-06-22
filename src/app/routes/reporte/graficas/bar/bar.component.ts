import { Component, OnInit, Input, SimpleChanges } from "@angular/core";
import { BarService } from "./bar.service";

@Component({
    selector: "grafica-bar",
    templateUrl: "./bar.component.html",
    styleUrls: ["./bar.component.scss"],
})
export class BarComponent implements OnInit {
    loading: boolean = true;
    data = [];
    @Input() extra = null;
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

    colorScheme = {
        domain: ["#70CE68", "#ABE2F5", "#A0D89B"],
    };
    constructor(public _bar: BarService) {}

    ngOnInit(): void {
        console.log(this.extra);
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

    onSelect(event) {
        // console.log(event);
    }
}

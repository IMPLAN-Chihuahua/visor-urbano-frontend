import { Component, OnInit, Input } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { fuseAnimations } from "@fuse/animations";
import { DialogAvisosPrivacidadComponent } from "app/pages/dialogs/dialog-avisos-privacidad/dialog-avisos-privacidad.component";
import { DialogScianComponent } from "app/pages/dialogs/dialog-scian/dialog-scian.component";
import { ContentService } from "./content.service";

@Component({
    selector: "app-content",
    templateUrl: "./content.component.html",
    styleUrls: ["./content.component.scss"],
    animations: fuseAnimations,
})
export class ContentComponent {
    constructor(public dialog: MatDialog, public _content: ContentService) {}
    noti: { data };
    isLoading = true;
    ngOnInit(): void {
        this._content.get().subscribe(
            (r: any) => {
                this.isLoading = false;
                this.noti = r.data;
            },
            (err) => {
                this.isLoading = false;
            }
        );
    }

    @Input() deviceXs: boolean;
    topVal = 0;
    dataModel: any;
    onScroll(e) {
        let scrollXs = this.deviceXs ? 55 : 73;
        if (e.srcElement.scrollTop < scrollXs) {
            this.topVal = e.srcElement.scrollTop;
        } else {
            this.topVal = scrollXs;
        }
    }
    sideBarScroll() {
        let e = this.deviceXs ? 160 : 130;
        return e - this.topVal;
    }
    openDialogAvisos() {
        this.dialog.open(DialogAvisosPrivacidadComponent);
    }
    openDialogScian() {
        this.dialog.open(DialogScianComponent);
    }
    prueba() {
        console.log(this.dataModel);
    }
}

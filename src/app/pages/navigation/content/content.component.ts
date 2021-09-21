import { Component, OnInit, Input } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { fuseAnimations } from "@fuse/animations";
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

    prueba() {
        console.log(this.dataModel);
    }
}

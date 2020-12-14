import { Component, OnInit,ViewEncapsulation,Input, ViewChild } from '@angular/core';
import { FuseConfigService } from '@fuse/services/config.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogContactosComponent } from '../../dialogs/dialog-contactos/dialog-contactos.component';
import { DialogVUComponent } from 'app/pages/dialogs/dialog-vu/dialog-vu.component';
import { animation } from '@angular/animations';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  encapsulation: ViewEncapsulation.None,

})
export class HeaderComponent implements OnInit {
  @Input() deviceXs: boolean;
  private section: string;
  constructor(
    private _fuseConfigService: FuseConfigService ,
    public dialog: MatDialog,

    
) {
    // Configure the layout
    this._fuseConfigService.config = {
        layout: {
            navbar: {
                hidden: true
            },
            toolbar: {
                hidden: true
            },
            footer: {
                hidden: true
            },
            sidepanel: {
                hidden: true
            }
        }
    };
}

openDialog(){
    this.dialog.open(DialogContactosComponent);
}

openDialogVU(){
    this.dialog.open(DialogVUComponent,{
 
    });
}
  ngOnInit(): void {
  }

  sectionView(section){
    try {
        
        document.querySelector(`#${section}`).scrollIntoView();
      } catch (e) {
       // console.log(e);
      }
  }

}

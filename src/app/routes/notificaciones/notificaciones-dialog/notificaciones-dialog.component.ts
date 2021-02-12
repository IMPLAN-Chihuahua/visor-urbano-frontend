import { Component, OnInit,Inject} from '@angular/core';
import { MatDialog,MatDialogRef,MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ListComponent } from '../list/list.component';



@Component({
  selector: 'app-notificaciones-dialog',
  templateUrl: './notificaciones-dialog.component.html',
  styleUrls: ['./notificaciones-dialog.component.scss']
})
export class NotificacionesDialogComponent implements OnInit {
  btnCss1 = {
    'background-color': '#70CE68',
     'color': 'white' 
  };
  btnCss2 = {
    'background-color': '#D5D5D5',
     'color': '#878E90' 
  };
  action:string;
  local_data:any;
  public folio: string;
  public municipio: string;

 

  constructor(public dialogRef: MatDialogRef<any>,
    public matDialogRef: MatDialogRef<NotificacionesDialogComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: any) {
     
   }

  ngOnInit(): void {
    this.dialogRef.updateSize('35%', '75%');

  }
  

  

}

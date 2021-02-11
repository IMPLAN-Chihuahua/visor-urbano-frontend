import { Component, OnInit } from '@angular/core';
import { MatDialog,MatDialogRef,MAT_DIALOG_DATA } from '@angular/material/dialog';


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

  folio = '83-1/2021';
  municipio ='Chapala';

  constructor(public dialogRef: MatDialogRef<any>,) {

   }

  ngOnInit(): void {
    this.dialogRef.updateSize('35%', '75%');

  }
  

  

}

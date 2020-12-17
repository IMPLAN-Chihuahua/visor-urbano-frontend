import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DialogAvisosPrivacidadComponent } from 'app/pages/dialogs/dialog-avisos-privacidad/dialog-avisos-privacidad.component';


@Component({
  selector: 'app-iniciar-tramite',
  templateUrl: './iniciar-tramite.component.html',
  styleUrls: ['./iniciar-tramite.component.scss']
})
export class IniciarTramiteComponent implements OnInit {

  constructor( public dialog: MatDialog) { }

  ngOnInit(): void {
  }


  openDialogAvisos(){
    this.dialog.open(DialogAvisosPrivacidadComponent);
  }

}

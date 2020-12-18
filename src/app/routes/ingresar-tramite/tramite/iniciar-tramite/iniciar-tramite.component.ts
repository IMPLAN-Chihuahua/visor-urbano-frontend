import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DialogAvisosPrivacidadComponent } from 'app/pages/dialogs/dialog-avisos-privacidad/dialog-avisos-privacidad.component';
import { IniciarTramiteService } from '../../../../services/tramite/iniciar-tramite/iniciar-tramite.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-iniciar-tramite',
  templateUrl: './iniciar-tramite.component.html',
  styleUrls: ['./iniciar-tramite.component.scss']
})
export class IniciarTramiteComponent implements OnInit {

  constructor( public dialog: MatDialog,private tramiteService: IniciarTramiteService) { }

  folio = "30-12020";
  id = null;
  existeFolio = false;
  disabled = false;
  ngOnInit(): void {
   // this.validarFolio(); 
  }

  openDialogAvisos(){
    this.dialog.open(DialogAvisosPrivacidadComponent);
  }
  

  folioValidado(id){
    this.tramiteService.actualizarUsuario(id)
    .subscribe(resp=>{   
   
    })
  }
  validarFolio(){

    console.log(this.folio);
    let request = this.tramiteService.existeFolio(this.folio);
    request.subscribe((res: any) => {

        if (res.data.length>0) {
          Swal.fire({
            title: 'Exito!',
            text: 'Folio Validado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
        this.id = res.data[0].id;
        this.folioValidado(this.id);
        console.log(res.data[0].id);
        }else{
         
          Swal.fire({
            title: 'No Existe!',
            text: 'No Existe el Folio',
            icon: 'error',
            confirmButtonText: 'Ok'
        });
        }
    },
    error => {
     
  });
  }
}

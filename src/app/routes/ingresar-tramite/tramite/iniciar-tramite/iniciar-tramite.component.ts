import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DialogAvisosPrivacidadComponent } from 'app/pages/dialogs/dialog-avisos-privacidad/dialog-avisos-privacidad.component';
import { IniciarTramiteService } from '../../../../services/tramite/iniciar-tramite/iniciar-tramite.service';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { FuseSplashScreenService } from '@fuse/services/splash-screen.service';
@Component({
  selector: 'app-iniciar-tramite',
  templateUrl: './iniciar-tramite.component.html',
  styleUrls: ['./iniciar-tramite.component.scss']
})
export class IniciarTramiteComponent implements OnInit {

  constructor( public dialog: MatDialog,private tramiteService: IniciarTramiteService,
     private route2: Router, private route:ActivatedRoute,private splash: FuseSplashScreenService) {
       console.log(route);
      let folio2 = this.route.snapshot.params.folio;
      console.log(folio2);
      if(folio2){
       this.folio = atob(folio2);
      }else{
        this.folio='';
      }
      }

  folio:string='';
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
   
      console.log(resp);
    })
  }
  validarFolio(){

    console.log(this.folio);
    let request = this.tramiteService.existeFolio(this.folio);
    this.splash.show();
    request.subscribe((res: any) => {

      console.log(res);
      this.splash.hide();
      if (res.data.length>0) {
          // Swal.fire({
          //     title: 'Exito!',
          //     text: 'Continuar con el tramite!',
          //     icon: 'success',
          //     confirmButtonText: 'Ok'
          //   }).then(e=>{
          //     console.log(this.folio);
          //     console.log(btoa(this.folio));
          //   });
          this.id = res.data[0].id;
          this.folioValidado(this.id);
          this.route2.navigate([`tramite/nuevo-tramite/${btoa(this.folio)}`])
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
      this.splash.hide();
  });
  }
}

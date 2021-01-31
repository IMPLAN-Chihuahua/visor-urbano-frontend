import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { ResumenService } from '../../../../services/tramite/resumen.service';
import { fuseAnimations } from '@fuse/animations/index';
import { MatDialog } from '@angular/material/dialog';
import { FirmarComponent } from '../shared/firmar/firmar.component';
import { TokenService } from '@core/authentication/token.service';



@Component({
  selector: 'app-resumen',
  templateUrl: './resumen.component.html',
  styleUrls: ['./resumen.component.scss', '../../formulario-vu.scss'],
  animations:fuseAnimations
})
export class ResumenComponent implements OnInit {
  questions2: [];
  folio ='' ;
  id_tramite  ;
  curp  ;
  loading=true;
  loadingCampos=true;
  consultaPDF = '';
  cadena='';
  cadena_firmada='';
  dialogRef;
  role;

  constructor(
    private _campoDinamico: CamposTramiteServiceService,
    private _resumenService: ResumenService,
    private route:ActivatedRoute,
    private _matDialog: MatDialog,
    private _token: TokenService
  ) {
    this.folio = atob(this.route.snapshot.params.folio);
    this.role = this._token.get().role;
    
    }

  ngOnInit(): void {
  // this.generateCadena();
  }


  openFirma(){
    this.dialogRef = this._matDialog.open(FirmarComponent, {
       width:'350px',
         panelClass: 'firmar-form-dialog',
         data      : {
           action: 'firmar',
           cadena: this.cadena,
           curp: this.curp,
           id_tramite: this.id_tramite,
           parte_tramite: 'firmar_licencia_tramite',
         },
     });
     this.dialogRef.afterClosed()
         .subscribe((response:any) => {
           if(response.status){
             this.cadena_firmada = response.cadena;
           }
         });
  }

  cadenaAfirmar(event){
    this.curp = event.curp;
    this.cadena = event.cadena;
  }
  loadingOff(event){
    this.id_tramite = event.id_tramite;
    this.loading = event.loading;
    if(event.cadenaFirmada!=0){
      this.cadena_firmada = event.cadenaFirmada;
    }
  }

}

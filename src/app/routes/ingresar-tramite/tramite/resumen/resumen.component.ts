import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { ResumenService } from '../../../../services/tramite/resumen.service';
import { fuseAnimations } from '@fuse/animations/index';
import { MatDialog } from '@angular/material/dialog';
import { FirmarComponent } from '../shared/firmar/firmar.component';
import { TokenService } from '@core/authentication/token.service';
import { environment } from '@env/environment';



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
  folio64;
  cartaResponsiva;
  constructor(
    private _campoDinamico: CamposTramiteServiceService,
    private _resumenService: ResumenService,
    private route:ActivatedRoute,
    private _matDialog: MatDialog,
    private _token: TokenService
  ) {
    this.folio64 = this.route.snapshot.params.folio;
    this.folio = atob(this.route.snapshot.params.folio);
    this.role = this._token.get().role;
    
    }

  ngOnInit(): void {
  // this.generateCadena();
  }

  carta(){
    window.open(`${environment.SERVER_ORIGIN}cartaResponsiva/${btoa(this.folio)}`,'_blank');
  }

  subirCarta(event){
    const formData = new FormData();
    formData.append("file", event.target.files[0]);
    formData.append("carta", "true");
    this._resumenService.uploadCarta(formData,this.folio).subscribe((r:any)=>{
   //   console.log(r);
      this.cartaResponsiva = r.data;
    },e=>{
      console.error(e);
    });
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

  continuar(){
    this._resumenService.tramiteContinuar(this.folio).subscribe(e=>{
      console.log(e);
    },e=>{console.error(e);})
  }

  loadingOff(event){
    this.id_tramite = event.id_tramite;
    this.loading = event.loading;
    if(event.cadenaFirmada!=0){
      this.cadena_firmada = event.cadenaFirmada;
    }
    if(event.carta_responsiva!=0){
      this.cartaResponsiva = event.carta_responsiva;
    }
  }

}

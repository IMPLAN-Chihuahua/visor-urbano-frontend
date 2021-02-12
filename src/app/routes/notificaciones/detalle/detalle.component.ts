import { Component, Input, OnInit, Output } from '@angular/core';
import { environment } from '@env/environment';
import { EventEmitter } from 'events';
import { ConsultaRequisitos } from 'app/models/administrador/consulta_requisito.models';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { ResumenService } from 'app/services/tramite/resumen.service';
import { ActivatedRoute, Router } from '@angular/router';
import { TokenService } from '@core/authentication/token.service';
import { MatDialog } from '@angular/material/dialog';
import { NotificacionesService } from '../../../services/notificaciones/notificaciones.service';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.component.html',
  styleUrls: ['./detalle.component.scss']
})
export class DetalleComponent implements OnInit {
  questions2: [];
  folio = null ;
  id_tramite  ;
  curp  ;
  loading=true;
  loadingCampos=true;
  campos_dinamicos: [];
  consultaPDF = '';
  cadena='';
  cadena_firmada='';
  infoTramite:ConsultaRequisitos;
  dialogRef;
  role;
  folio64;
  cartaResponsiva='';
  cartaResponsivaUp='';
  constructor(   private _campoDinamico: CamposTramiteServiceService,
    private _resumenService: ResumenService,
    private route:ActivatedRoute,
    private _matDialog: MatDialog,
    private _token: TokenService,
    private uploadFileService: NotificacionesService,
    private _route:Router) { 
    this.folio64 = this.route.snapshot.params.folio;
    this.folio = atob(this.route.snapshot.params.folio);
    this.role = this._token.get().role;
    }


    ngOnInit(): void {
       this.getData();
      }
    
      subirFiles(file){
        console.log(file);
        this.folio = 0;
        this.uploadFileService.actualizarImagen(file, this.folio)
        .then();
      }


      
      getData(){
          
        this._resumenService.getInfoTramite(this.folio).subscribe(
          (r:any)=>{
            ////console.log(this.folio);
            //console.log(r);
            this.infoTramite = r.data.info;
            this.id_tramite = r.data.info.id;
            ////console.log(this.infoTramite)
            this.consultaPDF = `${environment.SERVER_ORIGIN}consulta_requisitos/requisitos/${btoa(this.folio)}/${btoa(r.data.info.id.toString())}`;
            this.loading = false;
          //  this.loadingOff.emit({loading:false,id_tramite:this.id_tramite,cadenaFirmada:r.data.firma,cartaResponsiva:r.data.carta_responsiva || 0});
        //    this.generateCadena();
          },e=>{
            console.error(e);
          }
        );
        this._campoDinamico.getCamposDinamicos().subscribe(
          (res: any) => {
            //////console.log(res);
            this.campos_dinamicos = JSON.parse(JSON.stringify(res.data));
            ////console.log(this.campos_dinamicos)
            this.loadingCampos=false;
          },
          error => {
            this.loadingCampos=false;
          }
        );
       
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
        this.cartaResponsivaUp = r.data;
      },e=>{
        console.error(e);
      });
    }
  
    openFirma(){
      this.dialogRef = this._matDialog.open(DetalleComponent, {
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
 
}

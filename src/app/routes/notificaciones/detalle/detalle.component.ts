import { Component, ElementRef, Input, OnInit, Output, ViewChild } from '@angular/core';
import { environment } from '@env/environment';
import { EventEmitter } from 'events';
import { ConsultaRequisitos } from 'app/models/administrador/consulta_requisito.models';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { ResumenService } from 'app/services/tramite/resumen.service';
import { ActivatedRoute, Router } from '@angular/router';
import { TokenService } from '@core/authentication/token.service';
import { MatDialog } from '@angular/material/dialog';
import { NotificacionesService } from '../../../services/notificaciones/notificaciones.service';
import { FormBuilder } from '@angular/forms';
import Swal from 'sweetalert2';
import { DomSanitizer } from '@angular/platform-browser'; 
import { ListComponent } from '.././list/list.component';
 

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.component.html',
  styleUrls: ['./detalle.component.scss']
})
export class DetalleComponent implements OnInit {
  questions2: [];
  safeUrl: any;
  folio = null ;
  id_tramite  ;
  comentarios: string;
  curp  ;
  loading=true;
  loader_pdf=true;
  loadingCampos=true;
  campos_dinamicos: [];
  campos_notificacione: [];
  consultaPDF = '';
  consultaPDFs = '';
  cadena='';
  cadena_firmada='';
  infoTramite:ConsultaRequisitos;
  dialogRef;
  role;
  folio64;
  cartaResponsiva='';
  cartaResponsivaUp='';
  form;
  id_notificacion;
  url;
  tipo;
  id ;



  @ViewChild('fondovalor') fondovalor :ElementRef;
  constructor(   private _campoDinamico: CamposTramiteServiceService,
    private _resumenService: ResumenService,
    private route:ActivatedRoute,
    private _matDialog: MatDialog,
    private _token: TokenService,
    private uploadFileService: NotificacionesService,
    private _route:Router,
    private formBuilder: FormBuilder,
    private sanitizer: DomSanitizer) { 
 
    this.folio64 = this.route.snapshot.params.folio;
    //this.id = this.list.id;
    this.folio = atob(this.route.snapshot.params.folio);
    
    this.role = this._token.get().role;
    this.form = formBuilder.group({
      comentarios: ['']
    });
    this.id_notificacion = atob(this.route.url['_value'][3].path);
    console.log( this.id_notificacion);
    }
    guardaComentarios(){
      console.log(this.infoTramite.id);
      const valueInput = this.fondovalor.nativeElement.value
      console.log(valueInput);
      this.uploadFileService.actualizarSolventacion(valueInput,this.infoTramite.id)
      .subscribe(resp=>{   
        Swal.fire({
          title: '¡Éxito!',
          text: '¡Actualizado correctamente!',
          icon: 'success',
          confirmButtonText: 'Ok'
      });
        this._route.navigate(['/tramites']);
      })


     
    }

    ngOnInit(): void {
     
       this.getData();
 
      }
    
      subirFiles(file){
        console.log(file);

        this.uploadFileService.actualizarImagen(file,this.infoTramite.id)
        .then();
      }


      pageRendered(e: CustomEvent) {
        this.loader_pdf = false;
        console.log('(page-rendered)', e);
      }
      submit() {
        if (this.form.valid) {
          console.log(this.form.value)
        }
        else{
          alert("FILL ALL FIELDS")
        }
      }
      
      getData(){
          
        this._resumenService.getInfoTramite(this.folio).subscribe(
          (r:any)=>{
            ////console.log(this.folio);
            //console.log(r);
            this.infoTramite = r.data.info;
            this.id_tramite = r.data.info.id;

            ////console.log(this.infoTramite)
          
         //   this.consultaPDF = `${environment.SERVER_ORIGIN}consulta_requisitos/requisitos/${btoa(this.folio)}/${btoa(r.data.info.id.toString())}`;
          //  this.consultaPDFs = `${environment.SERVER_ORIGIN}consulta_requisitos/requisitos/${btoa(this.folio)}/${btoa(r.data.info.id.toString())}`;
           // this.consultaPDF ='http://localhost/sistema-de-roles-/public/licencias_giro_file/1/Useful-Debate- Vocabulary_visor2021-02-22-18-04-14.PDF';
            this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.consultaPDFs); 
            this.loading = false;
            console.log(this.consultaPDF);
          //  this.loadingOff.emit({loading:false,id_tramite:this.id_tramite,cadenaFirmada:r.data.firma,cartaResponsiva:r.data.carta_responsiva || 0});
        //    this.generateCadena();
          },e=>{
            console.error(e);
          }
        );
        this._campoDinamico.getCamposDinamicos().subscribe(
          (res: any) => {
            console.log(res.data);
            this.campos_dinamicos = JSON.parse(JSON.stringify(res.data));
            ////console.log(this.campos_dinamicos)
            this.loadingCampos=false;
          },
          error => {
            this.loadingCampos=false;
          }
        );


        console.log(this.id_notificacion);
        this.uploadFileService.getNotificaciones(this.id_notificacion).subscribe(
          (res: any) => {
            
            var datos = res.data.data;
            datos[0]["type"] = "input";
            console.log(datos);
            this.campos_notificacione = JSON.parse(JSON.stringify(datos));
            console.log(this.campos_notificacione)
            this.tipo = datos[0].tipo;
            this.consultaPDF = res.data.data[0].pdf;
            this.loader_pdf = false;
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

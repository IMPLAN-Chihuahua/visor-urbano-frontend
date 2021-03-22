import { Component, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TokenService } from '@core/authentication/token.service';
import { environment } from '@env/environment';
import { fuseAnimations } from '@fuse/animations';
import { ConsultaRequisitos } from 'app/models/administrador/consulta_requisito.models';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { ResumenService } from 'app/services/tramite/resumen.service';
import { EventEmitter } from 'events';

@Component({
  selector: 'app-status-licencia-detalle',
  templateUrl: './status-licencia-detalle.component.html',
  styleUrls: ['./status-licencia-detalle.component.scss'],
  animations: fuseAnimations
})
export class StatusLicenciaDetalleComponent implements OnInit {
  folio = '';
  info;

 
  campos_dinamicos: [];
  @Input() folios :string ;
  @Input() necesitaCadena :boolean =false ;
  @Output() cadenaAfirmar = new EventEmitter(); 
  @Output() loadingOff = new EventEmitter(); 
  id_tramite  ;
  cadena=''  ;
  curp  ;
  infoTramite:ConsultaRequisitos;
  loading=true;
  comentarios;
  loadingCampos=true;
  consultaPDF = '';
  env=environment.SERVER_ORIGIN;
  
  constructor(private route: ActivatedRoute,
    private _resumenService: ResumenService) {
      this.folio = atob(this.route.snapshot.params.folio); 
   }
  ngOnInit(): void {
    this.getData();
  }
  getData(){
          
    this._resumenService.getInfoTramiteResumen(this.folio).subscribe(
      (r:any)=>{
        this.infoTramite = r.data.info[0];
        this.info = r.data.data[0];
        console.log(this.infoTramite);
        this.comentarios = r.data.comentarios;
        this.id_tramite = r.data.info[0].id;
        
        this.loading = false;
      },e=>{
        console.error(e);
      }
    );
   
   
  }

}

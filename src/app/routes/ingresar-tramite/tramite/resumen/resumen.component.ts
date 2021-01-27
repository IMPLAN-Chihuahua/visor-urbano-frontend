import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { ResumenService } from '../../../../services/tramite/resumen.service';
import { ConsultaRequisitos } from '../../../../models/administrador/consulta_requisito.models';
import { fuseAnimations } from '@fuse/animations/index';
import { environment } from '@env/environment';
import { MatDialog } from '@angular/material/dialog';
import { FirmarComponent } from '../shared/firmar/firmar.component';


@Component({
  selector: 'app-resumen',
  templateUrl: './resumen.component.html',
  styleUrls: ['./resumen.component.scss', '../../formulario-vu.scss'],
  animations:fuseAnimations
})
export class ResumenComponent implements OnInit {
  questions2: [];
  folio  ;
  infoTramite:ConsultaRequisitos;
  loading=true;
  loadingCampos=true;
  consultaPDF = '';
  env=environment.SERVER_ORIGIN;
  cadena='';
  dialogRef;

  constructor(
    private _campoDinamico: CamposTramiteServiceService,
    private _resumenService: ResumenService,
    private route:ActivatedRoute,
    private _matDialog: MatDialog,
  ) {
    this.folio = atob(this.route.snapshot.params.folio);
    this._resumenService.getInfoTramite(this.folio).subscribe(
      (r:any)=>{
        console.log(this.folio);
        console.log(r)
        this.infoTramite = r.data[0];
        this.consultaPDF = `${environment.SERVER_ORIGIN}consulta_requisitos/requisitos/${btoa(this.folio)}/${btoa(r.data[0].id.toString())}`;
        this.loading = false;
    //    this.generateCadena();
      },e=>{
        console.error(e);
      }
    );
    this._campoDinamico.getCamposDinamicos().subscribe(
      (res: any) => {
        console.log(res);
        this.questions2 = JSON.parse(JSON.stringify(res.data));
        this.loadingCampos=false;
      },
      error => {
        this.loadingCampos=false;
      }
    );
    
    //'Nombre|=|Sergio Alejandro Villafan Anguiano |+|Tramite|=|1231|+|Actividad|=|12311|+|RFC|=|SDASDADSA|+|CURP|=|ASDASDASD';
  }
  generateCadena(){
    const inter =setInterval(()=>{
      console.log('Prueba');
      if(this.loading == false && this.loadingCampos==false){
        this.cadena=`Nombre|=|Sergio Alejandro Villafan Anguiano |+|Tramite|=|${this.folio}|+|Actividad|=|${this.infoTramite.codigo_scian}|+|RFC|=|SDASDADSA|+|CURP|=|ASDASDASD` ;
        clearInterval(inter);
      }
    },500)
}
  ngOnInit(): void {
   this.generateCadena();
  }

  openFirma(){
    this.dialogRef = this._matDialog.open(FirmarComponent, {
       width:'350px',
         panelClass: 'firmar-form-dialog',
         data      : {
           action: 'firmar',
           cadena: this.cadena,
         },
     });
     this.dialogRef.afterClosed()
         .subscribe((response:any) => {
          // this.list.getData();
         });
  }

}

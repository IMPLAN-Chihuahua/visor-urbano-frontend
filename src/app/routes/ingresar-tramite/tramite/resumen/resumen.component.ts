import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { ResumenService } from '../../../../services/tramite/resumen.service';
import { ConsultaRequisitos } from '../../../../models/administrador/consulta_requisito.models';
import { fuseAnimations } from '@fuse/animations/index';
import { environment } from '@env/environment';
import { MatDialog } from '@angular/material/dialog';
import { FirmarComponent } from '../shared/firmar/firmar.component';
import { FuseUtils } from '../../../../../@fuse/utils/index';



@Component({
  selector: 'app-resumen',
  templateUrl: './resumen.component.html',
  styleUrls: ['./resumen.component.scss', '../../formulario-vu.scss'],
  animations:fuseAnimations
})
export class ResumenComponent implements OnInit {
  questions2: [];
  folio  ;
  id_tramite  ;
  curp  ;
  infoTramite:ConsultaRequisitos;
  loading=true;
  loadingCampos=true;
  consultaPDF = '';
  env=environment.SERVER_ORIGIN;
  cadena='';
  cadena_firmada='';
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
        this.infoTramite = r.data[0];
        this.id_tramite = r.data[0].id;
        console.log(this.infoTramite)
        this.consultaPDF = `${environment.SERVER_ORIGIN}consulta_requisitos/requisitos/${btoa(this.folio)}/${btoa(r.data[0].id.toString())}`;
        this.loading = false;
    //    this.generateCadena();
      },e=>{
        console.error(e);
      }
    );
    this._campoDinamico.getCamposDinamicos().subscribe(
      (res: any) => {
        //console.log(res);
        this.questions2 = JSON.parse(JSON.stringify(res.data));
        console.log(this.questions2)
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
    //  console.log('Prueba');
      if(this.loading == false && this.loadingCampos==false){
        let nombre_persona,
            curp_persona;
        this.infoTramite.tipo_persona;
        this.infoTramite.caracter_solicitante;
        switch (this.infoTramite.caracter_solicitante) {
          case 'Carta poder':
              nombre_persona = this.findName('nombre_apoderado').value+' '
                    +this.findName('apellido_1_apoderado').value+' '
                    +this.findName('apellido_2_apoderado').value;
              curp_persona = this.findName('curp_apoderado').value;
            break;
          case 'Propietario':
              nombre_persona = this.findName(this.infoTramite.tipo_persona=='Moral' ? 'nombre_apoderado_moral' :'nombre_propietario').value+' '
                  +this.findName(this.infoTramite.tipo_persona=='Moral' ? 'apellido_1_apoderado_moral' :'apellido_1_propietario').value+' '
                  +this.findName(this.infoTramite.tipo_persona=='Moral' ? 'apellido_2_apoderado_moral' :'apellido_2_propietario').value;
              curp_persona = this.findName(this.infoTramite.tipo_persona=='Moral' ? 'curp_apoderado_moral' :'curp_propietario').value;
            
            break;
          case 'Arrendatario':
              nombre_persona = this.findName(this.infoTramite.tipo_persona=='Moral' ? 'nombre_apoderado_moral' :'nombre_arrendatario').value+' '
                  +this.findName(this.infoTramite.tipo_persona=='Moral' ? 'apellido_1_apoderado_moral' :'apellido_1_arrendatario').value+' '
                  +this.findName(this.infoTramite.tipo_persona=='Moral' ? 'apellido_2_apoderado_moral' :'apellido_2_arrendatario').value;
              curp_persona = this.findName(this.infoTramite.tipo_persona=='Moral' ? 'curp_apoderado_moral' :'curp_arrendatario').value;
            break;
        
        }
        this.curp = curp_persona.toUpperCase();
        this.cadena=`Nombre|=|${nombre_persona.toUpperCase()} |+|Tramite|=|${this.folio}|+|Actividad|=|${this.infoTramite.codigo_scian}|+|RFC|=|SDASDADSA|+|CURP|=|${curp_persona.toUpperCase()}` ;
        clearInterval(inter);
      }
    },500)
}
  ngOnInit(): void {
   this.generateCadena();
  }

  findName(val): any{
    const res = this.questions2.find((campo:any) => campo.name ==val)
    console.log(res);
    return res;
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

}

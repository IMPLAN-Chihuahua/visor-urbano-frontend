import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { ResumenService } from '../../../../services/tramite/resumen.service';
import { ConsultaRequisitos } from '../../../../models/administrador/consulta_requisito.models';
import { fuseAnimations } from '@fuse/animations/index';
import { environment } from '@env/environment';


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
  consultaPDF = '';
  constructor(
    private _campoDinamico: CamposTramiteServiceService,
    private _resumenService: ResumenService,
    private route:ActivatedRoute,
  ) {
    this.folio = atob(this.route.snapshot.params.folio);
    this._resumenService.getInfoTramite(this.folio).subscribe(
      (r:any)=>{
        console.log(r)
        this.infoTramite = r.data[0];
        this.consultaPDF = `${environment.SERVER_ORIGIN}consulta_requisitos/requisitos/${btoa(this.infoTramite.folio)}/${btoa(this.infoTramite.id.toString())}`;
        this.loading = false;
      },e=>{
        console.error(e);
      }
    );
    this._campoDinamico.getCamposDinamicos().subscribe(
      (res: any) => {
        console.log(res);
        this.questions2 = JSON.parse(JSON.stringify(res.data));

      },
      error => {
      }
    );
  }

  ngOnInit(): void {

  }

}

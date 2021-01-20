import { Component, OnInit } from '@angular/core';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';


@Component({
  selector: 'app-resumen',
  templateUrl: './resumen.component.html',
  styleUrls: ['./resumen.component.scss','../../formulario-vu.scss']
})
export class ResumenComponent implements OnInit {
  questions2       :              [];

  constructor(  private _campoDinamico : CamposTramiteServiceService,
    ) {
      this._campoDinamico.getCamposDinamicos().subscribe(
        (res: any) => {
          console.log(res);
            this.questions2       = JSON.parse(JSON.stringify(res.data));
          
        },
        error => {
        }
      );              
     }

  ngOnInit(): void {
    
  }

}

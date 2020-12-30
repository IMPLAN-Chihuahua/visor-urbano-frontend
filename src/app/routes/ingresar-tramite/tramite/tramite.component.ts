import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import {FormBuilder,Validator,FormGroup, FormArray, FormControl} from '@angular/forms';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { group } from 'console';

@Component({
  selector: 'app-tramite',
  templateUrl: './tramite.component.html',
  styleUrls: ['./tramite.component.scss']
})
export class TramiteComponent implements OnInit {
  dynamicFormArray : any;
  public roleForm   :FormGroup;
  questions: any[];
  questions2: any[];
  questions3:any[];
  contador:number = 0;

  constructor(private HttpClient     :HttpClient, 
             private fb              : FormBuilder,
             private _campoDinamico   : CamposTramiteServiceService) {

              this.getCamposDinamicos();
           
              
      }



  
      saveRequisito(){
        console.log(this.roleForm.value);
      }

async ngOnInit() {
  this.questions2 = await this.GetCurrentUserInformation(); //  
 

    
  /*  var myCar = {
      acta_constitutiva_moral: [],
      acta_constitutiva_moral_arrendatario:[],
      acta_contitutiva_persona_moral:[],
      alineamiento_numero_oficial:[],
      alta_hacienda_jalisco:[],
      alta_hacienda_sat:[],
      anuencia:[],
      arrendatario_rad:[],
      carta_poder_rad:[],
      carta_poder_simple_testigos:[],
      comprobante_negocio:[],
      comprobante_titular:[],
      contrato_agua:[],
      contrato_arrendamiento:[],
      CURP:[],
      documento_propiedad:[],
      formato_tesoreria:[],
      foto_fuera:[],
      foto_inmueble:[],
      foto_inmueble_2:[]
  }; */
 
  var my_object = this.questions2['data'].reduce(function(prev, curr) {
    prev[curr.name] = [];
    return prev;
  }, {});

  this.questions3 = my_object;
  this.roleForm =   this.fb.group(my_object);
  
  }



  public GetCurrentUserInformation(): Promise<any>{
    return this._campoDinamico.getCamposDinamicos().toPromise()
  }

  getCamposDinamicos(){

    this._campoDinamico.getCamposDinamicos().subscribe(
      (res: any) => {
      
        this.questions = res.data;
        this.dynamicFormArray = res.data;
      //  console.log(this.questions);
      },
      error => {
    
        console.log(error);
      }
    );
  }

}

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

  constructor(private HttpClient     :HttpClient, 
             private fb              : FormBuilder,
             private _campoDinamico   : CamposTramiteServiceService) { }
  ngOnInit(): void {
    this.getCamposDinamicos();
    let group: any = {};

    
    setTimeout(function(){ 

    console.log(this.questions);
     /* this.questions.forEach(input_template => { 
          group[input_template.name] = new FormControl('');  
       })*/   
    },3000);
    //  setTimeout(() => this.initForm(), 2000);
    //  console.log(group);
    //  this.roleForm = new FormGroup(group);
    //  this.roleForm =   this.fb.group(group);
    //  

    /*this.roleForm =   this.fb.group({ 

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
     
    });*/

  }

  private initForm(): void {
    let group: any = {};
    this.questions.forEach(input_template => {
   //   group[input_template.name] = new FormControl('');  
    })

   //  console.log(group);
   //this.roleForm = new FormGroup(group);
 //   this.roleForm =   this.fb.group(group);
  
      
  
  }

  getCamposDinamicos(){


    this._campoDinamico.getCamposDinamicos().subscribe(
      (res: any) => {
        console.log(res.data);
        this.questions = res.data;;
        this.dynamicFormArray = res.data;
      },
      error => {
    
        console.log(error);
      }
    );

  }

}

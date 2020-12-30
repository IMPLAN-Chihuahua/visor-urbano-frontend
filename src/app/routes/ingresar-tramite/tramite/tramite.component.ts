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
              console.log('constructor'); 
      }



  async ngAfterViewInit() {  
    console.log('ngAfterViewInit'); 
    let group: any = {}; 
    this.questions2 = await this.GetCurrentUserInformation(); //  
    this.questions2['data'];
  
  /*  setTimeout(() => this.questions2['data'].forEach(input_template => { 
      group[input_template.name] = [];  
    }), 3000);*/

    var my_object = this.questions2['data'].reduce(function(prev, curr) {
      prev[curr.name] = [];
      return prev;
    }, {});

    this.questions3 = my_object;
   // console.log(my_object);


   
  
  }

  ngAfterViewChecked(){
    console.log('ngAfterViewChecked'); 
   
    if (this.questions3 !== undefined) {
   
      if(this.contador++ == 0){
        console.log('_______contador');
        console.log(this.questions3);
        this.roleForm =   this.fb.group(this.questions3);
    
      }else{
      }

   
      console.log('undeninido');
      
    }
    var myCar = {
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
  }; 
  
  }
  async ngAfterContentInit() {  
  
    

}

  ngOnInit(): void {

   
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

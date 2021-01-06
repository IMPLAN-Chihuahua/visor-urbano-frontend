import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import {FormBuilder,Validator,FormGroup, FormArray, FormControl} from '@angular/forms';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { group } from 'console';
import { of } from 'rxjs';  
import { HttpEventType, HttpErrorResponse } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';  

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
  @ViewChild("fileUpload", {static: false}) fileUpload: ElementRef;files  = [];  
  
  constructor(private HttpClient     :HttpClient, 
             private fb              : FormBuilder,
             private _campoDinamico   : CamposTramiteServiceService) {

              this.getCamposDinamicos();
           
              
      }


      onFileSelected() {
        const inputNode: any = document.querySelector('#file');
       
        if (typeof (FileReader) !== 'undefined') {
          const reader = new FileReader();
          console.log(reader);
          reader.onload = (e: any) => {
             console.log(e.target.result);
          };
          console.log(inputNode.files[0]);
      
          reader.readAsArrayBuffer(inputNode.files[0]);
        }
      }


      uploadFile(file,argument) {  
        var nombre_campo= argument[0].nombre_campo;
        const formData = new FormData();  
        formData.append('file', file.data);  
        file.inProgress = true;  
        this._campoDinamico.upload(formData,nombre_campo).pipe(  
          map(event => {  
            switch (event.type) {  
              case HttpEventType.UploadProgress:  
                file.progress = Math.round(event.loaded * 100 / event.total);  
                break;  
              case HttpEventType.Response:  
                return event;  
            }  
          }),  
          catchError((error: HttpErrorResponse) => {  
            file.inProgress = false;  
            return of(`${file.data.name} upload failed.`);  
          })).subscribe((event: any) => {  
            if (typeof (event) === 'object') {  
              console.log(event.body);  
            }  
          });  
      }

  
      private uploadFiles(argument) {  
        this.fileUpload.nativeElement.value = '';  
        this.files.forEach(file => {  
            this.uploadFile(file,argument);  
        });  
    }

      saveRequisito(){
        console.log(this.roleForm.value);
      }

      onClick(e,e2) {
        console.log(e,e2);
          
        console.log(this.fileUpload.nativeElement);
        const fileUpload = this.fileUpload.nativeElement;
        fileUpload.onchange = () => {  
        for (let index = 0; index < fileUpload.files.length; index++)  
        {  
         const file = fileUpload.files[index];
         console.log(file.name);  
         this.files.push({ data: file, inProgress: false, progress: 0, name: file.name,nombre_campo:e});  
        }  
          this.uploadFiles(this.files);  
        };  
        fileUpload.click();  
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

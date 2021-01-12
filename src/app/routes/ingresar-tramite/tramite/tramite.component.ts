import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import {FormBuilder,Validator,FormGroup, FormArray, FormControl} from '@angular/forms';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { group } from 'console';
import { Observable, of } from 'rxjs';  
import { HttpEventType, HttpErrorResponse } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';  


@Component({
  selector: 'app-tramite',
  templateUrl: './tramite.component.html',
  styleUrls: ['./tramite.component.scss', '../formulario-vu.scss']
})

export class TramiteComponent implements OnInit {
  @ViewChild('img') imagen;
  filterForm: FormGroup;
  filterFields: any[];
  questions2: [];
  imageChangedEvent: any = {
  };
  croppedImage: any = {
  };
  constructor(private HttpClient     :HttpClient, 
             private fb              : FormBuilder,
             private elementRef:ElementRef,
             private _campoDinamico   : CamposTramiteServiceService) {
              this.filterForm = this.fb.group({
                test:[null]
              }); 
              this._campoDinamico.getCamposDinamicos().subscribe(
                (res: any) => {
                this.questions2 = JSON.parse(JSON.stringify(res.data));
            /*  
                this.filterFields = [
                 
                  {
                    name: "--",
                    description: "",
                    group: [
                     
                      {
                        name: "firstname",
                        description: "First Name",
                        type: "text"
                      },
                      {
                        name: "lastname",
                        description: "Last Name",
                        type: "text"
                      },
                      {
                        name: "phone",
                        description: "Phone Number",
                        type: "text"
                      },
                      {
                        name: "citizenshipCountry",
                        description: "Country",
                        type: "text"
                      },
                      {
                        name: "citizenshipCountry",
                        description: "Country",
                        type: "radio"
                      },
                      {
                        campo_afectado: "",
                        condicion_visible: "",
                        created_at: null,
                        deleted_at: null,
                        description: "CURP del solicitante",
                        description_rec: "",
                        existe: null,
                        fundamento: "",
                        id: 19,
                        id_municipio: 0,
                        name: "CURP",
                        opciones: "",
                        opciones_desc: "",
                        requerido: 1,
                        secuencia: 5,
                        status: 1,
                        step: 1,
                        tipo_tramite: "",
                        type: "input",
                        updated_at: null
                      }
                      ,
                      {
                        campo_afectado2: "",
                        condicion_visible: "",
                        created_at: null,
                        deleted_at: null,
                        description: "CURP del solicitante",
                        description_rec: "",
                        existe: null,
                        fundamento: "",
                        id: 19,
                        id_municipio: 0,
                        name: "CURP2",
                        opciones: "",
                        opciones_desc: "",
                        requerido: 12,
                        secuencia: 52,
                        status: 12,
                        step: 12,
                        tipo_tramite: "",
                        type: "file",
                        updated_at: null
                      }
                    ]
                  }
                 
                ];
        */ 
                this.filterForm = this.generateFilterForm();      
                },
                error => {
                 
                }
              );

             // this.getCamposDinamicos();
                     
      }
    
      public GetCurrentUserInformation(): Promise<any>{
        return this._campoDinamico.getCamposDinamicos().toPromise()
      }
    
   async ngAfterViewInit() {    
       // this.questions2 = await this.GetCurrentUserInformation(); //
  
    }




    fileChangeEvent(event: any, keyName, index:any): void {
      this.imageChangedEvent[keyName] = event;
      
     if(event.target.files.length > 0) 
      {
        console.log(event.target.files[0].name);
        this.questions2[index].imgUrl = "assets/images/icons/ico_cel.svg";
          
      }else{
        this.questions2[index].imgUrl = "assets/images/icons/ico_upload.svg";       
      }
    }

  
    
    imageCropped(image: any, keyName) {
      this.croppedImage[keyName] = image.base64;
    }


      ngOnInit() {
       
      this.getCamposDinamicos();

      console.log(this.questions2);

      }
    
      Submit():void{
          console.log( this.filterForm.controls );
      }
      generateFilterForm(): FormGroup {
        const baseForm = this.fb.group({});
        this.questions2.forEach((field:any) => {
          baseForm.addControl(field.name, this.generateFormGroup(baseForm, field));
        });
        console.log(baseForm);
        return baseForm;
      }
    
      generateFormGroup(baseForm: FormGroup, field): FormGroup {
        if (field.group) {
          const formGroup = this.fb.group({});
          field.group.forEach(item => {
            formGroup.addControl(item.name, this.generateFormGroup(formGroup, item));
          });
          return formGroup;
        } else {
          baseForm.addControl(field.name, new FormControl(""));
        }
        return baseForm;
      }
     
  getCamposDinamicos(){
    this._campoDinamico.getCamposDinamicos().subscribe(
      (res: any) => {
      this.questions2 = res.data;
      console.log(this.questions2);
      
      },
      error => {
      }
    );

}

}

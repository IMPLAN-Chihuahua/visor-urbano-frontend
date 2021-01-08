import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import {FormBuilder,Validator,FormGroup, FormArray, FormControl, Validators} from '@angular/forms';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { group } from 'console';
import { Observable, of } from 'rxjs';  
import { HttpEventType, HttpErrorResponse } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';  

@Component({
  selector: 'app-tramite',
  templateUrl: './tramite.component.html',
  styleUrls: ['./tramite.component.scss']
})
export class TramiteComponent implements OnInit {
  campos:string  []  =  [];
  camposFile:string  []  =  [];
  filterForm: FormGroup;
  filterFields: any[];
  questions2: [];
  submitted = false;
 
   imageContainer = [];
  imageChangedEvent: any = {
  };
  croppedImage: any = {
  };
  constructor(private HttpClient     :HttpClient, 
             private fb              : FormBuilder,
             private _campoDinamico   : CamposTramiteServiceService,
             private cd: ChangeDetectorRef) {
              this.filterForm = this.fb.group({
                test:[null]
              }); 
              this._campoDinamico.getCamposDinamicos().subscribe(
                (res: any) => {
                    this.questions2 = JSON.parse(JSON.stringify(res.data));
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
    
    fileChangeEvent(event , keyName): void {
          
      var numero_files= event.target.files.length;
      for  (var i =  0; i < numero_files; i++)  { 
           console.log(event.target.files[i]);
           this.imageContainer[keyName] = event.target.files[i];
           this.campos.push(keyName);
      }
     
    }
  

  
    imageCropped(image: any, keyName) {
      this.croppedImage[keyName] = image.base64;
    }
    ngOnInit() {
      this.getCamposDinamicos();   
    }
    
    Submit():void{
         this.submitted = true;
         Object.keys(this.filterForm.controls).forEach(key => {
           //console.log(key, '--',this.filterForm.controls[key].value);
           this.camposFile[key] = this.filterForm.controls[key].value;
          });
        if(this.filterForm.invalid ){
          const formData =  new  FormData();
          console.log(this.campos);
          console.log(this.camposFile);
          for  (var i =  0; i < this.campos.length; i++)  { 
            console.log(this.camposFile[this.campos[i]]);
            console.log(this.imageContainer[this.campos[i]],'---' ,this.camposFile[this.campos[i]]); 
          } 
        }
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
          baseForm.addControl(field.name, new FormControl('' ,[ Validators.required ]));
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

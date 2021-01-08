import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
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
  files:string  []  =  [];
  filterForm: FormGroup;
  filterFields: any[];
  questions2: [];
  submitted = false;
  imageChangedEvent: any = {
  };
  croppedImage: any = {
  };
  constructor(private HttpClient     :HttpClient, 
             private fb              : FormBuilder,
             private _campoDinamico   : CamposTramiteServiceService) {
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
    
    fileChangeEvent($event , keyName): void {
      console.log(keyName);
      this.filterForm.patchValue({
        keyName: $event.target.files[0]
      })
      //let file = $event.target.files[0];
    //  this.filterForm.controls[keyName].setValue($event.target.files[0]);
     // for  (var i =  0; i <  event.target.files.length; i++)  {  
        //this.files.push(event.target.files[i]);
   //     this.filterForm.get(keyName).setValue(event.target.files);
      //}
      }

    /*
    fileChange(event) { 
      let fileList: FileList = event.target.files; 
      if(fileList.length > 0) { 
       let file: File = fileList[0]; 
       let formData:FormData = new FormData(); 
       formData.append('uploadFile', file, file.name); 
       let headers = new Headers(); 
   } 
  }*/
  
    imageCropped(image: any, keyName) {
      this.croppedImage[keyName] = image.base64;
    }
    ngOnInit() {
      this.getCamposDinamicos();   
    }
    
    Submit():void{
         this.submitted = true;
         console.log(this.filterForm.controls);
        if(this.filterForm.invalid ){
          const formData =  new  FormData();
          
          for  (var i =  0; i <  this.files.length; i++)  { 
            console.log(this.files[i]); 
              formData.append("file[]",  this.files[i]);
          } 
          console.log(formData);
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

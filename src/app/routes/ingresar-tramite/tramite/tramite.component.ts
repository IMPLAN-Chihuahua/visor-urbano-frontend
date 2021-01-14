import { HttpClient, HttpErrorResponse, HttpEventType } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder,FormGroup, FormControl, Validators} from '@angular/forms';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { of } from 'rxjs';
import { catchError,map } from 'rxjs/operators';
@Component({
  selector: 'app-tramite',
  templateUrl: './tramite.component.html',
  styleUrls: ['./tramite.component.scss', '../formulario-vu.scss']
})

export class TramiteComponent implements OnInit {
  @ViewChild('img') imagen;

  filterForm       : FormGroup;
  filterForm_step2 : FormGroup;
  filterFields     : any[];
  questions2       :              [];
  submitted                     = false;
  imageContainer                = [];
  imageChangedEvent: any        = {};
  croppedImage     : any        = {};
  campos           : string  [] = [];
  camposFile       : string  [] = [];
  constructor(private HttpClient    :HttpClient, 
             private fb             : FormBuilder,
             private _campoDinamico : CamposTramiteServiceService,
             private cd             : ChangeDetectorRef) {
             this.filterForm_step2 = this.fb.group({
                test:[null]
             }); 
             this.filterForm = this.fb.group({
              test:[null]
           }); 
              this._campoDinamico.getCamposDinamicos().subscribe(
                (res: any) => {
                    this.questions2       = JSON.parse(JSON.stringify(res.data));
                    this.filterForm       = this.generateFilterForm();  
                    this.filterForm_step2 = this.filterForm;    
                },
                error => {
                }
              );              
    }   

    public GetCurrentUserInformation(): Promise<any>{
        return this._campoDinamico.getCamposDinamicos().toPromise()
    }
/*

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
*/
    fileChangeEvent(event , keyName): void {     
      var numero_files = event.target.files.length;
      for  (var i =  0; i < numero_files; i++){ 
       
           this.imageContainer[keyName] = event.target.files[i];
           this.uploadFile( event.target.files[i],keyName);
           this.campos.push(keyName);
      }      
    }


    uploadFile(file,argument) {  
   
      const formData = new FormData();  
 
      formData.append("file", file);
    
     this._campoDinamico.upload(formData,argument).pipe(  
        map(event => {  
          
        }),  
        catchError((error: HttpErrorResponse) => {  
          file.inProgress = false;  
          return of(`${argument} upload failed.`);  
        })).subscribe((event: any) => {  
          if (typeof (event) === 'object') {  
            console.log(event.body);  
          }  
        });  
      }  
 
    imageCropped(image: any, keyName) {
      this.croppedImage[keyName] = image.base64;
    }
    ngOnInit() {
      this.getCamposDinamicos();   
    }
    buildFormData(formData, data, parentKey) {
       console.log(data);
      if (data && typeof data === 'object' && !(data instanceof Date) && !(data instanceof File)) {
        Object.keys(data).forEach(key => {
         this.buildFormData(formData, data[key], parentKey ? `${parentKey}[${key}]` : key);
        });
      } else {
        const value = data == null ? '' : data;
    
        formData.append(parentKey, value);
      }
    }
    jsonToFormData(data) {
      console.log(data);
      const formData = new FormData(); 
      this.buildFormData(formData, data,null);
      return formData;
    }
    getFormData2 = object => Object.keys(object).reduce((formData, key) => {
    
      if(object[key] != null){
        formData.append(key, object[key]);
      }
    
      console.log(key)
      return formData;
  }, new FormData());

     getFormData(object) {
      const formData = new FormData();
      Object.keys(object).forEach(key =>  
         console.log(key,object[key])
      );
      console.log(formData);
      return formData;
  }

  Submit():void{
        this.submitted = true;
          if(!this.filterForm.invalid){
          this.validateAll().then((arrayValidated)=>{
           // const formData   = new FormData();   
            var json_arr = JSON.stringify(arrayValidated);
            const formData = new FormData();    
            console.log(this.getFormData2(arrayValidated))
            this._campoDinamico.uploadData(this.getFormData2(arrayValidated)).pipe().subscribe((event: any) => {  
            
            }); 
          })
        }
    }
    validateAll(){
      return new Promise((resolve,reject)=>{
        let allValues = this.filterForm.value
        Object.keys(this.filterForm.value).forEach((key,index) => {
          if(this.imageContainer[key]){
            allValues[key] = null;
          }
          if(Object.keys(allValues).length-1 == index){
            resolve(allValues)
          }
         });
      })
    }
    generateFilterForm(): FormGroup {
        const baseForm = this.fb.group({});
        this.questions2.forEach((field:any) => {
          baseForm.addControl(field.name, this.generateFormGroup(baseForm, field));
        });
        return baseForm;
    }

    generateFormGroup(baseForm: FormGroup, field): FormGroup {
        if (field.group) {
          const formGroup = this.fb.group({});
          field.group.forEach(item => {
            formGroup.addControl(item.name,this.generateFormGroup(formGroup, item));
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
        },
        error => {
        }
      );
    }
}
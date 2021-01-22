import { HttpClient, HttpErrorResponse, HttpEventType } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder,FormGroup, FormControl, Validators} from '@angular/forms';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { of } from 'rxjs';
import Swal from 'sweetalert2';
import { catchError,map } from 'rxjs/operators';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-tramite',
  templateUrl: './tramite.component.html',
  styleUrls: ['./tramite.component.scss', '../formulario-vu.scss']
})

export class TramiteComponent implements OnInit {
  @ViewChild('img') imagen;

  filterForm       : FormGroup;
  filterForm_step2 : FormGroup;
  filterForm_step3 : FormGroup;
  filterForm_step4 : FormGroup;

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
             private fb4             : FormBuilder,
             private _campoDinamico : CamposTramiteServiceService,
             private cd             : ChangeDetectorRef,
             private activatedRoute: ActivatedRoute) {
             this.filterForm_step2 = this.fb.group({
               test:[null]
             });
            this.filterForm_step3 = this.fb.group({
              test:[null]
            }); 
            this.filterForm_step4   = this.fb4.group({
            test:[null]
           }); 
           this.filterForm = this.fb.group({
              test:[null]
           }); 
              this._campoDinamico.getCamposDinamicos().subscribe(
                (res: any) => {
                
                    this.questions2       = JSON.parse(JSON.stringify(res.data));
                    this.filterForm       = this.generateFilterForm(1);  
                    this.filterForm_step2 = this.generateFilterForm(2);  
                    this.filterForm_step4 = this.generateFilterForm(4);  
                    this.filterForm_step3 = this.generateFilterForm(3);   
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
    
      this.submitted = false;
    
      for  (var i =  0; i < numero_files; i++){ 
           if(event.target.files[i].size>5242880){
            Swal.fire({
              title: 'Error!',
              text: 'El Archivo no puede ser mayor a 5 MB!',
              icon: 'error',
              confirmButtonText: 'Ok'
          });
        
          }else{
            this.imageContainer[keyName] = event.target.files[i];
            this.uploadFile( event.target.files[i],keyName);
            this.campos.push(keyName);
          }
        
      }      
    }


    uploadFile(file,argument) {  
      var folio = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.folio;
      console.log(atob(folio));
      const formData = new FormData();  
      formData.append("file", file);
      formData.append("folio", folio);
     this._campoDinamico.upload(formData,argument).pipe(  
        map(event => {  
          console.log(event);
          
        }),  
        catchError((error: HttpErrorResponse) => {  
          var Error =error.error.error;
          Swal.fire({
            title: 'Error!',
            text: Error,
            icon: 'error',
            confirmButtonText: 'Ok'
        });
      
          file.inProgress = false;  
          return of(`${argument} upload failed.`);  
        })).subscribe((event: any) => {  
          if (typeof (event) === 'object') {  
          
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
    
      const formData = new FormData(); 
      this.buildFormData(formData, data,null);
      return formData;
    }
    getFormData2 = object => Object.keys(object).reduce((formData, key) => {
      if(object[key] != null){
        formData.append(key, object[key]);
      }
    
      return formData;
  }, new FormData());

     getFormData(object) {
      const formData = new FormData();
      Object.keys(object).forEach(key =>  
         console.log(key,object[key])
      );
     
      return formData;
  }

  Submit(step,event):void{

   event.preventDefault();

   var filter_form = null;
   var valido = false
    
      if(step == 1){
        filter_form = this.filterForm.value;
        valido      = this.filterForm.valid;
      }
      if(step == 2){
        filter_form = this.filterForm_step2.value; 
        valido      = this.filterForm_step2.valid;
      }
      if(step == 3){
        filter_form = this.filterForm_step3.value;
        valido      = this.filterForm_step3.valid;
      }
      if(step == 4){
        filter_form = this.filterForm_step4.value;
        valido      = this.filterForm_step4.valid;  
      }
      console.log(filter_form,step);
    
      this.submitted = true;
      if(valido){
            console.log(filter_form);
      }else{
          console.log("Formulario invalido");
      }
        
     
        this.validateAll(filter_form).then((arrayValidated)=>{
              var json_arr = JSON.stringify(arrayValidated);
              const formData = new FormData();    
              console.log(this.getFormData2(arrayValidated))
              this._campoDinamico.uploadData(this.getFormData2(arrayValidated)).pipe().subscribe((event: any) => {  
              
            }); 
      });
      
    }
    validateAll(filter_form){

      return new Promise((resolve,reject)=>{
        let allValues = filter_form
        Object.keys(filter_form).forEach((key,index) => {
          if(this.imageContainer[key]){
            allValues[key] = null;
          }
          if(Object.keys(allValues).length-1 == index){
            resolve(allValues)
          }
         });
      })
    }
    generateFilterForm(step): FormGroup {
      var baseForm;
        if(step == 4){
           baseForm = this.fb4.group({});
        }else{
           baseForm = this.fb.group({});
        }
        this.questions2.forEach((field:any) => {
          var disabled = false;
          if(step == field.step){
           if(field.tipo_tramite == "consulta" || field.tipo_tramite == "consulta_requisitos" ){
             disabled = true;
           }else{
             disabled = false;
           }
           if(field.type == "file"){
             baseForm.addControl(field.name, new FormControl('' ,[ Validators.required ]));
           }else{
             baseForm.addControl(field.name, new FormControl({value: field.value, disabled: disabled} ,[ Validators.required ]));
           }
          }
        });
        return baseForm;
    }

    /*generateFormGroup(baseForm: FormGroup, field): FormGroup {
      var disabled = false;
        if (field.group) {
          const formGroup = this.fb.group({});
          field.group.forEach(item => {
            formGroup.addControl(item.name,this.generateFormGroup(formGroup, item));
          });
          return formGroup;
        } else {
        }
        setTimeout(function(){    return baseForm; }, 3000);
    }*/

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
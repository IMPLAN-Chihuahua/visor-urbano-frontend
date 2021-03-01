import { HttpClient, HttpErrorResponse, HttpEventType } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { of } from 'rxjs';
import Swal from 'sweetalert2';
import { catchError, map } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';
import { ResumenService } from 'app/services/tramite/resumen.service';
import { environment } from '@env/environment';
import { FuseSplashScreenService } from '@fuse/services/splash-screen.service';
@Component({

  selector: 'app-tramite',
  templateUrl: './tramite.component.html',
  styleUrls: ['./tramite.component.scss', '../formulario-vu.scss']
})

export class TramiteComponent implements OnInit {
 
  @ViewChild('img') imagen;
  progress: number     = 0;
  mostrarbar: string   = null;
  env                  = environment.SERVER_ORIGIN;
  filterForm:            FormGroup;
  filterForm_step2:      FormGroup;
  filterForm_step3:      FormGroup;
  filterForm_step4:      FormGroup;
  step_actual          = null;
  step1_visible        = false;
  step2_visible        = false;
  step3_visible        = false;
  step4_visible        = false;
  loading              = true;
  step1_completed      = true;
  step2_completed      = true;
  step3_completed      = true;
  step4_completed      = true;
  isExpanded1          = true;
  isExpanded2          = false;
  isExpanded3          = false;
  isExpanded4          = false;
  formCompleted        = false;
  step1_propietarios   = false;
  folio                = '';
  filterFields         : any[];
  camposDinamicos      : [];
  submitted            = false;
  imageContainer       = [];
  imageChangedEvent:any= {};
  croppedImage: any    = {};
  campos: string[]     = [];
  camposFile: string[] = [];
  camposLabel = [];
  camposLabel2 = [];
  camposLabel3 = [];
  camposLabel4 = [];
  mensaje = '';
  constructor(private HttpClient: HttpClient,
    private fb: FormBuilder,
    private fb4: FormBuilder,
    private _campoDinamico: CamposTramiteServiceService,
    private cd: ChangeDetectorRef,
    private route2: Router,
    private _resumenService: ResumenService,
    private activatedRoute: ActivatedRoute,
    private splash: FuseSplashScreenService) {
    this.filterForm_step2 = this.fb.group({
      test: [null]
    });
    this.filterForm_step3 = this.fb.group({
      test: [null]
    });
    this.filterForm_step4 = this.fb4.group({
      test: [null]
    });
    this.filterForm = this.fb.group({
      test: [null]
    });
    this._campoDinamico.getCamposDinamicos().subscribe(
      (res: any) => {

        this.camposDinamicos = JSON.parse(JSON.stringify(res.data));
        res.data.forEach(element => {
          if (element.step == 1) {
            this.step1_visible   = true;
            this.step1_completed = false;
          }
          if (element.step == 2) {
            this.step2_visible   = true;
            this.step2_completed = false;
          }
          if (element.step == 3) {
            this.step3_visible   = true;
            this.step3_completed = false;
          }
          if (element.step == 4) {
            this.step4_visible   = true;
            this.step4_completed = false;
          }
        });
        this.folio            = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.folio;
        this.filterForm       = this.generateFilterForm(1);
        this.filterForm_step2 = this.generateFilterForm(2);
        this.filterForm_step4 = this.generateFilterForm(4);
        this.filterForm_step3 = this.generateFilterForm(3);
        this.getInfoConsultaRequisitos();
      },
      error => {
      }
    );
    this.validarIngreso();
  }

  public GetCurrentUserInformation(): Promise<any> {
    return this._campoDinamico.getCamposDinamicos().toPromise()
  }
  /*
      fileChangeEvent(event: any, keyName, index:any): void {
        this.imageChangedEvent[keyName] = event;
        
       if(event.target.files.length > 0) 
        {
          console.log(event.target.files[0].name);
          this.camposDinamicos[index].imgUrl = "assets/images/icons/ico_cel.svg";
            
        }else{
          this.camposDinamicos[index].imgUrl = "assets/images/icons/ico_upload.svg";       
        }
      }
  */
  fileChangeEvent(event, keyName): void {
    var numero_files = event.target.files.length;
    this.submitted   = false;
    for (var i = 0; i < numero_files; i++) {
      if (event.target.files[i].size > 5242880) {
        Swal.fire({
          title: 'Error!',
          text: 'El Archivo no puede ser mayor a 5 MB!',
          icon: 'error',
          confirmButtonText: 'Ok'
        });

      } else {
        this.imageContainer[keyName] = event.target.files[i];
        this.uploadFile(event.target.files[i], keyName)
        this.campos.push(keyName);
      }

    }
  }

  verResumen() {
    var folio = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.folio;
    this.route2.navigate([`tramite/resumen/${folio}`])
  }
  uploadFile(file, argument) {
    var folio = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.folio;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folio", folio);

    this._campoDinamico.upload(formData, argument).pipe(
      map(event => {

        switch (event.type) {
          case HttpEventType.Sent:
            break;
          case HttpEventType.ResponseHeader:

            break;
          case HttpEventType.UploadProgress:
            this.progress   = Math.round(event.loaded * 1000 / event.total);
            this.mostrarbar = argument;
            break;
          case HttpEventType.Response:

            setTimeout(() => {
              this.progress   = 0;
              this.mostrarbar = null;
            }, 1500);


        }
      }),
      catchError((error: HttpErrorResponse) => {
        var Error = error.error.error;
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
    this.buildFormData(formData, data, null);
    return formData;
  }
  getFormData2 = object => Object.keys(object).reduce((formData, key) => {
    if (object[key] != null) {
      formData.append(key, object[key]);
    }

    return formData;
  }, new FormData());

  getFormData(object) {
    const formData = new FormData();
    Object.keys(object).forEach(key =>
      formData.append(key, object[key])
    );
    var folio = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.folio;
    formData.append("folio", folio);
    formData.append("step_actual", this.step_actual);

    return formData;
  }

  
  getErrosForm(form){
    this.mensaje = '';
    console.log(form);
    for (let property1 in form) {
      console.log(form[property1].status);
      if(form[property1].status != 'DISABLED'){
          if(!form[property1].valid){
            
            if(form[property1].errors.required != undefined){
              this.mensaje = this.mensaje +'<li style ="padding-left: 0em;text-indent: -1.7em;">El Campo '+''+ this.camposLabel[property1] + ' es requerido</li>';
            }else{
              console.log(form[property1].errors);
              if(form[property1].errors.minlength != undefined || form[property1].errors.maxlength != undefined  ){
                this.mensaje = this.mensaje +'<li>El Campo '+''+ this.camposLabel[property1] + ' no cumple con la longitud legal</li>';
              }
              if(form[property1].errors.email != undefined   ){
                this.mensaje = this.mensaje +'<li>El Campo '+''+ this.camposLabel[property1] + ' no es valido</li>';
              }
            }
          }
        }
      }   
  }
  getErrosForm2(form){
    this.mensaje = '';
    for (let property1 in form) {
          if(!form[property1].valid){
            
            if(form[property1].errors.required != undefined){
              this.mensaje = this.mensaje +'<li style ="padding-left: 0em;text-indent: -1.7em;">El Campo '+''+ this.camposLabel2[property1] + ' es requerido</li>';
            }else{
              console.log(form[property1].errors);
              if(form[property1].errors.minlength != undefined || form[property1].errors.maxlength != undefined  ){
                this.mensaje = this.mensaje +'<li>El Campo '+''+ this.camposLabel2[property1] + ' no cumple con la longitud legal</li>';
              }
              if(form[property1].errors.email != undefined   ){
                this.mensaje = this.mensaje +'<li>El Campo '+''+ this.camposLabel2[property1] + ' no es valido</li>';
              }
            }
          }
      }   
  }
  getErrosForm3(form){
    this.mensaje = '';
    for (let property1 in form) {
          if(!form[property1].valid){
            
            if(form[property1].errors.required != undefined){
              this.mensaje = this.mensaje +'<li style ="padding-left: 0em;text-indent: -1.7em;">El Campo '+''+ this.camposLabel3[property1] + ' es requerido</li>';
            }else{
              console.log(form[property1].errors);
              if(form[property1].errors.minlength != undefined || form[property1].errors.maxlength != undefined  ){
                this.mensaje = this.mensaje +'<li>El Campo '+''+ this.camposLabel3[property1] + ' no cumple con la longitud legal</li>';
              }
              if(form[property1].errors.email != undefined   ){
                this.mensaje = this.mensaje +'<li>El Campo '+''+ this.camposLabel3[property1] + ' no es valido</li>';
              }
            }
          }
      }   
  }
  getErrosForm4(form){
    this.mensaje = '';
    for (let property1 in form) {
          if(!form[property1].valid){
  
            if(form[property1].errors.required != undefined){
              this.mensaje = this.mensaje +'<li style ="padding-left: 0em;text-indent: -1.7em;">El Campo '+''+ this.camposLabel4[property1] + ' es requerido</li>';
            }else{
              console.log(form[property1].errors);
              if(form[property1].errors.minlength != undefined || form[property1].errors.maxlength != undefined  ){
                this.mensaje = this.mensaje +'<li>El Campo '+''+ this.camposLabel4[property1] + ' no cumple con la longitud legal</li>';
              }
              if(form[property1].errors.email != undefined   ){
                this.mensaje = this.mensaje +'<li>El Campo '+''+ this.camposLabel4[property1] + ' no es valido</li>';
              }
            }
          }
      }   
  }
  Submit(step, event): void {
    this.splash.show();
    event.preventDefault();
    var filter_form = null;
    var valido      = false
    if (step == 1) {
      
      filter_form   = this.filterForm.value;
      valido        =  this.filterForm.valid;
      
      this.getErrosForm(this.filterForm.controls);
      const propOwn = Object.getOwnPropertyNames(this.filterForm.value);
    
      if (this.step1_propietarios) {
         valido = true;
      }
      this.step_actual = 1;
    }
    if (step == 2) {
      filter_form   = this.filterForm_step2.value;
      console.log(this.filterForm_step2);
      const propOwn = Object.getOwnPropertyNames(this.filterForm_step2.value);
      valido        = this.filterForm_step2.valid;
     
     
      this.getErrosForm(this.filterForm_step2.controls);
     
      if (!valido && propOwn.length == 1) {
         console.log('entra');        
        for (var prop in this.filterForm_step2.value) {
          if (this.filterForm_step2.value[prop] == '') {
          }else{
            console.log(this.filterForm_step2.value[prop]);
            valido = true;
          }   
        }
      }
      this.step_actual = 2;
    }
    if (step == 3) {
      filter_form      = this.filterForm_step3.value;
      this.getErrosForm(this.filterForm_step3.controls);
    
      valido           = this.filterForm_step3.valid;
      this.step_actual = 3;
    }
    if (step == 4) {
      filter_form      = this.filterForm_step4.value;
      this.getErrosForm(this.filterForm_step4.controls);
      valido           = this.filterForm_step4.valid;
      this.step_actual = 4;
    }

    this.submitted = true;
   
    if (valido) {

      this.validateAll(filter_form).then((arrayValidated) => {
        var json_arr   = JSON.stringify(arrayValidated);
        const formData = new FormData();
        this._campoDinamico.uploadData(this.getFormData(arrayValidated)).pipe()
          .subscribe(
            result => {
              this.splash.hide();
              // this.isExpanded2     = true;
              this.extandex(this.step_actual);
              Swal.fire({
                title: 'Sección completada',
                text: 'La información se guardó correctamente',
                icon: 'success',
                confirmButtonText: 'Ok'
              }).then(
                () => {
                  this.validarIngreso();
                }
              );
            },
            error => {

              Swal.fire({
                title: 'Error!',
                text: error.error.error,
                icon: 'error',
                confirmButtonText: 'Ok'
              });
            }
          );
      });
    } else {
      this.splash.hide();
      Swal.fire({
        title: 'Ups!',
       // html:'<ul style="">'+this.mensaje+'</ul>',
     
        /**/
      html:'<ul style="font-size: 11px;color: indianred;font-family: monospace;margin: 0;">'+this.mensaje+'</ul>',
        icon: 'warning',
        confirmButtonText: 'Ok'
      });

    }

  }
  validateAll(filter_form) {
    return new Promise((resolve, reject) => {
      let allValues = filter_form
      Object.keys(filter_form).forEach((key, index) => {

        if (this.imageContainer[key]) {
          allValues[key] = null;
          delete allValues[key];
        }

        if (Object.keys(allValues).length >0) {
          resolve(allValues)
        }else{
          resolve(true)
        }
      });
    })
  }
  generateFilterForm(step): FormGroup {
    var baseForm;
    if (step == 4) {
      baseForm = this.fb4.group({});
    } else {
      baseForm = this.fb.group({});
    }
  
    this.camposDinamicos.forEach((field: any) => {
      var disabled = false;
    if (step == 2) {
          this.camposLabel2[field.name] = field.description;
    }
    if (step == 3) {
        this.camposLabel3[field.name] = field.description;
    }
    if (step == 4) {
      this.camposLabel4[field.name] = field.description;
    }
    if (step == 1) {
      this.camposLabel[field.name] = field.description;
    }
     
      if (step == field.step) {
        if (field.tipo_tramite == "consulta" || field.tipo_tramite == "consulta_requisitos") {
          disabled = true;
        } else {
          disabled = false;
        }
        if (field.type == "file") {

          if (field.value == null) {
          
            baseForm.addControl(field.name, new FormControl('', [Validators.required]));
          } else {
            baseForm.addControl(field.name, new FormControl('', null));
          }

        } else {
      
          var required   = Validators.required;     

          if (field.type == "input" && field.description_rec == '|+|') {
            var maximo_char = 999999999;
            var minimo_char = 0;
        
              if (field.name.indexOf('cp_') > -1){
                maximo_char = 5;
                minimo_char = 5;
              }
              if (field.name.indexOf('curp') > -1) {
                  maximo_char = 18;
                  minimo_char = 18;
              }
              if (field.name.indexOf('rfc') > -1) {
                maximo_char = 13;
                minimo_char = 12;
              }
              if (field.name.indexOf('correo') > -1) {
                baseForm.addControl(field.name, new FormControl({ value: field.value, disabled: disabled }, [,Validators.required,Validators.email]));
              }else{
                baseForm.addControl(field.name, new FormControl({ value: field.value, disabled: disabled }, [required, Validators.pattern('^[\.a-zA-Z0-9,!? ñÑáéíóúÁÉÍÓÚ@]*$'),Validators.maxLength(maximo_char),Validators.minLength(minimo_char)]));
              }
            }else{
            baseForm.addControl(field.name, new FormControl({ value: field.value, disabled: disabled }, Validators.pattern('^[\.a-zA-Z0-9,!? ñÑáéíóúÁÉÍÓÚ@]*$')));
          }
        }
      }
    });
    this.loading = false;
    return baseForm;
  }

  getInfoConsultaRequisitos() {
    this._resumenService.getInfoTramite(atob(this.folio)).subscribe(
      (r: any) => {
        if (r.data['info'].tipo_persona == 'Fiísca' && r.data['info'].caracter_solicitante == 'Propietario') {
          this.step1_propietarios = true;
        } else {
          this.step1_propietarios = false;
        }

      }, e => {
        console.error(e);
      }
    );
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

  getCamposDinamicos() {
    this._campoDinamico.getCamposDinamicos().subscribe(
      (res: any) => {
        this.camposDinamicos = res.data;
      },
      error => {
      }
    );
  }

  extandex(step) {

    step = step + 1;
    if (step == 5) {
      step = 4;
    }
    var max1 = (step == 1) ? true : false;
    var max2 = (step == 2) ? true : false;
    var max3 = (step == 3) ? true : false;
    var max4 = (step == 4) ? true : false;

    this.isExpanded1 = max1;
    this.isExpanded2 = max2;
    this.isExpanded3 = max3;
    this.isExpanded4 = max4;
  }

  validarIngreso() {
    const formData = new FormData();
    var folio = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.folio;
    formData.append("folio", folio);
    this._campoDinamico.validarIngreso(formData).subscribe(
      (res: any) => {
        if (res['step_uno'] == 1 && res['step_dos'] == 1 && res['step_tres'] == 1 && res['step_cuatro'] == 1) {
          this.formCompleted = true;
        }
        this.extandex(res['step_actual']);
      },
      error => {
      }
    );

  }
}
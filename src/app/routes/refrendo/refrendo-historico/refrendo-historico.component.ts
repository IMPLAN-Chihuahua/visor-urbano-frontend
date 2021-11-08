import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TokenService } from '@core/authentication/token.service';
import { FuseSplashScreenService } from '@fuse/services/splash-screen.service';
import { RevisionService } from 'app/routes/tramites/revision/services/revision.service';
import { CamposTramiteServiceService } from 'app/services/tramite/iniciar-tramite/campos-tramite-service.service';
import { ResumenService } from 'app/services/tramite/resumen.service';
import { LicenciaStatusService } from "app/services/licencia/licencia-status.service";
import Swal from 'sweetalert2';
import { EmitirRefrendoHistoricoComponent } from '../emitir-refrendo-historico/emitir-refrendo-historico.component';

@Component({
  selector: 'app-refrendo-historico',
  templateUrl: './refrendo-historico.component.html',
  styleUrls: ['./refrendo-historico.component.scss']
})
export class RefrendoHistoricoComponent implements OnInit {
  step1_visible = false;
  step2_visible = false;
  step3_visible = false;
  step4_visible = false;
  loading = true;
  mensaje = '';
  imageContainer = [];
  step1_completed = false;
  step2_completed = false;
  step3_completed = false;
  step4_completed = false;
  isExpanded1 = true;
  isExpanded2 = false;
  isExpanded3 = false;
  submitted = false;
  formCompleted = false;
  id = null;
  step_actual = null;
  isExpanded4 = false;
  filterForm: FormGroup;
  filterForm_step2: FormGroup;
  filterForm_step3: FormGroup;
  filterForm_step4: FormGroup;
  camposLabel = [];
  camposLabel2 = [];
  camposLabel3 = [];
  camposLabel4 = [];

  fileList: File[] = [];
  descriptiones: any[] = [];
  listOfFiles: any[] = [];
  desValida: boolean = true;

  filesForm: FormGroup;
  description: string;
  folio = '';
  datos_form: any;

  dialogRef;

  @ViewChild('img') imagen;
  @ViewChild('attachments') attachment: any;
  constructor(private fb: FormBuilder,
    private fb4: FormBuilder,
    private _campoDinamico: CamposTramiteServiceService,
    private cd: ChangeDetectorRef,
    private route2: Router,
    private _resumenService: ResumenService,
    private activatedRoute: ActivatedRoute,
    private splash: FuseSplashScreenService,
    private _token: TokenService,
    private _matDialog: MatDialog,
    public dialog: MatDialog,
    private _revision: RevisionService,
    private fbDinamic: FormBuilder,
    private _LicenciaSevice: LicenciaStatusService) {
      this.filesForm = this.fbDinamic.group({
        name: '',
        quantities: this.fb.array([]),
      });
      this.filterForm_step2 = this.fb.group({
        nombre_propietario: [null],
        apellido_m_propietario: [null],
        apellido_p_propietario: [null],
        domicilio_propietario: [null],
        curp_propietario: [null],
        rfc_propietario: [null],
        correo_propietario: [null],
        telefono_propietario: [null],
        colonia_propietario: [null],
        num_ext_propietario: [null],
        num_int_propietario: [null],
        cp_propietario: [null],
        id: [null],
      });
      this.filterForm_step3 = this.fb.group({
        calle_predio: [null],
        colonia_predio: [null],
        num_int_predio: [null],
        num_ext_predio: [null],
        cp_predio: [null],
        id: [null]
  
      });
      this.filterForm_step4 = this.fb4.group({
        tipo_inmueble: [null],
        nombre_negocio: [null],
        inversion: [null],
        numero_empleado: [null],
        numero_cajones: [null],
        desc_act: [null],
        id: [null],
        giro:[null],
        giro_desc:[null],
        giro_codigo:[null],
        superficie:[null]
      });
      this.filterForm = this.fb.group({
        nombre: [null],
        apellido_m: [null],
        apellido_p: [null],
        domicilio: [null],
        curp: [null],
        rfc: [null],
        correo: [null],
        telefono: [null],
        colonia: [null],
        num_ext: [null],
        num_int: [null],
        cp: [null],
        folio_actual: [null],
        id_municipio: [null],
        id: [null],
      });
     
  }

  uploadFiles() {
    const formData = new FormData();
    console.log(this.fileList);
    for (var i = 0; i < this.fileList.length; i++) {
      formData.append("file[]", this.fileList[i]);
      formData.append("description[]", this.descriptiones[i]);
    }
    console.log(atob(this.folio));
    this._revision.uploadFile(formData, 1).subscribe(r => {
      Swal.fire({
        title: 'Resolución guardada',
        icon: 'success',
        confirmButtonText: 'Continuar'
      }).then(e => {

      })
    }, e => {
      Swal.fire({
        title: '¡Algo a ocurrido!',
        text: 'Intentar más tarde o contactar al soporte',
        icon: 'error',
        confirmButtonText: 'Continuar'
      })
    });
  
  }

  ngOnInit(): void {
    this._LicenciaSevice.copyTramiteHis(6).subscribe(
      (res: any) => {
        this.datos_form = res.data[0];
        this.filterForm.patchValue({
            nombre: null,
            apellido_m: null,
            apellido_p:null,
            domicilio: null,
            curp: null,
            rfc: null,
            correo: null,
            telefono:null,
            colonia:this.datos_form.calle, 
            num_ext: this.datos_form.numero_ext,
            num_int: this.datos_form.numero_int,
            cp:null,
            folio_actual:this.datos_form.folio_licencia,
            id_municipio: this.datos_form.id_municipio,
            id: this.id,
       });
        this.filterForm_step2.patchValue({
          nombre_propietario: this.datos_form.nombre_titular,
          curp_propietario:  this.datos_form.curp,
          apellido_m_propietario: this.datos_form.apellido_m,
          apellido_p_propietario: this.datos_form.apellido_p,
          domicilio_propietario: this.datos_form.calle_titular,
          rfc_propietario: this.datos_form.rfc,
          correo_propietario: this.datos_form.email,
          telefono_propietario: this.datos_form.telefono,
          colonia_propietario: this.datos_form.colonia_titular,
          num_ext_propietario: this.datos_form.numero_ext_titular,
          num_int_propietario: this.datos_form.numero_int_titular,
          id: this.id
          
          /* ... */
       });
        this.filterForm_step4.patchValue({
          giro: this.datos_form.giro,
          giro_desc: this.datos_form.descripcion_detallada,
          giro_codigo: this.datos_form.codigo_giro,
          superficie: this.datos_form.superficie_giro,
         });
      },
      error => {
      }
    );
    console.log( this.datos_form);

  }


  onFileChanged(event: any) {
    if (this.description != '') {
      this.desValida = true;
      for (var i = 0; i <= event.target.files.length - 1; i++) {
        var selectedFile = event.target.files[i];
        this.fileList.push(selectedFile);
        this.descriptiones.push(this.description);
        this.listOfFiles.push({ 'name': selectedFile.name, 'description': this.description })
      }
    } else {
      this.desValida = false;
    }

    this.description = '';
    this.attachment.nativeElement.value = '';
  }
  removeSelectedFile(index) {
    // Delete the item from fileNames list
    this.listOfFiles.splice(index, 1);
    // delete file from FileList
    this.fileList.splice(index, 1);
  }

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
  getFormData2 = object => Object.keys(object).reduce((formData, key) => {
    if (object[key] != null) {
      formData.append(key, object[key]);
    }
    return formData;
  }, new FormData());
  validador(formulario) {
    const propOwn = Object.getOwnPropertyNames(formulario.value);
    let valido = formulario.valid;
    let contadorInvalidos = 0;
    if (!valido) {
      for (var prop in formulario.value) {
        if (formulario.value[prop] == '' && formulario.value[prop] == 'VALID') {
        } else {
          if (formulario.controls[prop].status != 'VALID') {
            contadorInvalidos++;
          }
        }
      }
    }
    if (contadorInvalidos == 0) {
      valido = true;
    } else {
      valido = false;
    }
    return valido;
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
  Submit(step, event): void {
    this.splash.show();
    event.preventDefault();
    var filter_form = null;
    var valido = false
    if (step == 1) {
      filter_form = this.filterForm.value;
      valido = this.filterForm.valid;
      this.getErrosForm(this.filterForm.controls, this.camposLabel);
      valido = this.validador(this.filterForm);
      this.step_actual = 1;
      this.step1_completed = true;
    
    }
    if (step == 2) {
      this.filterForm_step2.patchValue({ id: this.id });
      filter_form = this.filterForm_step2.value;
      this.getErrosForm(this.filterForm_step2.controls, this.camposLabel2);
      valido = this.validador(this.filterForm_step2);
      this.step_actual = 2;
      this.step2_completed = true;
    
     
    }
    if (step == 3) {
      this.filterForm_step3.patchValue({ id: this.id });
      filter_form = this.filterForm_step3.value;
      let contadorInvalidos = 0;
      this.getErrosForm(this.filterForm_step3.controls, this.camposLabel3);
      valido = this.validador(this.filterForm_step3);
      this.step_actual = 3;
      this.step3_completed = true;
      
    }
    if (step == 4) {
      this.filterForm_step4.patchValue({ id: this.id });
      filter_form = this.filterForm_step4.value;
      this.getErrosForm(this.filterForm_step4.controls, this.camposLabel4);
      valido = this.validador(this.filterForm_step4);
      this.step_actual = 4;
      this.step4_completed = true;
      if (this._token.get().role == 4) {
        valido = true;
      }
    }
    this.submitted = true;
    if (valido) {
      this.validateAll(filter_form).then((arrayValidated) => {
        var json_arr = JSON.stringify(arrayValidated);
        const formData = new FormData();
        this._campoDinamico.uploadDataRefrendoHistorico(this.getFormData(arrayValidated)).pipe()
          .subscribe(
            result => {
              this.id = result;
              console.log(this.id);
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
               //   this.validarIngreso();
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
        html: '<ul style="font-size: 11px;color: indianred;font-family: monospace;margin: 0;">' + this.mensaje + '</ul>',
        icon: 'warning',
        confirmButtonText: 'Ok'
      });

    }
  }
  getErrosForm(form, camposLabel) {

  }
  validarIngreso() {
    const formData = new FormData();
    var folio = this.activatedRoute.snapshot['_routerState']._root.children[0].children[0].value.params.folio;
    formData.append("folio", folio);
    this._campoDinamico.validarIngresoRefrendo(formData).subscribe(
      (res: any) => {
        this.step1_completed = (res['step_uno'] == 1) ? true : false;
        this.step2_completed = (res['step_dos'] == 1) ? true : false;
        this.step3_completed = (res['step_tres'] == 1) ? true : false;
        this.step4_completed = (res['step_cuatro'] == 1) ? true : false;
        if (res['step_uno'] == 1 && res['step_dos'] == 1 && res['step_tres'] == 1 && res['step_cuatro'] == 1) {
          this.formCompleted = true;
        }
        this.extandex(res['step_actual']);
      },
      error => {
      }
    );
  }
  validateAll(filter_form) {
    return new Promise((resolve, reject) => {
      let allValues = filter_form
      Object.keys(filter_form).forEach((key, index) => {
        if (this.imageContainer[key]) {
          allValues[key] = null;
          delete allValues[key];
        }
        if (Object.keys(allValues).length > 0) {
          resolve(allValues)
        } else {
          resolve(true)
        }
      });
    })
  }


  emitirDialog(row) {
    console.log(atob(this.folio));
    this.dialogRef = this._matDialog.open(EmitirRefrendoHistoricoComponent, {
        panelClass: 'emitir-form-dialog',
        width:'50%',
        disableClose:true,
        data: {
            action: 'new',
            data: atob(this.id),
            num_licencia :this.id
        }
    });
    this.dialogRef.afterClosed()
        .subscribe((response: FormGroup) => {
         
    });
  }

}

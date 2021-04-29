import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MunicipioService } from 'app/services/administrador/municipios/municipio.service';
import { FileUploadService } from 'app/services/administrador/municipios/file-upload.service';
import { MunicipioModel } from '../../../../models/administrador/municipio.models';
import { LocalStorageService } from '@shared/services/storage.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-municipio-form',
  templateUrl: './municipio-form.component.html',
  styleUrls: ['./municipio-form.component.scss']
})
export class MunicipioFormComponent implements OnInit {

  constructor(  
    private _formBuilder: FormBuilder,
    private municipioService:MunicipioService,
    private uploadFileService: FileUploadService,
    private _store:LocalStorageService) { 
      this.dialogTitle     = 'Editar Municipio';
      
    }
      user:any;
      municipio :MunicipioModel;
      action: string;
      imagenSubir: File;
      imagenSubirFirma: File;
      municipioForm: FormGroup;
      dialogTitle: string;
      list = [];

  ngOnInit(): void {

    this.user = this._store.get('usr');
    this.user 
    this.getMunicipio(); 
    this.municipioForm = this._formBuilder.group({
      nombre         :['',Validators.required],
      area_encargada :['',Validators.required],
      director       :['',Validators.required],
      direccion      :['',Validators.required],
      telefono       :['',Validators.required],
      dias_solventar :['',Validators.required],
      ficha_tramite  :['',Validators.required],
      licencias_enlinea  :['',Validators.required],
    })

  }  
  actualizarMunicipio(){
    this.municipioService.actualizarMunicipio(this.municipioForm.value)
    .subscribe(resp=>{   
      Swal.fire({
        title: '¡Éxito!',
        text: '¡Actualizado correctamente!',
        icon: 'success',
        confirmButtonText: 'Ok'
    });
    })
  }

  uploadFile(file:File){
     this.imagenSubir = file;
     this.uploadFileService.actualizarImagen(this.imagenSubir,this.list['id'])
     .then();
  }
  uploadFileFirma(file:File){
    console.log(file);
     this.imagenSubirFirma = file;
     this.uploadFileService.actualizarImagenFirma(this.imagenSubirFirma,this.list['id'])
     .then();
  }
  getMunicipio(): void {
    let request = this.municipioService.getMunicipio();
    request.subscribe((res: any) => {
      console.log(res);
      this.list          = res.data;
      this.municipioForm = this._formBuilder.group({
        nombre          :[{value:this.list['nombre'],disabled:true},Validators.required],
        area_encargada  :[ this.list['area_encargada'],Validators.required],
        director        :[ this.list['director'],Validators.required],
        direccion       :[ this.list['direccion'],Validators.required],
        telefono        :[ this.list['telefono'],Validators.required],
        id              :[ this.list['id'],Validators.required],
        dias_solventar  :[ this.list['dias_solventar'],Validators.required],
        ficha_tramite   :[ this.list['ficha_tramite'],Validators.required],
        licencias_enlinea   :[ this.list['emitir_licencia'],Validators.required],
      })
    },
    error => {
    });
  }  

}

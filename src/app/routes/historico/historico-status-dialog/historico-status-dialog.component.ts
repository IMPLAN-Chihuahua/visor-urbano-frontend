import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { LicenciaStatusDialogComponent } from 'app/routes/licencias-emitidas-giro/licencia-status-dialog/licencia-status-dialog.component';
import { LicenciaStatusService } from 'app/services/licencia/licencia-status.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-historico-status-dialog',
  templateUrl: './historico-status-dialog.component.html',
  styleUrls: ['./historico-status-dialog.component.scss']
})
export class HistoricoStatusDialogComponent implements OnInit {

  errors = [];
    btnCss = {
        "background-color": "#70CE68",
        color: "white",
        "margin-right": "39px"
    };
    btnCssCancel = {
        "background-color": "red",
        color: "white",
    };
  submitted = false;
  constructor(private formBuilder: FormBuilder,
              public dialog: MatDialog,
              public matDialogRef: MatDialogRef<LicenciaStatusDialogComponent>,
              private licenciaService:LicenciaStatusService,
              @Inject(MAT_DIALOG_DATA) private _data: any) { }
 
  checkoutForm: FormGroup;
  fileStatus:any = null;
  
  motivo:any;
  status:any ;
  file:any;
  fileDescarga:any;
  id_municipio;

  ngOnInit(): void {
    this.motivo = this._data.id['motivo'];
    this.status = this._data.id['status_licencia'];
    this.id_municipio = this._data.id['id_municipio'];
    this.fileDescarga = this._data.id['archivo_motivo'];
    
    this.checkoutForm = this.formBuilder.group({
      status:'',
      motivo:  [null,Validators.required],
      file: '',
      id_municipio: ''


    }); 
  }

  InputChange(e){
    this.fileStatus = e.target.files[0];
  
   
  }
    get f() { return this.checkoutForm.controls; }
    
    onSubmit() {
      console.log(this.fileStatus);

      this.checkoutForm.patchValue({
        file:  this.fileStatus ,
        id_municipio:  this.id_municipio 

      });
     
      this.submitted = true;  
      if (this.checkoutForm.invalid) {
         return;
      }
      this.licenciaService.updateStatusHistorico(this.checkoutForm.value,this._data.id['id']).subscribe(
          resp=>{  
             
        Swal.fire({
            title: '¡Éxito!',
            text: 'Guardado correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
        this.matDialogRef.close()
      })           
  }
  onReset() {
        this.submitted = false;
        this.checkoutForm.reset();
  }
  updateStatus(){ 
    this.matDialogRef.close()
  }
}

import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup ,Validators} from '@angular/forms';
import {MatDialog, MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import {LicenciaStatusService} from '../../../services/licencia/licencia-status.service'
import Swal from 'sweetalert2';
import { HistoricoLicenciaService } from 'app/services/historico/historico-licencia.service';
@Component({
  selector: 'app-licencia-status-dialog',
  templateUrl: './licencia-status-dialog.component.html',
  styleUrls: ['./licencia-status-dialog.component.scss']
})
export class LicenciaStatusDialogComponent implements OnInit {
    errors = [];
    motivo;
    fileDescarga;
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
              private _historicoLicencia: HistoricoLicenciaService,
              public matDialogRef: MatDialogRef<LicenciaStatusDialogComponent>,
              private licenciaService:LicenciaStatusService,
              @Inject(MAT_DIALOG_DATA) private _data: any) { }
 
  checkoutForm: FormGroup;
  fileStatus:any = null;
  ngOnInit(): void {
    console.log(this._data);
    this.checkoutForm = this.formBuilder.group({
      status:'',
      motivo:  [null,Validators.required],
      file: ''
    }); 
  }

  InputChange(e){
    this.fileStatus = e.target.files[0];
    return;
  }
    get f() { return this.checkoutForm.controls; }
    onSubmit() {
      
      this.checkoutForm.patchValue({
        file:  this.fileStatus 
      });
      console.log(this.checkoutForm.value);
      this.submitted = true;  
      if (this.checkoutForm.invalid) {
         return;
      }
      this.licenciaService.updateStatus(this.checkoutForm.value,this._data.id).subscribe(
          resp=>{
            if(this.checkoutForm.value['status']=='Baja'){
              this.bajaLicencia(this._data.id['id']);
            }
            
             
        Swal.fire({
            title: '¡Éxito!',
            text: 'Guardado correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
        this.matDialogRef.close()
      })           
  }

  async bajaLicencia(id) {
    let text = '';
    this._historicoLicencia.bajaLicencia(id, { motivo: text }).subscribe(
      (r: any) => {
     
        
      }, e => {
      
       
      });

  return false;

  
}
  onReset() {
        this.submitted = false;
        this.checkoutForm.reset();
  }
  updateStatus(){ 
    this.matDialogRef.close()
  }
}
import { HttpErrorResponse, HttpEventType } from '@angular/common/http';
import { Component, Inject, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Role } from 'app/models/administrador/role';
import { HistoricoLicenciaService } from 'app/services/historico/historico-licencia.service';
import { of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-historico-dialog',
  templateUrl: './historico-dialog.component.html',
  styleUrls: ['./historico-dialog.component.scss']
})
export class HistoricoDialogComponent implements OnInit {
  public capaForm: FormGroup;
  public roleForm   :FormGroup;
  public modelRole  :Role = new Role(); 
  btnCss = {
    'background-color': '#70CE68',
     'color': 'white' 
  };
  btnCssCancel = {
    'background-color': 'red',
     'color': 'white' 
  };
  
  constructor(public matDialogRef: MatDialogRef<HistoricoDialogComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: any,
    private fb         : FormBuilder,
    private _historicoLicencia: HistoricoLicenciaService) { }
  ngOnInit(): void {
    this.roleForm = this.fb.group({
      fileExcel         :['',Validators.required],     
    })
  }

  fileChangeEvent(event, keyName): void {
  
      var numero_files = event.target.files.length;
      this.uploadFile(event.target.files[0], keyName)
            
  }

  uploadFile(file, argument) {
  
    const formData = new FormData();
    formData.append("file", file);
    this._historicoLicencia.upload(formData, argument).pipe(
      map(event => {
        switch (event.type) {
          case HttpEventType.Sent:
            break;
          case HttpEventType.ResponseHeader:
            break;       
          case HttpEventType.Response:   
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
}
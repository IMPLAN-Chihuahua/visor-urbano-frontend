import { Component, Inject, OnInit } from '@angular/core';

import { FormBuilder, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UserAdmin } from '../../../../models/administrador/useradmin';

@Component({
  templateUrl: './dialog-user.component.html',
  styleUrls: ['./dialog-user.component.scss']
})
export class DialogUserComponent implements OnInit {
  btnCss = {
    'background-color': '#70CE68',
     'color': 'white' 
  };


  constructor(
    public matDialogRef: MatDialogRef<DialogUserComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: any,
    private _formBuilder: FormBuilder
  ) {
    this.action = _data.action;

        if ( this.action === 'edit' )
        {
            this.dialogTitle = 'Editar usuario';
            this.user = _data.user;
        }
        else
        {
            this.dialogTitle = 'Crear usuario';
            this.user = new UserAdmin({});
        }

        this.userForm = this.createuserForm();
   }
   user :UserAdmin;
  action: string;
  userForm: FormGroup;
  dialogTitle: string;

  ngOnInit(): void {

  }
  createuserForm(): FormGroup
  {
      return this._formBuilder.group({
          id      : [this.user.id],
          name    : [this.user.name],
          apellido_p: [this.user.apellido_p],
          apellido_m  : [this.user.apellido_m],
          celular: [this.user.celular],
          email : [this.user.email],
          rfc: [this.user.rfc],
          curp   : [this.user.curp],
          password   : [this.user.password],
      });
  }

}

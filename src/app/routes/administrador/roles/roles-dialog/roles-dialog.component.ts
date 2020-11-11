import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Role } from '../../../../models/administrador/role';

@Component({
  templateUrl: './roles-dialog.component.html',
  styleUrls: ['./roles-dialog.component.scss']
})
export class RolesDialogComponent implements OnInit {

  constructor(
    public matDialogRef: MatDialogRef<RolesDialogComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: any,
    private _formBuilder: FormBuilder
  ) {
    this.action = _data.action;

    if (this.action === 'edit') {
      this.dialogTitle = 'Editar Rol';
      this.role = _data.role;
    }
    else {
      this.dialogTitle = 'Crear Rol';
      this.role = new Role({});
    }
   // console.log(this.role);

    this.roleForm = this.createuserForm();
  }
  role: Role;
  action: string;
  dialogTitle: string;
  roleForm: FormGroup;

  ngOnInit(): void {
  }

  createuserForm(): FormGroup {
    return this._formBuilder.group({
      id: [this.role.id],
      name: [this.role.name],
      descripcion: [this.role.descripcion]
    });
  }



}

import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { RolesService } from 'app/services/administrador/roles/roles.service';
import { Role } from '../../../../models/administrador/role';
import Swal from 'sweetalert2';

@Component({
  templateUrl: './roles-dialog.component.html',
  styleUrls: ['./roles-dialog.component.scss']
})
export class RolesDialogComponent implements OnInit {
  role: Role;
  action: string;
  dialogTitle: string;
  roleForm: FormGroup;
  id:number;
  name:string;
  desc:string
  constructor(
    public matDialogRef: MatDialogRef<RolesDialogComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: any,
    private fb: FormBuilder,
    private roleService:RolesService,
  ) {

    this.action = _data.action;
  
  }
 
 
  saveRole(){
   
    if(this.action=='edit'){
      
      this.roleService.storeRoles(this.roleForm.value)
        .subscribe(resp=>{   
        Swal.fire({
            title: 'Exito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
      })

    }else{

      this.roleService.storeRoles(this.roleForm.value)
      .subscribe(resp=>{   
        Swal.fire({
            title: 'Exito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
      })

    }
  
  }
  ngOnInit(): void {
    if(this._data.action=='new'){
      this.id = null;
      this.name='';
      this.desc='';
    }else{
      this.id=this._data.role.id
      this.name=this._data.role.nombre
      this.desc=this._data.role.descripcion    
    }
   this.roleForm=  this.fb.group({
      id : [ this.id],
      nombre : [ this.name,Validators.required],
      descripcion : [ this.desc,Validators.required]
    });
  }
  getRole(data:any): void {
    this.roleForm = this.fb.group({
      nombre   :[ data.name,Validators.required],
      director :[ '1',Validators.required],
      id       :[ '2',Validators.required],
    })
  } 

}
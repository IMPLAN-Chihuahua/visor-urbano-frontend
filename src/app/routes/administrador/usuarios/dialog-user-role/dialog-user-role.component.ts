import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UserroleService } from 'app/services/administrador/usuarios/userrole.service';
import {MatListOption} from '@angular/material/list';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-dialog-user-role',
  templateUrl: './dialog-user-role.component.html',
  styleUrls: ['./dialog-user-role.component.scss']
})
export class DialogUserRoleComponent implements OnInit {

  constructor( private _role:UserroleService,
    public matDialogRef: MatDialogRef<DialogUserRoleComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: any) {
    
  }
  public dialogTitle:string;
  updateUser=false;
  list = [];
  total = 0;
  isLoading = true;
  page = 0;
  editId=0;
  query = {
    order: 'desc',
    page: 0,
  };
  data = { };
  
  dialogRef;
  ngOnInit(): void {
    this.getData();
  }

  selectedItem(evento,id,idr) {
    console.log(evento.checked,id);
    if(evento.checked){
     
      
      this._role.setRole(id,this._data.user.id)
      .subscribe(resp=>{   
        Swal.fire({
            title: 'Exito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
      })
      
    }else{
     
        this._role.delRole(idr)
        .subscribe(resp=>{   
          Swal.fire({
              title: 'Exito!',
              text: 'Eliminado Correctamente!',
              icon: 'error',
              confirmButtonText: 'Ok'
          });
        })
        
    }
    return false;
    /*
   
    */

  }
 getData() {
    this.isLoading = true;
    this._role.getRoles(this.page,this._data.user.id).subscribe(
      (res: any) => {
        console.log(res);
        this.total =res.total;
        this.list = res.data;
        this.isLoading = false;
      },
      error => {
        this.isLoading = false;
        console.log(error);
      }
    );
  }
}

import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UserroleService } from 'app/services/administrador/usuarios/userrole.service';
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
  dialogRef;
  ngOnInit(): void {
    this.getData();
  }

  setRole(data,role_id){
    console.log(role_id);
    console.log(this._data.user.id);
  }
 getData() {
    this.isLoading = true;
    this._role.getRoles(this.page).subscribe(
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

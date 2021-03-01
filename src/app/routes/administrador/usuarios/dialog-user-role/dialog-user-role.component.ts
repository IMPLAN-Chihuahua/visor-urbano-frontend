import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UserroleService } from 'app/services/administrador/usuarios/userrole.service';
import Swal from 'sweetalert2';
import { DOCUMENT } from '@angular/common';


@Component({
  selector: 'app-dialog-user-role',
  templateUrl: './dialog-user-role.component.html',
  styleUrls: ['./dialog-user-role.component.scss']
})
export class DialogUserRoleComponent implements OnInit {
 titulo = {
    'background-color': '#70CE68',
     'color': 'white' 
  };

  constructor( private _role:UserroleService,
    public matDialogRef: MatDialogRef<DialogUserRoleComponent>,
    @Inject(DOCUMENT) private _document: Document,
    @Inject(MAT_DIALOG_DATA) private _data: any) {    
  }
  public dialogTitle:string;
  favoriteSeason: string;
  updateUser=false;
  list = [];
  list_subrole = [];
  roles_id =[];
  total = 0;
  isLoading = true;
  page = 0;
  editId=0;
  selected=-1;
  subSelected=12;
  query = {
    order: 'desc',
    page: 0,
  };
  data = { };
  panelOpenState = false;
  public checkboxModel = [];
  dialogRef;
  
  ngOnInit(): void {
    this.getData(); 
    this.getSubroles();   
  }

  selectedItem(evento,id,idr,i) {
 
    if(evento.checked){
      this._role.setRole(id,this._data.user)
      .subscribe(resp=>{   
        Swal.fire({
            title: '¡Éxito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
          }).then((result) => {
            // Read more about isConfirmed, isDenied below 
            if (result.isConfirmed) {
            //  this._document.defaultView.location.reload();
            
            this.matDialogRef.close('!');
            }
        });
          
      })
     
    }else{
        this._role.delRole(idr)
        .subscribe(resp=>{   
          Swal.fire({
              title: '¡Éxito!',
              text: 'Eliminado Correctamente!',
              icon: 'error',
              confirmButtonText: 'Ok'
          });
        })

    }
    return false;
  }
  
  selectedSubrole(evento,id) {
    if(evento.checked){
      this._role.setSubRole(id)
      .subscribe(resp=>{   
        Swal.fire({
            title: '¡Éxito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
      })

    }else{
        this._role.delSubRole()
        .subscribe(resp=>{   
          Swal.fire({
              title: '¡Éxito!',
              text: 'Eliminado Correctamente!',
              icon: 'error',
              confirmButtonText: 'Ok'
          });
        })

    }
    return false;
  }
  
  getData() {
    this.isLoading = true;
    this._role.getRoles(this.page).subscribe(
      (res: any) => {
        this.total =res.total;
        this.list = res.data;
        this.list =  this.list.filter(role => role.name != 'admin');
        this.roles_id= this._data.user.roles;

        if (Array.isArray( this.roles_id) &&  this.roles_id.length) {
          this.roles_id.forEach(element => {
            this.selected = element.id-1;
            if(element.id > 5){
              this.selected = element.id-2;
            }
        });
        }else{
          this.roles_id.forEach(element => {
            this.selected = element.id;
        });
        }
        console.log( this.selected)
        this.isLoading = false;
      },
      error => {
        this.isLoading = false;
        console.log(error);
      }
    );
  }
  
  getSubroles() {
    this._role.getSubroles(this.page).subscribe(
      (res: any) => {
        
        this.list_subrole = res.data['data'];
        this.list_subrole.forEach(element => {
          console.log(element.id);
          if(element.id){
            console.log(element.id);
              this.subSelected = element.id;
          }
    });
        /*
        this.total =res.total;
       
        this.isLoading = false;*/
      },
      error => {
        this.isLoading = false;
        console.log(error);
      }
    );
  }
}
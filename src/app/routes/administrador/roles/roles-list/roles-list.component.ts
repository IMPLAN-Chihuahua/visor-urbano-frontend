import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { MtxGridColumn } from '@ng-matero/extensions';
import { RequisitosService } from 'app/services/administrador/requisitos/requisitos.service';
import { RolesService } from '../../../../services/administrador/roles/roles.service';
import { RolesDialogComponent } from '../roles-dialog/roles-dialog.component';

@Component({
  selector: 'app-roles-list',
  templateUrl: './roles-list.component.html',
  styleUrls: ['./roles-list.component.scss']
})
export class RolesListComponent implements OnInit {
  columns: MtxGridColumn[] = [];
 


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
  roleForm: FormGroup;
  dialogRef;
  constructor( private _matDialog: MatDialog, 
              private _roles: RolesService,
              private _formBuilder: FormBuilder) { }

  ngOnInit(): void {
    this.columns = [
      {
        header: 'Nombre rol',
        field: 'nombre',
      },
      { header: 'Descripción', field: 'descripcion', },
      {
        header: 'Acciones',
        field: 'acciones',
        type: 'button',
        buttons: [
          { type: 'icon',tooltip:'Editar', color: 'primary', text: 'Editar', icon: 'create' , click:(data)=>this.editRole(data)},
        //  { type: 'icon',tooltip:'Dar de baja', color: 'warn', text: 'Baja', icon: 'delete' }
        ],
      } 
    ];
    this.getData();
  }

  getNextPage(e: PageEvent) {
    console.log(e);
    this.page = e.pageIndex + 1;
    this.query.page = e.pageIndex;
    this.getData();
  }

  getData() {
    this.isLoading = true;
    this._roles.getRoles(this.page).subscribe(
      (res: any) => {
        console.log(res.data['data']);
        this.total =res.total;
        this.list =res.data['data'];
        this.isLoading = false;
      },
      error => {
        this.isLoading = false;
        console.log(error);
      }
    );
  }

  editRole(requisito): void
  {  
     
      this.dialogRef = this._matDialog.open(RolesDialogComponent, {
          panelClass: 'role-form-dialog',
          data      : {
            requisito,
            action: 'edit'
          }
      });
      this.dialogRef.afterClosed()
          .subscribe((response: FormGroup) => {
          });
  }

}

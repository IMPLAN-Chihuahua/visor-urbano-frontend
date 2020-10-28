import { Component, OnInit,ViewEncapsulation } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Page } from '../../../models/datatable/page';

import { MtxGridColumn } from '@ng-matero/extensions';
import { PageEvent } from '@angular/material/paginator';
import { UseradminService } from '../../../services/administrador/usuarios/useradmin.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogUserComponent } from './dialog-user/dialog-user.component';
import { FormGroup } from '@angular/forms';
import { fuseAnimations } from '@fuse/animations';

@Component({
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations   : fuseAnimations
})
export class UsuariosComponent implements OnInit {
  columns: MtxGridColumn[] = [
    {
      header: 'Nombre',
      field: 'Nombre',
      width:'500px',
      formatter: (data: any) => `<a href="${data.html_url}" target="_blank">${data.name} ${data.apellido_p ?? ''} ${data.apellido_m ?? ''}</a>`
    },
    { header: 'Email', field: 'email',  width:'250px'},
    { header: 'Rol',  width:'200px', field: 'roles1', formatter:(data:any)=>` ${data.roles.length>0 ? data.roles[0].name : 'ciudadano'} ` },
    {
      header: 'Acciones',
      field: 'acciones',
      type: 'button',
      width:'200px',
      buttons: [
        { type: 'icon',tooltip:'Editar', color: 'primary', text: 'Editar', icon: 'create' , },
      //  { type: 'icon',tooltip:'Dar de baja', color: 'warn', text: 'Baja', icon: 'delete' }
      ],
    }
    
  ];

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
  constructor(
    private _user:UseradminService,
    private _matDialog: MatDialog
    ) { }

  ngOnInit(): void {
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
    this._user.getUsers(this.page).subscribe(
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

  newContact(): void
  {
      this.dialogRef = this._matDialog.open(DialogUserComponent, {
          panelClass: 'contact-form-dialog',
          data      : {
              action: 'new'
          }
      });

      this.dialogRef.afterClosed()
          .subscribe((response: FormGroup) => {

          });
  }

  setPage(pageInfo) {
    console.log(pageInfo);

  }
}

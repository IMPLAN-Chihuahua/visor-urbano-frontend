import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MtxGridColumn } from '@ng-matero/extensions';

@Component({
  selector: 'app-requisitos-list',
  templateUrl: './requisitos-list.component.html',
  styleUrls: ['./requisitos-list.component.scss']
})
export class RequisitosListComponent implements OnInit {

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
        { type: 'icon',tooltip:'Editar', color: 'primary', text: 'Editar', icon: 'create' ,  },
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
    private _matDialog: MatDialog
    ) { }

  ngOnInit(): void {
  }

}

import { Component, OnInit } from '@angular/core';
import { GiroService } from '../../../../services/administrador/giros/giro.service';
import { MtxGridColumn } from '@ng-matero/extensions';
@Component({
  templateUrl: './giro-list.component.html',
  styleUrls: ['./giro-list.component.scss']
})
export class GiroListComponent implements OnInit {

  columns: MtxGridColumn[] = [
    {
      header: 'Codigo',
      field: 'codigo',
      width:'300px',
    },
    { header: 'SCIAN', field: 'SCIAN',  width:'250px'},
      {
      header: 'Acciones',
      field: 'acciones',
      type: 'button',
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
  date: Date;
  settings: any;
  public items: GiroService[] = [];

  constructor(private giroService: GiroService) {
    this.date = new Date(); 
  }
  ngOnInit(): void {
     this.getAll();
  }
  getAll(): void {
    this.isLoading = true;
    let request = this.giroService.getAll();
    request.subscribe((res: any) => {
      console.log(res);
      this.total =res.total;
      this.list = res.data;
      this.isLoading = false;
    },
    error => {
      this.isLoading = false;
      console.log(error);
 });
}

  
}

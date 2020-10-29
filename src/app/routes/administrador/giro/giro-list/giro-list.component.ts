import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { GiroService } from '../../../../services/administrador/giros/giro.service';
import { MtxGridColumn } from '@ng-matero/extensions';
import { PageEvent } from '@angular/material/paginator';
@Component({
  templateUrl: './giro-list.component.html',
  styleUrls: ['./giro-list.component.scss']
})
export class GiroListComponent implements OnInit {
  @ViewChild('statusTpl', { static: true }) statusTpl: TemplateRef<any>;
  columns: MtxGridColumn[] = [];

/*
  columns: MtxGridColumn[] = [
    {
      header: 'Codigo',
      field: 'codigo',
      width:'300px',
    },
    { header: 'SCIAN', field: 'SCIAN',  width:'250px'},
    { header: 'Status', field: 'status', cellTemplate: this.statusTpl },
  ];*/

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

    this.columns = [
      { header: 'Codigo', field: 'codigo' },
      { header: 'SCIAN', field: 'SCIAN' },
      { header: 'Status', field: 'status', cellTemplate: this.statusTpl },
    ];
    this.getAll();
  }
  getNextPage(e: PageEvent) {
    this.page = e.pageIndex + 1;
    this.query.page = e.pageIndex;
    this.getAll();
  }
  newContact(): void
  {
     
  }

  onStatus(id_giro: number,id_municipio: number,encendido: number) {
    
       if(encendido==null){
          this.giroService.apagarGiro(id_giro,id_municipio).subscribe((res) => {
          });  
       }else{
          this.giroService.encenderGiro(encendido).subscribe((res) => {
          });
       }
       /**/
  }
  
  getAll(): void {
    this.isLoading = true;
    let request = this.giroService.getAll(this.page);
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

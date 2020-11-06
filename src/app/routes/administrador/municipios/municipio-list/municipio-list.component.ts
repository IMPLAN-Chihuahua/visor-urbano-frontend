import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { MunicipioService } from '../../../../services/administrador/municipios/municipio.service';
import { MtxGridColumn } from '@ng-matero/extensions';
import { PageEvent } from '@angular/material/paginator';

@Component({
  templateUrl: './municipio-list.component.html',
  styleUrls: ['./municipio-list.component.scss']
})
export class MunicipioListComponent implements OnInit {

  @ViewChild('statusTpl', { static: true }) statusTpl: TemplateRef<any>;
  columns: MtxGridColumn[] = [];


  list = [];
  total = 0;
  isLoading = true;
  page = 0;
  editId=0;
  query = {
    order: 'desc',
    page: 0,
    filter:''
  };


  date: Date;
  settings: any;

  public items: MunicipioService[] = [];
  constructor(private municipioService: MunicipioService) {
    this.date = new Date(); 
  }
  ngOnInit(): void {

    this.columns = [
      { header: 'Nombre', field: 'nombre', sortable: true},
      { header: 'Director', field: 'director', sortable: true  },
      { header: 'Editar', field: 'edit', cellTemplate: this.statusTpl },
    ];
    this.getAll();
  }
  getNextPage(e: PageEvent) {
    this.page = e.pageIndex + 1;
    this.query.page = e.pageIndex;
    this.getAll();
  }

  applyFilter(e: any){
      this.query.filter = e;
      this.getAll();
  }


  sort(e: any) {
    this.query.order = e;
    this.getAll();
  }
  onStatus(id_giro: number,id_municipio: number,encendido: number) {
  
  }
  
  
  getAll(): void {
    this.isLoading = true;
  
    let request = this.municipioService.getAll(this.page,this.query);
    request.subscribe((res: any) => {
      this.total =res.total;
      this.list = res.data;
      this.isLoading = false;
    },
    error => {
      this.isLoading = false;
     
 });
 
}  

}

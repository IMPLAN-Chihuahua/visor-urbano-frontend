
import { Component, OnInit, TemplateRef, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { MtxGridColumn } from "@ng-matero/extensions";
import { RolesService } from "app/services/administrador/roles/roles.service";
import { PageEvent } from "@angular/material/paginator";

import { TokenService } from '@core/authentication/token.service';

import { environment } from '@env/environment';
import { EstatusLicenciaService } from "../../../services/estatus-licencia/estatus-licencia.service";
import { fuseAnimations } from "@fuse/animations";

@Component({
  selector: 'app-status-licencia',
  templateUrl: './status-licencia.component.html',
  styleUrls: ['./status-licencia.component.scss'],
  animations: fuseAnimations
})
export class StatusLicenciaComponent implements OnInit {

  
  columns: MtxGridColumn[] = [];


  @ViewChild("statusTpl", { static: true }) statusTpl: TemplateRef<any>;
  

  role;
  tabs = 1;
  filtro = '';
  list = [];
  total = 0;
  isLoading = true;
  page = 0;
  editId = 0;
  listPrev = [];
  totalPrev = 0;
  isLoadingPrev = true;;
  query = {
      order: "desc",
      page: 0,
  };
  queryPrev = {
      order: "desc",
      page: 0,
  };
  dialogRef;

  constructor(
      private _matDialog: MatDialog,
      private _listado: EstatusLicenciaService,
      private _formBuilder: FormBuilder,
      private _token: TokenService,
  ) {
     
  }

  ngOnInit(): void {
    this.getData();
    const MESES = [
      "Enero",
      "Febrero",
      "Marzo",
      "Abril",
      "Mayo",
      "Junio",
      "Julio",
      "Agosto",
      "Septiembre",
      "Octubre",
      "Noviembre",
      "Diciembre",
  ];
    this.columns = [
      {
        header :'Folio',
        field  :'folio',
      },
      { header :'Codigo',
        field  : 'codigo'
      },
      { header :'Colonia',
        field  : 'colonia'
      },
      { header :'SCIAN',
        field  : 'descripcion'
      },
      { header :'Municipio',
      field  : 'municipio'
       },
       {
        header: "Fecha de ingreso",
        field: "fecha_inicio_tramite",
        formatter: (item) => {
            const f = new Date(item.fecha_inicio_tramite);
            return `${f.getDate()} de ${MESES[f.getMonth()]} de ${f.getFullYear()}`
        }
    },
    {
      header: "Estatus",
      field: "status",
      formatter: item => this.getStatus(item)
  },
  {
    header: "Acciones",
    pinned: "right",
    field: "Acciones",
    cellTemplate: this.statusTpl,
},
    ];

   
  }
  btoaf(f) {
      return btoa(f);
  }


  getNextPage(e: PageEvent) {
     
          this.getData();
   
  }

  getStatus(item) {
      console.log(item)
      if (this.role == 2) {
          if (item.aprobado_directo == 1) {
              return '<li class="text-success">Aprobado</li>'
          } else if (item.enviado_revisores == 1) {
              return '<li class="text-warning">En revision</li>';
          } else {
              return '<li class="text-default">Nuevo</li>';
          }
      } else {
          switch (item.status_actual) {

              case 1:
                  return '<li class="text-success">Aprobado</li>';
                  break;
              case 2:
                  return '<li class="text-danger">Desechado</li>';
                  break;
              case 3:
                  return '<li class="text-warning">Prevención</li>';
                  break;
              case 4:
                  return '<li class="text-warning">Aprobado por director</li>';
                  break;
              default:
                  return '<li class="text-default">Nuevo</li>';
                  break;
          }
      }
  }

  verLicencia(row) {
      window.open(`${environment.SERVER_ORIGIN}${row.pdf_licencia}`, '_blank')
  }
  verOrden(row) {
      window.open(`${environment.SERVER_ORIGIN}${row.orden_pago}`, '_blank')
  }
  getData(event = '') {
          this.filtro = event;
     
          this.isLoading = true;

          this._listado.getData().subscribe(
              (res: any) => {
              
                  this.total = res.total;
                  this.list = res.data;
                 console.log(this.list);
                  this.isLoading = false;
              },
              (error) => {
                  this.isLoading = false;
                  console.log(error);
              }
          );
      
  }
  getDataRev(event = '') {
      this.filtro = event;
      if (event == '' || event.length > 3) {
          this.isLoading = true;

        /*  this._listado.getDataDir(this.page, this.filtro).subscribe(
              (res: any) => {
                  console.log(res);
                  this.total = res.total;
                  this.list = res.data.data;
                  this.isLoading = false;
              },
              (error) => {
                  this.isLoading = false;
                  console.log(error);
              }
          );*/
      }
  }
  getDataSolv(event = '') {
      this.filtro = event;
      if (event == '' || event.length > 3) {
          this.isLoadingPrev = true;

       /*   this._listado.getDataSolv(this.page, this.filtro).subscribe(
              (res: any) => {
                  console.log(res);
                  this.totalPrev = res.total;
                  this.listPrev = res.data.data;
                  this.isLoadingPrev = false;
              },
              (error) => {
                  this.isLoadingPrev = false;
                  console.log(error);
              }
          );*/
      }
  }

  makeTable() {
    
     
              this.columns = [
                  {
                      header: "Folio",
                      field: "folio",
                      width: '100px'
                  },
                  {
                      header: "Direccion",
                      field: "calle",
                      formatter: (item) => {
                          return `${item.calle} col - ${item.colonia}`;
                      },
                  },
                  {
                      header: "Municipio",
                      field: "municipio",
                      // formatter: item => this.getStatus(item.status_actual)
                  },
                  {
                      header: "SCIAN",
                      field: "nombre_scian",
                  },
                  {
                      header: "Fecha de ingreso",
                      field: "fecha_inicio_tramite"
                  },

                  {
                      header: "Acciones",
                      pinned: "right",
                      field: "Acciones",
                      cellTemplate: this.statusTpl,
                  },
              ];     
      }
}

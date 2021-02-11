import { Component, OnInit, TemplateRef, ViewChild } from "@angular/core";
import { MtxGridColumn } from "@ng-matero/extensions";
import { PageEvent } from "@angular/material/paginator";
import { NotificacionesService} from "../notificaciones.service";
import { MatDialog } from "@angular/material/dialog";
import { NotificacionesDialogComponent } from '../notificaciones-dialog/notificaciones-dialog.component';


@Component({
  selector: 'notificaciones-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {

  columns: MtxGridColumn[] = [];
  datos: [];
  selectedRow;
  HighlightRow : Number;  


    list = [];
    total = 0;
    index = 0;

    isLoading = true;
    page = 0;
    editId = 0;
    query = {
        order: "desc",
        page: 0,
    };
    dialogRef;

    constructor(
        public _listado: NotificacionesService,
        public dialog: MatDialog,

    ) {}

    ngOnInit(): void {
        this.columns = [
            {
                header: "Folio",
                field: "folio",
                width: "120px",
            },
            {
                header: "Estatus",
                field:"estado",
                width: "150px",
                formatter: (data) => this.getEstado(data.estado), 
               
            },
            {
                header: "Mensaje",
                field: "mensaje",
            },
            {   
                width: "150px",
                header: "Fecha",
                field: "fecha",        
                
            },
         
        ];
        
        this.getData();
    };

 
   /* verNotificacion(index): void {

        const dialogRef = this.dialog.open(NotificacionesDialogComponent, {
        
        });
        this._listado.getData(this.page).subscribe(
            (res: any) => {

             this.datos = res.data.data;
             console.log( this.datos);

            });
        }*/
            
      

    
    getEstado(data) {
        switch (data) {

            case 1:
                return '<li class="text-success">Notificado</li>';
                break;
              case 2:
                return  '<li class="text-warning">Sin Notificar</li>';
                break;
              default:
                break;
        }
        
      }
   
    getNextPage(e: PageEvent) {
        this.page = e.pageIndex + 1;
        this.query.page = e.pageIndex;
        this.getData();
    }

    getData() {
        this.isLoading = true;
        this._listado.getData(this.page).subscribe(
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
        );
    }
}

import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { MtxGridColumn } from '@ng-matero/extensions';
import { RequisitosService } from '../../../../services/administrador/requisitos/requisitos.service';
import { RequisitosDialogComponent } from '../requisitos-dialog/requisitos-dialog.component';

@Component({
  selector: 'app-requisitos-list',
  templateUrl: './requisitos-list.component.html',
  styleUrls: ['./requisitos-list.component.scss']
})
export class RequisitosListComponent implements OnInit {

  columns: MtxGridColumn[] = [
    {
      header: 'Descripción',
      field: 'description',
    },
    { header: 'Fundamento', field: 'fundamento', },
    { header: 'Tipo campo',  field: 'type',formatter:(data)=>this.getType(data.type)},
    { header: 'Opciones',  field: 'opciones',formatter:(data)=>this.getOpciones(data.opciones), width:'250px'},
    { header: 'Condición',  field: 'condicion_visible'},
    { header: 'Requerido',   field: 'requerido'},
    { header: 'Paso',   field: 'step'},
    {
      header: 'Acciones',
      field: 'acciones',
      type: 'button',
      buttons: [
      { type: 'icon',tooltip:'Editar', color: 'primary', text: 'Editar', icon: 'create', click:(data)=>this.editRequisito(data) },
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
    private _matDialog: MatDialog,
    private _requisitos: RequisitosService
    ) { }

 
    ngOnInit(): void {
      this.getData();
    }

    getDisabled(data):boolean{
      if(data==0){
        return true;
      }return false;
    }
    getType(data){
      switch (data) {
        case 'file':
            return 'Archivo'
          break;
        case 'radio':
        return 'Opciones';
        break;  
      
        default:
          break;
      }
    }
    getOpciones(data){
      const arrayDeCadenas = data.split(',');
      if(arrayDeCadenas.length>1){
        let li='';
        for (var i=0; i < arrayDeCadenas.length; i++) {
           li+=`<li>${arrayDeCadenas[i]}</li>`;
        }
        return li;
      }else{
        return '';
      }
     
    }

  editRequisito(requisito): void{  
      this.dialogRef = this._matDialog.open(RequisitosDialogComponent, {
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

    getNextPage(e: PageEvent) {
      console.log(e);
      this.page = e.pageIndex + 1;
      this.query.page = e.pageIndex;
      this.getData();
    }
  
    getData() {
      this.isLoading = true;
      this._requisitos.getRequisitos(this.page).subscribe(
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
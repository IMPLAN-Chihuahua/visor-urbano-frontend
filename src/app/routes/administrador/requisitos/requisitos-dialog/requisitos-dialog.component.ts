import { Component, Inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MtxGridColumn } from '@ng-matero/extensions';
import { RequisitosService } from 'app/services/administrador/requisitos/requisitos.service';
import { Requisitos } from '../../../../models/administrador/requisito.models';
import Swal from 'sweetalert2';
import { fuseAnimations } from '@fuse/animations';
import { RolesDialogComponent } from '../../roles/roles-dialog/roles-dialog.component';

@Component({
  templateUrl: './requisitos-dialog.component.html',
  styleUrls: ['./requisitos-dialog.component.scss'],
  animations   : fuseAnimations
})
export class RequisitosDialogComponent implements OnInit {
  
  public modelRequsito :Requisitos = new Requisitos(); 
  public roleForm   :FormGroup;
  public action     :string;
  public dialogTitle:string;


  constructor(public matDialogRef: MatDialogRef<RequisitosDialogComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: any,
    private fb               : FormBuilder,
    private requisitoService :RequisitosService,
    private _matDialog:MatDialog){
      this.action = _data.action;
  }
  dialogRef;

  ngOnInit ():void{
          
    if(this._data.action == 'new'){

    }else{
  
      this.modelRequsito = this._data.requisito;
  
    }
  
    this.roleForm =  this.fb.group({
       id : [  this.modelRequsito.id,Validators.required],
       name : [  this.modelRequsito.name,Validators.required],
       opciones_desc : [  this.modelRequsito.opciones_desc,Validators.required],
       type :   [  this.modelRequsito.type,Validators.required],
       fundamento : [  this.modelRequsito.fundamento,Validators.required],
       opciones : this.fb.array([
       ]),
       description : [  this.modelRequsito.description,Validators.required],
       secuencia : [  this.modelRequsito.secuencia,Validators.required],
       requerido : [  this.modelRequsito.requerido,Validators.required],
       condicion_visible : [  this.modelRequsito.condicion_visible],
       campo_afectado : [  this.modelRequsito.campo_afectado],
       tipo_tramite : [  this.modelRequsito.tipo_tramite],
       step : [  this.modelRequsito.step,Validators.required],
       description_rec : [  this.modelRequsito.description_rec,Validators.required],
       check_dependencia : [ false ],
     });
  }

  get opciones() {
    return this.roleForm.get('opciones') as FormArray;
  }

  addOpcion() {
    this.opciones.push(this.fb.control(''));
  }
  removeOpcion(i) {
    this.opciones.removeAt(i);
  }

  
  saveRequisito(){
    if(this.action=='edit'){
      this.requisitoService.storeRequisitos(this.roleForm.value)
      .subscribe(resp=>{   
        Swal.fire({
            title: 'Exito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
      })
    }else{
      this.requisitoService.storeRequisitos(this.roleForm.value)
        .subscribe(resp=>{   
        Swal.fire({
            title: 'Exito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
      })
    }
  }

  newRole(): void
  {
 
    /*
    this.giroService.apagarGiro(id_giro,id_municipio).subscribe((res) => {
    });
     */

      this.dialogRef = this._matDialog.open(RolesDialogComponent, {
          panelClass: 'role-form-dialog',
          data      : {
            action: 'new',
            dialogTitle:"Agregar Rol"
          }
      });
      this.dialogRef.afterClosed()
          .subscribe((response: FormGroup) => {

          });
  }

}

  /*

  
 
  action: string;
  dialogTitle: string;
  roleForm: FormGroup;
  id:number;
  name:string;
  type:string;
  desc:string;
  fundamento :string;
  opciones :string;
  opciones_desc:string;
  description :string;
  secuencia :string;
  requerido :string;
  condicion_visible:string;
  campo_afectado:string;
  tipo_tramite:string;
  step :string;

  description_rec :string;
  constructor(
    private _matDialog: MatDialog,
    public matDialogRef: MatDialogRef<RequisitosDialogComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: any,
    private fb: FormBuilder,
    private requisitoService:RequisitosService,
    ) { 
      this.action = _data.action;
    }

  ngOnInit(): void {
    
    if(this._data.action=='new'){

      this.id = null;
      this.name='';
      this.type;
      this.fundamento;
      this.opciones;
      this.description;
      this.description;
      this.secuencia;
      this.requerido;
      this.condicion_visible;
      this.campo_afectado;
      this.tipo_tramite;
      this.step;
    
    }else{
    
    
      this.id=this._data.role.id
      this.name=this._data.role.name
      this.description=this._data.role.description  
      this.type=this._data.role.type  
      this.fundamento=this._data.role.fundamento  
      this.opciones=this._data.role.opciones  
      this.description_rec=this._data.role.description_rec  
      this.description=this._data.role.description  
      this.secuencia=this._data.role.secuencia  
      this.requerido=this._data.role.requerido  
      this.condicion_visible=this._data.role.condicion_visible  
      this.campo_afectado=this._data.role.campo_afectado  
      this.tipo_tramite=this._data.role.tipo_tramite  
      this.step=this._data.role.step    
    }

  this.roleForm=  this.fb.group({
    id : [ this.id,Validators.required],
     name : [ this.name,Validators.required],
     opciones_desc : [ this.opciones_desc,Validators.required],
     type :   [ this.type,Validators.required],
     fundamento : [ this.fundamento,Validators.required],
     opciones : [ this.opciones,Validators.required],
     description : [ this.description,Validators.required],
     secuencia : [ this.secuencia,Validators.required],
     requerido : [ this.requerido,Validators.required],
     condicion_visible : [ this.condicion_visible],
     campo_afectado : [ this.campo_afectado],
     tipo_tramite : [ this.tipo_tramite],
     step : [ this.step,Validators.required],
     description_rec : [ this.description_rec,Validators.required],
   });
  }

  saveRequisito(){
    if(this.action=='edit'){
      this.requisitoService.storeRequisitos(this.roleForm.value,this._data.role.id)
      .subscribe(resp=>{   
        Swal.fire({
            title: 'Exito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
      })
    }else{
      this.requisitoService.storeRequisitos(this.roleForm.value,null)
        .subscribe(resp=>{   
        Swal.fire({
            title: 'Exito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
        });
      })

    }

  }
  */


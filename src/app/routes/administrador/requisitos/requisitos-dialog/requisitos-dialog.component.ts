import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MtxGridColumn } from '@ng-matero/extensions';
import { RequisitosService } from 'app/services/administrador/requisitos/requisitos.service';
import { Requisitos } from '../../../../models/administrador/requisito.models';
import Swal from 'sweetalert2';
import { fuseAnimations } from '@fuse/animations';
import { RolesDialogComponent } from '../../roles/roles-dialog/roles-dialog.component';
import { MatAutocomplete, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { startWith, map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import { MatChipInputEvent } from '@angular/material/chips';
import { FuseUtils } from '@fuse/utils/index';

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
    private _matDialog:MatDialog,
    private _requisitos:RequisitosService,){
      this.action = _data.action;
     // this.filteredFruits = this.fruitCtrl.valueChanges.pipe(
     //   startWith(null),
   //     map((fruit: string | null) => fruit ? this._filter(fruit) : this.allFruits.slice()));
      this.filteredGiros = this.girosCtrl.valueChanges
      .pipe(startWith(null), map(value => this._filterGiro(value)));
  }
  dialogRef;
  visible = true;
  selectable = true;
  removable = true;
  separatorKeysCodes: number[] = [ENTER, COMMA];
  girosCtrl = new FormControl();
  filteredGiros: Observable<any[]>;
  girosDisponibles:any;
  girosSeleccionados:string[]=[];
  @ViewChild('giroInput') giroInput: ElementRef<HTMLInputElement>;
  @ViewChild('auto') matAutocomplete: MatAutocomplete;
  ngOnInit ():void{
          
    if(this._data.action == 'new'){

    }else{
  
      this.modelRequsito = this._data.requisito;
  
    }
    this._requisitos.getGirosAdmin().subscribe(r=>{
      console.log(r);
      this.girosDisponibles= r.data;
    });
  
    this.roleForm =  this.fb.group({
       id : [  this.modelRequsito.id,Validators.required],
       name : [  this.modelRequsito.name,Validators.required],
       opciones_desc : [  this.modelRequsito.opciones_desc,Validators.required],
       type :   [  this.modelRequsito.type,Validators.required],
       fundamento : [  this.modelRequsito.fundamento,Validators.required],
       opciones : this.fb.array([]),
       //giros : this.fb.array([]),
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
  tipoRequisitoClear(){
    //console.log("Change");
    this.opciones.clear();
  }

  add(event: MatChipInputEvent): void {
   // console.log(event);
    return
  }

  selected(event: MatAutocompleteSelectedEvent): void {
  //  console.log(this.girosSeleccionados.indexOf(event.option.value.codigo));
    if(this.girosSeleccionados.indexOf(event.option.value.codigo)==-1){
      this.girosSeleccionados.push(event.option.value.codigo);
    this.giroInput.nativeElement.value = '';
    this.girosCtrl.setValue(null);
    }else{
      return
    }
  }

  remove(fruit: string): void {
    const index = this.girosSeleccionados.indexOf(fruit);

    if (index >= 0) {
      this.girosSeleccionados.splice(index, 1);
    }
  }

  private _filterGiro(value: any) {
    if(!value){return}
      let filterValue = (value.SCIAN ? value.SCIAN.toLowerCase() : value.toLowerCase());
    return this.girosDisponibles.filter(option => (FuseUtils.getCleanedString(option.SCIAN.toLowerCase()).includes(filterValue) || (option.SCIAN.toLowerCase()).includes(filterValue) ));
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

  
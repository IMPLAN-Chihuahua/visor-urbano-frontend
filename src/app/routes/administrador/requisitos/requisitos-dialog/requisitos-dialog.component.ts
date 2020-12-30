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
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { MatChipInputEvent } from '@angular/material/chips';
import { FuseUtils } from '@fuse/utils/index';

@Component({
  templateUrl: './requisitos-dialog.component.html',
  styleUrls: ['./requisitos-dialog.component.scss'],
  animations: fuseAnimations
})
export class RequisitosDialogComponent implements OnInit {

  public modelRequsito: Requisitos = new Requisitos();
  public roleForm: FormGroup;
  public action: string;
  public dialogTitle: string;
  errors = [];
  @ViewChild('errorsdiv') errorDiv: ElementRef;



  constructor(public matDialogRef: MatDialogRef<RequisitosDialogComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: any,
    private fb: FormBuilder,
    private requisitoService: RequisitosService,
    private _matDialog: MatDialog,
    private _requisitos: RequisitosService,) {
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
  girosDisponibles: any;
  girosSeleccionados: string[] = [];
  @ViewChild('giroInput') giroInput: ElementRef<HTMLInputElement>;
  @ViewChild('auto') matAutocomplete: MatAutocomplete;

  ngOnInit(): void {

    if (this._data.action == 'new') {

    } else {

      this.modelRequsito = this._data.requisito;

    }
    this._requisitos.getGirosAdmin().subscribe(r => {
      console.log(r);
      this.girosDisponibles = r.data;
    });

    this.roleForm = this.fb.group({
      id: [this.modelRequsito.id, Validators.required],
      name: [this.modelRequsito.name, Validators.required],
      opciones_desc: [this.modelRequsito.opciones_desc, Validators.required],
      type: [this.modelRequsito.type, Validators.required],
      fundamento: [this.modelRequsito.fundamento],
      opciones: this.fb.array([]),
      //giros : this.fb.array([]),
      description: [this.modelRequsito.description, Validators.required],
      secuencia: [this.modelRequsito.secuencia, Validators.required],
      requerido: [this.modelRequsito.requerido, Validators.required],
      condicion_visible: [this.modelRequsito.condicion_visible],
      campo_afectado: [this.modelRequsito.campo_afectado],
      tipo_tramite: [this.modelRequsito.tipo_tramite],
      step: [this.modelRequsito.step, Validators.required],
      description_rec: [this.modelRequsito.description_rec, Validators.required],
      check_dependencia: [false],
      propiedad_condicion: [],
      propiedad_metros: [],
      actividad_condicion: [],
      actividad_metros: [],
      caracter_solicitante_condicion: [],
      tipo_persona_condicion: [],
      todasCondiciones: [],
      dependencias: []
    });
  }

  guardar() {
    console.log(this.roleForm);
    let form = this.roleForm.value;
    let data = {
      name: '',
      type: '',
      description: '',
      description_rec: '',
      fundamento: '',
      opciones: '',
      opciones_desc: '',
      step: 1,
      secuencia: 1,
      requerido: 1,
      condicion_visible: '',
      campo_afectado: '',
      tipo_tramite: ''
    };
    this.errors = [];
    if (form.type == 'select' || form.type == 'opciones') {
      if (form.opciones.length > 2) {
        let elementOpc = '', elementLeng = '';
        for (let i = 0; i < form.opciones.length; i++) {
          elementOpc += i + 1 == form.opciones.length ? `${form.opciones[i]}` : `${form.opciones[i]}|`;
          elementLeng += i + 1 == form.opciones.length ? `${i + 1}` : `${i + 1}|`;
        }
        data.opciones = elementOpc;
        data.opciones_desc = elementLeng;
      } else {
        this.errors.push('Se tiene que agregar por lo menos 3 opciones');
      }
    }
    switch (form.requerido) {
      case '1':
        console.group('Switch case siempre');
        data.name = FuseUtils.getCleanedString(form.description).replace(/ /gi, "");
        data.type = form.type;
        data.description = form.description;
        data.description_rec = form.description_rec;
        data.fundamento = form.fundamento;
        data.step = parseInt(form.step);
        data.requerido = parseInt(form.requerido);
        data.condicion_visible = '';
        // data.campo_afectado = form.campo_afectado;
        data.tipo_tramite = form.tipo_tramite;
        console.log(data);
        console.groupEnd();
        break;
      case '2':

        break;
      case '3':

        break;
      default:
        this.errors.push('Debes seleccionar cuando se requiere');
        break;
    }
    if (this.errors.length > 0) {
      setTimeout(() => document.querySelector(`.error`).scrollIntoView(), 50);
    } else {
      this.saveRequisito(data);
    }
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
  tipoRequisitoClear() {
    //console.log("Change");
    this.opciones.clear();
  }

  add(event: MatChipInputEvent): void {
    // console.log(event);
    return
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    //  console.log(this.girosSeleccionados.indexOf(event.option.value.codigo));
    if (this.girosSeleccionados.indexOf(event.option.value.codigo) == -1) {
      this.girosSeleccionados.push(event.option.value.codigo);
      this.giroInput.nativeElement.value = '';
      this.girosCtrl.setValue(null);
    } else {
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
    if (!value) { return }
    let filterValue = (value.SCIAN ? value.SCIAN.toLowerCase() : value.toLowerCase());
    return this.girosDisponibles.filter(option => (FuseUtils.getCleanedString(option.SCIAN.toLowerCase()).includes(filterValue) || (option.SCIAN.toLowerCase()).includes(filterValue)));
  }

  saveRequisito(form) {
    if (this.action == 'edit') {
      this.requisitoService.storeRequisitos(form)
        .subscribe(resp => {
          Swal.fire({
            title: 'Exito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
          });
        })
    } else {
      this.requisitoService.storeRequisitos(form)
        .subscribe(resp => {
          Swal.fire({
            title: 'Exito!',
            text: 'Guardado Correctamente!',
            icon: 'success',
            confirmButtonText: 'Ok'
          });
        })
    }
  }

  newRole(): void {

    /*
    this.giroService.apagarGiro(id_giro,id_municipio).subscribe((res) => {
    });
     */

    this.dialogRef = this._matDialog.open(RolesDialogComponent, {
      panelClass: 'role-form-dialog',
      data: {
        action: 'new',
        dialogTitle: "Agregar Rol"
      }
    });
    this.dialogRef.afterClosed()
      .subscribe((response: FormGroup) => {

      });
  }

}


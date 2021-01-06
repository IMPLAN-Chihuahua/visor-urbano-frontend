import {
    Component,
    ElementRef,
    Inject,
    OnInit,
    ViewChild,
} from "@angular/core";
import {
    FormArray,
    FormBuilder,
    FormControl,
    FormGroup,
    Validators,
} from "@angular/forms";
import {
    MatDialog,
    MatDialogRef,
    MAT_DIALOG_DATA,
} from "@angular/material/dialog";
import { MtxGridColumn } from "@ng-matero/extensions";
import { RequisitosService } from "app/services/administrador/requisitos/requisitos.service";
import { Requisitos } from "../../../../models/administrador/requisito.models";
import Swal from "sweetalert2";
import { fuseAnimations } from "@fuse/animations";
import { RolesDialogComponent } from "../../roles/roles-dialog/roles-dialog.component";
import {
    MatAutocomplete,
    MatAutocompleteSelectedEvent,
} from "@angular/material/autocomplete";
import { startWith, map } from "rxjs/operators";
import { Observable } from "rxjs";
import { COMMA, ENTER } from "@angular/cdk/keycodes";
import { MatChipInputEvent } from "@angular/material/chips";
import { FuseUtils } from "@fuse/utils/index";
import { RolesService } from '../../../../services/administrador/roles/roles.service';

@Component({
    templateUrl: "./requisitos-dialog.component.html",
    styleUrls: ["./requisitos-dialog.component.scss"],
    animations: fuseAnimations,
})
export class RequisitosDialogComponent implements OnInit {
    public modelRequsito: Requisitos = new Requisitos();
    public roleForm: FormGroup;
    public action: string;
    public dialogTitle: string;
    errors = [];
    @ViewChild("errorsdiv") errorDiv: ElementRef;

    constructor(
        public matDialogRef: MatDialogRef<RequisitosDialogComponent>,
        @Inject(MAT_DIALOG_DATA) private _data: any,
        private fb: FormBuilder,
        private requisitoService: RequisitosService,
        private _matDialog: MatDialog,
        private _requisitos: RequisitosService,
        private _role: RolesService
    ) {
        this.action = _data.action;
        console.log(_data);
        // this.filteredFruits = this.fruitCtrl.valueChanges.pipe(
        //   startWith(null),
        //     map((fruit: string | null) => fruit ? this._filter(fruit) : this.allFruits.slice()));
        this.filteredGiros = this.girosCtrl.valueChanges.pipe(
            startWith(null),
            map((value) => this._filterGiro(value))
        );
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
    dependenciaList:[]=[];
    @ViewChild("giroInput") giroInput: ElementRef<HTMLInputElement>;
    @ViewChild("auto") matAutocomplete: MatAutocomplete;

    ngOnInit(): void {
        if (this._data.action == "new") {
        } else {
            this.modelRequsito = this._data.requisito;
            console.log(this.modelRequsito);
        }
        this.getRoleMunicipio();
        this._requisitos.getGirosAdmin().subscribe((r) => {
            console.log(r);
            this.girosDisponibles = r.data;
        });

        this.roleForm = this.fb.group({
            id: [this.modelRequsito.id, Validators.required],
            name: [this.modelRequsito.name, Validators.required],
            opciones_desc: [
                this.modelRequsito.opciones_desc,
                Validators.required,
            ],
            type: [this.modelRequsito.type, Validators.required],
            fundamento: [this.modelRequsito.fundamento],
            opciones: this.fb.array([]),
            //giros : this.fb.array([]),
            description: [this.modelRequsito.description, Validators.required],
            secuencia: [this.modelRequsito.secuencia, Validators.required],
            requerido: [this.modelRequsito.requerido.toString(), Validators.required],
            condicion_visible: [this.modelRequsito.condicion_visible],
            campo_afectado: [this.modelRequsito.campo_afectado],
            tipo_tramite: [this.modelRequsito.tipo_tramite],
            step: [this.modelRequsito.step.toString(), Validators.required],
            description_rec: [
                this.modelRequsito.description_rec,
                Validators.required,
            ],
            check_dependencia: [false],
            propiedad_condicion: ['0'],
            propiedad_metros: [],
            actividad_condicion: ['0'],
            actividad_metros: [],
            caracter_solicitante_condicion: [],
            tipo_persona_condicion: [],
            todasCondiciones: ['false'],
            dependencias: [],
        });
    }

    guardar() {
        console.log(this.roleForm);
        let form = this.roleForm.value;
        let data = {
            id:this._data.requisito.id || 0,
            name: "",
            type: "",
            description: "",
            description_rec: "",
            fundamento: "",
            opciones: "",
            opciones_desc: "",
            step: 1,
            secuencia: 1,
            requerido: 1,
            condicion_visible: "",
            campo_afectado: "",
            tipo_tramite: "",
            condicion_dependencia:"",
            condicion_giro:"",

        };
        this.errors = [];
        if (form.type == "select" || form.type == "opciones") {
            if (form.opciones.length > 2) {
                let elementOpc = "",
                    elementLeng = "";
                for (let i = 0; i < form.opciones.length; i++) {
                    elementOpc +=
                        i + 1 == form.opciones.length
                            ? `${form.opciones[i]}`
                            : `${form.opciones[i]}|`;
                    elementLeng +=
                        i + 1 == form.opciones.length
                            ? `${i + 1}`
                            : `${i + 1}|`;
                }
                data.opciones = elementOpc;
                data.opciones_desc = elementLeng;
            } else {
                this.errors.push(
                    "Se tiene que agregar por lo menos 3 opciones"
                );
            }
        }
        data.name = FuseUtils.getCleanedString(form.description).replace(/ /gi,"")+"visor";
        data.type = form.type;
        data.description = form.description;
        data.description_rec = form.description_rec;
        data.fundamento = form.fundamento;
        data.step = parseInt(form.step);
        data.requerido = parseInt(form.requerido);
        data.tipo_tramite = form.tipo_tramite;
        switch (form.requerido) {
            case "1":
                console.group("Switch case siempre");
                data.condicion_visible = "";
                console.log(data);
                console.groupEnd();
                break;
            case "2":
                console.group("Switch case personalizados");
                data.condicion_visible = "";
                let condicionPersonalizados="&&";
                let condicionText = "";
                if(form.todasCondiciones=="false"){
                  condicionPersonalizados="||";
                }
                if(form.propiedad_condicion!='0'){
                  if(form.propiedad_metros<1){
                    this.errors.push(
                      "Agregar metros a la condición de la propiedad"
                  );
                  }else{
                    condicionText += `(/superficie_propiedad ${form.propiedad_condicion} ${form.propiedad_metros}) ${condicionPersonalizados} `;
                  }
                }
                if(form.actividad_condicion!='0'){
                  if(form.actividad_metros<1){
                    this.errors.push(
                      "Agregar metros a la condición de la actividad"
                  );
                  }else{
                    condicionText += `(/superficie ${form.actividad_condicion} ${form.actividad_metros}) ${condicionPersonalizados} `;
                  }
                }
                if(form.caracter_solicitante_condicion !='0'){
                  let caracterText="( ",leng=form.caracter_solicitante_condicion.length;
                  if(leng==1){
                    condicionText += `(/caracter == '${form.caracter_solicitante_condicion}' ) ${condicionPersonalizados} `;
                  }else if(leng>1){
                    for (let i = 0; i < leng; i++) {
                      caracterText += (leng == i+1) ? `/caracter == '${form.caracter_solicitante_condicion[i]}' ) ${condicionPersonalizados} ` :  ` /caracter == '${form.caracter_solicitante_condicion[i]}' ||`;
                    }
                    condicionText += caracterText;
                  }
                }
                if(form.tipo_persona_condicion !='0'){
                  let tipoPersonaText="( ",leng=form.tipo_persona_condicion.length;
                  if(leng==1){
                    condicionText = `(/tipo_persona_condicion == '${form.tipo_persona_condicion}' ) `;
                  }else if(leng>1){
                    for (let i = 0; i < leng; i++) {
                      tipoPersonaText += (leng == i+1) ? ` /tipo_persona == '${form.tipo_persona_condicion[i]}' ) ` :  ` /tipo_persona == '${form.caracter_solicitante_condicion[i]}' ||`;
                    }
                    condicionText += tipoPersonaText;
                  }
                  
                }
                data.condicion_visible = btoa(condicionText);
                if(this.girosSeleccionados.length){
                  data.condicion_giro = this.girosSeleccionados.toString();
                }

                if(form.dependencias.length){
                  data.condicion_dependencia = form.dependencias.toString();
                }
                console.log(data);
                console.groupEnd();

                break;
            case "3":
                break;
            default:
                this.errors.push("Debes seleccionar cuando se requiere");
                break;
        }
        if (this.errors.length > 0) {
            setTimeout(
                () => document.querySelector(`.error`).scrollIntoView(),
                50
            );
        } else {
            this.saveRequisito(data);
        }
    }

    get opciones() {
        return this.roleForm.get("opciones") as FormArray;
    }

    addOpcion() {
        this.opciones.push(this.fb.control(""));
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
        return;
    }

    selected(event: MatAutocompleteSelectedEvent): void {
        //  console.log(this.girosSeleccionados.indexOf(event.option.value.codigo));
        if (this.girosSeleccionados.indexOf(event.option.value.codigo) == -1) {
            this.girosSeleccionados.push(event.option.value.codigo);
            this.giroInput.nativeElement.value = "";
            this.girosCtrl.setValue(null);
        } else {
            return;
        }
    }

    remove(fruit: string): void {
        const index = this.girosSeleccionados.indexOf(fruit);

        if (index >= 0) {
            this.girosSeleccionados.splice(index, 1);
        }
    }

    private _filterGiro(value: any) {
        if (!value) {
            return;
        }
        let filterValue = value.SCIAN
            ? value.SCIAN.toLowerCase()
            : value.toLowerCase();
        return this.girosDisponibles.filter(
            (option) =>
                FuseUtils.getCleanedString(option.SCIAN.toLowerCase()).includes(
                    filterValue
                ) || option.SCIAN.toLowerCase().includes(filterValue)
        );
    }

    saveRequisito(form) {
        if (this.action == "edit") {
            this.requisitoService.storeRequisitos(form).subscribe((resp) => {
                Swal.fire({
                    title: "Exito!",
                    text: "Guardado Correctamente!",
                    icon: "success",
                    confirmButtonText: "Ok",
                });
            });
        } else {
            this.requisitoService.storeRequisitos(form).subscribe((resp) => {
                Swal.fire({
                    title: "Exito!",
                    text: "Guardado Correctamente!",
                    icon: "success",
                    confirmButtonText: "Ok",
                });
            });
        }
        this.matDialogRef.close();
    }
    getRoleMunicipio(){
      this._role.getRoleMunicipaly().subscribe((r:any)=>{
        if(r.data.length){
          this.dependenciaList = r.data;
        }
      },e=>console.error(e))
    }

    newRole(): void {
        /*
    this.giroService.apagarGiro(id_giro,id_municipio).subscribe((res) => {
    });
     */

        this.dialogRef = this._matDialog.open(RolesDialogComponent, {
            panelClass: "role-form-dialog",
            data: {
                action: "new",
                dialogTitle: "Agregar Rol",
            },
        });
        this.dialogRef.afterClosed().subscribe((response: FormGroup) => {
          this.getRoleMunicipio();
        });
    }
}

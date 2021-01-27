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
import Swal from "sweetalert2";
import { fuseAnimations } from "@fuse/animations";
import {
  MatAutocomplete,
  MatAutocompleteSelectedEvent,
} from "@angular/material/autocomplete";
import { startWith, map } from "rxjs/operators";
import { Observable } from "rxjs";
import { COMMA, ENTER } from "@angular/cdk/keycodes";
import { MatChipInputEvent } from "@angular/material/chips";
import { FuseUtils } from "@fuse/utils/index";

@Component({
  templateUrl: './firmar.component.html',
  styleUrls: ['./firmar.component.scss', '../../../formulario-vu.scss'],
  animations: fuseAnimations,
})
export class FirmarComponent implements OnInit {
  public action: string;
  public dialogTitle: string;
  errors = [];
  data;
  constructor(public matDialogRef: MatDialogRef<FirmarComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: any,
    private fb: FormBuilder) {
      this.data=_data;
     }

  ngOnInit(): void {
    
  }

  firmar(){

  }

}

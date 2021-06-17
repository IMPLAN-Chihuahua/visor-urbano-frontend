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
@Component({
  templateUrl: './detalle-dialog.component.html',
  styleUrls: ['./detalle-dialog.component.scss']
})
export class DetalleDialogComponent implements OnInit {
  public action: string;
  public dialogTitle: string;
  constructor(
    @Inject(MAT_DIALOG_DATA) private _data: any,
  ) { }

  ngOnInit(): void {
  }

}

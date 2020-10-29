import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MtxGridColumn } from '@ng-matero/extensions';

@Component({
  templateUrl: './requisitos-dialog.component.html',
  styleUrls: ['./requisitos-dialog.component.scss']
})
export class RequisitosDialogComponent implements OnInit {


  constructor(
    private _matDialog: MatDialog
    ) { }

  ngOnInit(): void {
  }

}

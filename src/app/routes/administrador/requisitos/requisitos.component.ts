import { Component, OnInit, ViewEncapsulation } from '@angular/core';

import { MtxGridColumn } from '@ng-matero/extensions';
import { PageEvent } from '@angular/material/paginator';
import { UseradminService } from '../../../services/administrador/usuarios/useradmin.service';
import { MatDialog } from '@angular/material/dialog';
import { FormGroup } from '@angular/forms';
import { fuseAnimations } from '@fuse/animations';

@Component({
  templateUrl: './requisitos.component.html',
  styleUrls: ['./requisitos.component.scss'],
  encapsulation: ViewEncapsulation.None,
  animations   : fuseAnimations
})
export class RequisitosComponent implements OnInit {

 
  constructor(
    private _matDialog: MatDialog
    ) { }
  ngOnInit(): void {
  }

}

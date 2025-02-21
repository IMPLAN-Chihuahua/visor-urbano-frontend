import { Component, OnInit, Inject } from '@angular/core';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';
import { environment } from '@env/environment';

@Component({
  templateUrl: './dialog-success.component.html',
  styleUrls: ['./dialog-success.component.scss']
})
export class DialogSuccessComponent implements OnInit {

  licencia_name = environment.LICENCIA_NAME.toLowerCase();

  constructor(@Inject(MAT_DIALOG_DATA) public data: {emite,consulta}) { }

  ngOnInit(): void {
  }

}

import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { environment } from "@env/environment";

export interface DialogData {
  animal: 'panda' | 'unicorn' | 'lion';
}

@Component({
  selector: 'app-dialog-historial',
  templateUrl: './dialog-historial.component.html',
  styleUrls: ['./dialog-historial.component.scss']
})
export class DialogHistorialComponent implements OnInit {
  detalle:string = '';
  color_accent: string = environment.SITE_COLOR_ACCENT;

  constructor(@Inject(MAT_DIALOG_DATA) public data: DialogData) {
    this.detalle = data['detalle'];
  }

  ngOnInit(): void {
  }

}

import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { CommonModule } from '@angular/common';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FlexLayoutModule, GridModule } from '@angular/flex-layout';
import { MatGridListModule } from '@angular/material/grid-list';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { MatListModule } from '@angular/material/list';
import { MaterialModule } from '../../material.module';
import { DetalleComponent } from './detalle/detalle.component';





const routes = [

  {
     //path     : 'notificaciones/detalle/:id/:type',
      path :'notificaciones/detalle/:folio',
      component: DetalleComponent
  },
]

@NgModule({
  declarations: [

  DetalleComponent],
  imports: [
    RouterModule.forChild(routes),
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,
    BrowserAnimationsModule,
    FlexLayoutModule,
    MaterialModule,
    MatListModule
  
  ],
  exports: [
    
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,
    BrowserAnimationsModule,
    FlexLayoutModule,
    MatListModule
  ]
})

export class NotificacionesModule { }

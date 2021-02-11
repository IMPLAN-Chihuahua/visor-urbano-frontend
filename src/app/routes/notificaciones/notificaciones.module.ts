import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';


import { CommonModule } from '@angular/common';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FlexLayoutModule, GridModule } from '@angular/flex-layout';
import { MatGridListModule } from '@angular/material/grid-list';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { NgxCopilotModule } from  'ngx-copilot';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { MtxGridModule } from '@ng-matero/extensions/data-grid';
import { ScrollToModule } from '@nicky-lenaers/ngx-scroll-to';



import { MatListModule } from '@angular/material/list';
import { MaterialModule } from '../../material.module';
import { ListComponent } from './list/list.component';
import { NotificacionesComponent } from './notificaciones.component';
import { NotificacionesDialogComponent } from './notificaciones-dialog/notificaciones-dialog.component';

import { DetalleComponent } from './detalle/detalle.component';





const routes = [

  {
      path     : 'notificaciones/list', component: NotificacionesComponent
  },

 
   //   path     : 'notificaciones/detalle/:id/:type',
  {
<<<<<<< HEAD
    path :'notificaciones/detalle/folio',
=======
    path :'notificaciones/detalle/:folio',
>>>>>>> 106128918b684a6f2ee073b31c907cd20fae4a43
      component: DetalleComponent
  },
]

@NgModule({
  declarations: [

  ListComponent,
  NotificacionesComponent,
  NotificacionesDialogComponent,
  DetalleComponent],
  imports: [
    RouterModule.forChild(routes),
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,
    MtxGridModule,
    NgxCopilotModule,
    NgxDatatableModule,

    BrowserAnimationsModule,
    FlexLayoutModule,
    MaterialModule,
    MatListModule,
    ScrollToModule.forRoot(),
  

  ],
  exports: [
    
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,

    BrowserAnimationsModule,
    FlexLayoutModule,
  ]
})

export class NotificacionesModule { }

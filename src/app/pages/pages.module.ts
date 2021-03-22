import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { CommonModule } from '@angular/common';
import { LandingComponent } from './landing/landing.component';
import { HeaderComponent } from './navigation/header/header.component';
import { VuComponent } from './navigation/vu/vu.component';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { FlexLayoutModule, GridModule } from '@angular/flex-layout';
import { MatGridListModule } from '@angular/material/grid-list';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from 'app/material.module';
import { MatListModule } from '@angular/material/list';
import { ContentComponent } from './navigation/content/content.component';
import { DialogContactosComponent } from './dialogs/dialog-contactos/dialog-contactos.component';
import { DialogVUComponent } from './dialogs/dialog-vu/dialog-vu.component';
import { DialogAvisosPrivacidadComponent } from './dialogs/dialog-avisos-privacidad/dialog-avisos-privacidad.component';
import { DialogScianComponent } from './dialogs/dialog-scian/dialog-scian.component';
import { StatusLicenciaComponent } from './landing/status-licencia/status-licencia.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MtxGridModule } from '@ng-matero/extensions/data-grid';
import { StatusLicenciaDetalleComponent } from './landing/status-licencia/status-licencia-detalle/status-licencia-detalle.component';



const routes = [
  {
      path     : 'inicio',
      component: LandingComponent
  },
  {
    path     : 'estado-licencia',
    component: StatusLicenciaComponent
  },
  {
    path     : 'licencia-detalle/:folio',
    component: StatusLicenciaDetalleComponent
  },
  {
    path      : 'vu',
    component: VuComponent
  },
]

@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  declarations: [
    LandingComponent,
    HeaderComponent,
    ContentComponent,
    DialogContactosComponent,
    DialogVUComponent,
    DialogAvisosPrivacidadComponent,
    DialogScianComponent,
    VuComponent,
    StatusLicenciaComponent,
    StatusLicenciaDetalleComponent,

  ],
  imports: [
    RouterModule.forChild(routes),
    CommonModule,
    MatToolbarModule,
    MtxGridModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatGridListModule,
    MatFormFieldModule,
    BrowserAnimationsModule,
    FlexLayoutModule,
    MaterialModule,
    MatListModule
  ],
  exports: [
    LandingComponent,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,
    MatFormFieldModule,
    BrowserAnimationsModule,
    FlexLayoutModule,
    MatListModule
  ]
})

export class PagesModule { }

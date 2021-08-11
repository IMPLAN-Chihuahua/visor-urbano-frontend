import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { CommonModule } from '@angular/common';
import { LandingComponent } from './landing/landing.component';
import { HeaderComponent } from './navigation/header/header.component';
import { VuComponent } from './navigation/vu/vu.component';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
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
import { BoletinComponent } from './navigation/boletin/boletin.component';
import { MtxGridModule } from '@ng-matero/extensions';
import { UtilidadesMunicipiosComponent } from './navigation/utilidades-municipios/utilidades-municipios.component';






const routes = [
  {
      path     : 'inicio',
      component: LandingComponent
  },
  {
    path      : 'vu',
    component: VuComponent
  },
  {
    path      : 'boletin',
    component: BoletinComponent
  },
  {
    path      : 'descargas',
    component: UtilidadesMunicipiosComponent
  },
]

@NgModule({
  declarations: [
    LandingComponent,
    HeaderComponent,
    ContentComponent,
    DialogContactosComponent,
    DialogVUComponent,
    DialogAvisosPrivacidadComponent,
    DialogScianComponent,
    VuComponent,
    BoletinComponent,
    UtilidadesMunicipiosComponent,

  ],
  imports: [
    RouterModule.forChild(routes),
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,
    MtxGridModule,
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

    BrowserAnimationsModule,
    FlexLayoutModule,
    MatListModule
  ]
})

export class PagesModule { }

import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AngularOpenlayersModule } from 'ngx-openlayers';
import { FuseSharedModule } from '@fuse/shared.module';
import { MtxUtilsModule } from "@ng-matero/extensions/utils";
import { TranslateModule } from '@ngx-translate/core';

import { AnalisisComercialComponent } from './shared/analisis-comercial/analisis-comercial.component';
import { CapasComponent } from './shared/capas/capas.component';
import { DialogComercialComponent } from './shared/dialog-comercial/dialog-comercial.component';
import { DialogSuccessComponent } from './dialog-success/dialog-success.component';
import { FormFichasComponent } from './shared/form-fichas/form-fichas.component';
import { HeaderComponent } from './shared/header/header.component';
import { InfoComponent } from './shared/info/info.component';
import { MapaComponent } from './mapa.component';
import { MapaViewComponent } from './mapa-view/mapa-view.component';
import { MaterialModule } from '../../material.module';
import { SheetDibujarComponent } from './shared/sheet-dibujar/sheet-dibujar.component';
import { SidebarComponent } from './shared/sidebar/sidebar.component';

import { environment } from "@env/environment";

const routes = [
  {
    path     : 'mapa',
    redirectTo: environment.MAP_DEFAULT_ROUTE,
    pathMatch: 'full'
  },
  {
    path     : 'mapa/:id',
    component: MapaComponent,
  },
];

@NgModule({
  declarations: [
    MapaComponent,
    MapaViewComponent,
    DialogSuccessComponent,
    InfoComponent,
    HeaderComponent,
    SidebarComponent,
    SheetDibujarComponent,
    DialogComercialComponent,
    CapasComponent,
    AnalisisComercialComponent,
    FormFichasComponent,
  ],
  imports: [
    RouterModule.forChild(routes),
    TranslateModule,
    FuseSharedModule,
    MatButtonModule,
    MatCheckboxModule,
    AngularOpenlayersModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MaterialModule,
    MtxUtilsModule
  ],
  exports: [
    MapaComponent
  ]
})
export class MapaModule { }

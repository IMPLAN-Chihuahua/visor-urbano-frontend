import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { BrowserModule } from "@angular/platform-browser";
import { CommonModule } from "@angular/common";
import { HttpClientModule, HTTP_INTERCEPTORS } from "@angular/common/http";
import { MatMomentDateModule } from "@angular/material-moment-adapter";
import { NgModule } from "@angular/core";
import { RouterModule, Routes, ExtraOptions } from "@angular/router";

import { TranslateModule } from "@ngx-translate/core";
import { MaterialExtensionsModule } from "@ng-matero/extensions";
import { AngularOpenlayersModule } from "ngx-openlayers";
import {
  FuseProgressBarModule,
  FuseSidebarModule,
  FuseThemeOptionsModule,
} from "@fuse/components";
import { FuseModule } from "@fuse/fuse.module";
import { FuseSharedModule } from "@fuse/shared.module";

import { fuseConfig } from "app/fuse-config";
import { AppComponent } from "app/app.component";
import { LayoutModule } from "app/layout/layout.module";
import { SampleModule } from "app/main/sample/sample.module";
import { PagesModule } from "app/pages/pages.module";

import { MaterialModule } from "./material.module";
import { AuthGuard } from "./core/authentication/auth.guard";
import { RolesGuard } from "./core/authentication/roles.guard";
import { DefaultInterceptor } from "./core/interceptors/default.interceptor";

import { MapaModule } from "./routes/mapa/mapa.module";
import { AuthModule } from "./routes/auth/auth.module";
import { NotificacionesModule } from "./routes/notificaciones/notificaciones.module";

const routerOptions: ExtraOptions = {
  anchorScrolling: "enabled",
  scrollPositionRestoration: "enabled",
  useHash: true,
};

const appRoutes: Routes = [
  {
    path: "administrador",
    loadChildren: () =>
    import("./routes/administrador/administrador.module").then(
      (m) => m.AdministradorModule
    ),
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
  },
  {
    path: "tramite",
    loadChildren: () =>
    import("./routes/ingresar-tramite/tramite/tramite.module").then(
      (m) => m.TramiteModule
    ),
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
  },
  {
    path: "tramites",
    loadChildren: () =>
    import("./routes/tramites/tramites.module").then(
      (m) => m.TramitesModule
    ),
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
  },
  {
    path: "historico",
    loadChildren: () =>
    import("./routes/historico/historico.module").then(
      (m) => m.HistoricoModule
    ),
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
  },
  {
    path: "licencias-emitidas",
    loadChildren: () =>
    import(
      "./routes/licencias-emitidas-giro/licencias-emitidas-giro.module"
    ).then((m) => m.LicenciasEmitidasGiroModule),
      canActivate: [AuthGuard, RolesGuard],
    canActivateChild: [AuthGuard, RolesGuard],
  },
  {
    path: "reportes",
    loadChildren: () =>
    import("./routes/reporte/reporte.module").then(
      (m) => m.ReporteModule
    ),
    canActivate: [AuthGuard, RolesGuard],
    canActivateChild: [AuthGuard, RolesGuard],
  },
  {
    path: "refrendo",
    loadChildren: () =>
    import("./routes/refrendo/refrendo.module").then(
      (m) => m.RefrendoModule
    ),
    canActivate: [AuthGuard, RolesGuard],
    canActivateChild: [AuthGuard, RolesGuard],
  },
  {
    path: 'logs',
    loadChildren: () => import('./routes/logs/log/log.module').then(m => m.LogModule),
      canActivate: [AuthGuard, RolesGuard],
    canActivateChild: [AuthGuard, RolesGuard],
  },

  {
    path: "**",
    redirectTo: "inicio",
  },
];

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    RouterModule.forRoot(appRoutes, routerOptions),
    TranslateModule.forRoot(),
    // Material moment date module
    MatMomentDateModule,

    // Material
    MaterialModule,
    // Fuse modules
    AngularOpenlayersModule,
    FuseModule.forRoot(fuseConfig),
    FuseProgressBarModule,
    FuseSharedModule,
    FuseSidebarModule,
    FuseThemeOptionsModule,

    // App modules
    PagesModule,
    LayoutModule,
    MapaModule,
    AuthModule,

    //extensions
    MaterialExtensionsModule,
    NotificacionesModule,
    CommonModule
  ],
  bootstrap: [AppComponent],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: DefaultInterceptor,
      multi: true,
    },
  ],
})
export class AppModule {}

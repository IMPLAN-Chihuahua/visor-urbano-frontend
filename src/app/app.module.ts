import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule, Routes } from '@angular/router';
import { MatMomentDateModule } from '@angular/material-moment-adapter';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { MaterialExtensionsModule } from '@ng-matero/extensions';

import { PagesModule } from 'app/pages/pages.module';
import { FuseModule } from '@fuse/fuse.module';
import { FuseSharedModule } from '@fuse/shared.module';
import { FuseProgressBarModule, FuseSidebarModule, FuseThemeOptionsModule } from '@fuse/components';
import { fuseConfig } from 'app/fuse-config';
import { AppComponent } from 'app/app.component';
import { LayoutModule } from 'app/layout/layout.module';
import { SampleModule } from 'app/main/sample/sample.module';



import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MaterialModule } from './material.module';
import { AuthGuard } from './core/authentication/auth.guard';
import { DefaultInterceptor } from './core/interceptors/default.interceptor';

import { AngularOpenlayersModule } from 'ngx-openlayers';
import { MapaModule } from './routes/mapa/mapa.module';
import { AuthModule } from './routes/auth/auth.module';

const appRoutes: Routes = [
    {
        path      : 'administrador',
        loadChildren: () => import('./routes/administrador/administrador.module').then(m => m.AdministradorModule),
        canActivate: [AuthGuard],
        canActivateChild: [AuthGuard],
    },

    {
        path      : 'sample',
        loadChildren: () => import('./main/sample/sample.module').then(m => m.SampleModule),
        canActivate: [AuthGuard],
        canActivateChild: [AuthGuard],
    },
    {
        path      : 'tablas',
        loadChildren: () => import('./main/tablas/tablas.module').then(m => m.TablasModule),
    },
/*
    {
        path      : 'auth',
        loadChildren: () => import('./routes/auth/auth.module').then(m => m.AuthModule)
    },
    {
        path      : 'mapa',
        loadChildren: () => import('./routes/mapa/mapa.module').then(m => m.MapaModule)
    },*/
    {
        path      : '**',
        redirectTo: '',
    }
    
        
];

@NgModule({
    declarations: [
        AppComponent,  
    ],
    imports     : [
        BrowserModule,
        BrowserAnimationsModule,
        HttpClientModule,
        RouterModule.forRoot(appRoutes,{useHash:false}),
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
        SampleModule,
        MapaModule,
        AuthModule,

        //extensions
        MaterialExtensionsModule
    ],
    bootstrap   : [
        AppComponent
    ],
    providers: [{provide: HTTP_INTERCEPTORS, useClass:DefaultInterceptor, multi: true}]
})
export class AppModule
{
}

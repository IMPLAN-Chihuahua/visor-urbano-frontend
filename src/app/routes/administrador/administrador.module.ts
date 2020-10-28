import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { FuseSharedModule } from '@fuse/shared.module';

import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { MtxGridModule } from '@ng-matero/extensions/data-grid';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { UsuariosComponent } from './usuarios/usuarios.component';
import { DialogUserComponent } from './usuarios/dialog-user/dialog-user.component';

const routes = [
    {
        path     : 'usuarios',
        component: UsuariosComponent
    },
];

@NgModule({
    declarations: [
        UsuariosComponent,
        DialogUserComponent,
        
    ],
    imports     : [
        RouterModule.forChild(routes),

        TranslateModule,

        FuseSharedModule,
        
        MtxGridModule,
        NgxDatatableModule,

        MatButtonModule,
        MatCheckboxModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
    ],
    exports     : [
        UsuariosComponent
    ]
    ,
    entryComponents: [
        DialogUserComponent
    ]
})

export class AdministradorModule
{
}

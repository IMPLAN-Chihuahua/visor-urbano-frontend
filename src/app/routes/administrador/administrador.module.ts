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
<<<<<<< HEAD
import { GiroListComponent } from './giro/giro-list/giro-list.component';
=======
import { DialogUserComponent } from './usuarios/dialog-user/dialog-user.component';
>>>>>>> a1393fdc9c9cf678ca327ae13b0b1100bdd23b24

const routes = [
    {
        path     : 'usuarios',
        component: UsuariosComponent
    },
    {
        path     : 'giros',
        component: GiroListComponent
    },
];

@NgModule({
    declarations: [
        UsuariosComponent,
<<<<<<< HEAD
        GiroListComponent        
=======
        DialogUserComponent,
        
>>>>>>> a1393fdc9c9cf678ca327ae13b0b1100bdd23b24
    ],
    imports     : [
        RouterModule.forChild(routes),
        TranslateModule,
        FuseSharedModule,    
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

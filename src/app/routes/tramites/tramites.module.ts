import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { FuseSharedModule } from '@fuse/shared.module';
import { NgxCopilotModule } from  'ngx-copilot';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { MtxGridModule } from '@ng-matero/extensions/data-grid';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { ScrollToModule } from '@nicky-lenaers/ngx-scroll-to';

import { TramitesComponent } from './tramites.component';
import { ListComponent } from './list/list.component';


const routes = [
  { path: '', component: TramitesComponent }
];

@NgModule({
  declarations: [TramitesComponent, ListComponent],
  imports: [
        CommonModule,
        TranslateModule,
        FuseSharedModule,
        MtxGridModule,
        NgxDatatableModule,
        MatButtonModule,
        MatCheckboxModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        CommonModule,
        NgxCopilotModule,
        ScrollToModule.forRoot(),
        RouterModule.forChild(routes)
  ]
})
export class TramitesModule { }

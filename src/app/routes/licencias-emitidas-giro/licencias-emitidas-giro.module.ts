import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LicenciasEmitidasListComponent } from './licencias-emitidas-list/licencias-emitidas-list.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MtxGridModule } from '@ng-matero/extensions';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MaterialModule } from '../../material.module';
import {MatTooltipModule} from '@angular/material/tooltip';

const routes = [

  { path: '', component: LicenciasEmitidasListComponent },
];
@NgModule({
  declarations: [LicenciasEmitidasListComponent],
  imports: [
    CommonModule,
    MatCardModule,
    MtxGridModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatToolbarModule,
    MatSlideToggleModule,
    ReactiveFormsModule,
    MatTooltipModule,
    RouterModule.forChild(routes)
  ]
})
export class LicenciasEmitidasGiroModule { }

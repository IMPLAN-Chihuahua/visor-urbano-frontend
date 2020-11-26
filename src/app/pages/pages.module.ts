import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { CommonModule } from '@angular/common';
import { LandingComponent } from './landing/landing.component';
import { HeaderComponent } from './navigation/header/header.component';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FlexLayoutModule, GridModule } from '@angular/flex-layout';
import { MatGridListModule } from '@angular/material/grid-list';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from 'app/material.module';
import { MatListModule } from '@angular/material/list';
import { ContentComponent } from './navigation/content/content.component';





const routes = [
  {
      path     : 'landing',
      component: LandingComponent
  },
]

@NgModule({
  declarations: [
    LandingComponent,
    HeaderComponent,
    ContentComponent
  ],
  imports: [
    RouterModule.forChild(routes),
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,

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

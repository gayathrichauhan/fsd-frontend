import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/layout/header/header.component';
import { FooterComponent } from './components/layout/footer/footer.component';
import { LandingComponent } from './components/layout/landing/landing.component';
import {RouterLink} from '@angular/router';



@NgModule({
    declarations: [
        HeaderComponent,
        FooterComponent,
        LandingComponent
    ],
  exports: [
    FooterComponent,
    LandingComponent,
    HeaderComponent
  ],
  imports: [
    CommonModule,
    RouterLink
  ]
})
export class CoreModule { }

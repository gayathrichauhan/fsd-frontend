import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {LandingComponent} from './core/components/layout/landing/landing.component';
import {LoginComponent} from './auth/components/auth/login/login.component';
import {RegisterComponent} from './auth/components/auth/register/register.component';

const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent,
  },

  {

    path: '',

    component: LandingComponent,

  },

  {

    path: 'auth',

    loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule),

  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

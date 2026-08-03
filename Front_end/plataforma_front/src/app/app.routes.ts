import { Routes } from '@angular/router';
import { Login } from './pages/login/login';


import {Register} from './pages/register/register';

import { Admin } from './pages/admin/admin';

export const routes: Routes = [
  { path: 'login', component: Login },
  {path: 'admin', component: Admin},

  {path: 'register', component: Register},
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];
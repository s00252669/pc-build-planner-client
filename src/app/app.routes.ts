import { Routes } from '@angular/router';
import { PartList } from './pages/part-list/part-list';
import { PartForm } from './features/parts/pages/part-form/part-form';
import { Login } from './features/auth/pages/login/login';
import { Register } from './features/auth/pages/register/register';
import { authGuard } from '../core/auth/auth-guard';

export const routes: Routes = [
  { path: 'parts', component: PartList },
  { path: 'parts/new', component: PartForm, canActivate: [authGuard] },
  { path: 'parts/:id/edit', component: PartForm, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: '', redirectTo: 'parts', pathMatch: 'full' },
];

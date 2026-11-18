import { Routes } from '@angular/router';
import { PartList } from './pages/part-list/part-list';

export const routes: Routes = [
  { path: 'parts', component: PartList },
  { path: '', redirectTo: 'parts', pathMatch: 'full' },
];

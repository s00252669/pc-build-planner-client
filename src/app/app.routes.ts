import { Routes } from '@angular/router';
import { PartList } from './pages/part-list/part-list';
import { PartForm } from './features/parts/pages/part-form/part-form';

export const routes: Routes = [
  { path: 'parts', component: PartList },
  { path: 'parts/new', component: PartForm },
  { path: 'parts/:id/edit', component: PartForm },
  { path: '', redirectTo: 'parts', pathMatch: 'full' },
];

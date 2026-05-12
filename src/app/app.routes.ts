import { Routes } from '@angular/router';
import { CatalegPageComponent } from './pages/cataleg-page/cataleg-page.component';
import { CercaComponent } from './pages/cerca/cerca.component';
import { DetallComponent } from './pages/detall/detall.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'cataleg', pathMatch: 'full' },
  { path: 'cataleg', component: CatalegPageComponent,  title: 'Catàleg d\'elements' },
  { path: 'cerca', component: CercaComponent, title: 'Cerca d\'elements'},
  { path: 'detall/:id', component: DetallComponent, title: 'Detall component' },
  { path: 'preferits', loadComponent:() => import('./pages/preferits/preferits.component').then(c => c.PreferitsComponent), title: 'Els meus preferits', canActivate: [authGuard] },
  { path: 'login', component: LoginComponent, title: 'Login' },
  { path: '**', redirectTo: 'cataleg' }
];
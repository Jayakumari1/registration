import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login'; 
import { RegisterComponent } from './pages/register/register';
import { CompleteComponent } from './pages/complete/complete';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'complete', component: CompleteComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' }, 
  { path: '**', redirectTo: '/login' } 
];
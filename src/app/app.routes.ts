import { Routes } from '@angular/router';
import { UserComponent } from './user.component';
import { LoginComponent } from './login.component';
import { RegisterComponent } from './register.component';
import { PersonProfileComponent } from './person-profile.component';
import { RegistrarTutoriaComponent } from './tutoring-example.component';

import { authGuard } from './auth.guard';
import { roleGuard } from './role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'RegistrarTutoriaComponent', component: RegistrarTutoriaComponent },
  { path: 'registrar-tutoria', component: RegistrarTutoriaComponent },
  { path: 'users', component: UserComponent, canActivate: [authGuard] },
  { path: 'profile/:userId', component: PersonProfileComponent, canActivate: [authGuard] },

  { path: 'dashboard-teacher', loadComponent: () => import('./dashboard-teacher.component').then(m => m.DashboardTeacherComponent), canActivate: [authGuard, roleGuard], data: { roles: ['docente', 'teacher'] } },
  { path: '**', redirectTo: 'login' },
];

import { Route } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Route[] = [
  {
    path: '',
    redirectTo: 'tasks',
    pathMatch: 'full',
  },
  {
    path: 'tasks',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/tasks/pages/task-list/task-list.page').then(
        m => m.TaskListPage
      ),
  },
  {
    path: 'tasks/new',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/tasks/pages/task-form/task-form.page').then(
        m => m.TaskFormPage
      ),
  },
  {
    path: 'tasks/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/tasks/pages/task-form/task-form.page').then(
        m => m.TaskFormPage
      ),
  },
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./features/auth/pages/login/login.page').then(
        m => m.LoginPage
      ),
  },
];
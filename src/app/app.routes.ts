import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home')
        .then(m => m.HomeComponent)
  },

  {
    path: 'project/:name',
    loadComponent: () =>
      import('./pages/project/project')
        .then(m => m.ProjectComponent)
  },

  {
    path: 'settings/:name',
    loadComponent: () =>
      import('./pages/settings/settings')
        .then(m => m.SettingsComponent)
  },

  {
    path: 'compile-settings/:name',
    loadComponent: () =>
      import('./pages/compile-settings/compile-settings')
        .then(m => m.CompileSettingsComponent)
  }

];
import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'remote',
  },
  {
    path: 'remote',
    loadComponent: () => loadRemoteModule('remote-app', './Component').then((module) => module.App),
  },
];

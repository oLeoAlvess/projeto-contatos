import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },

  {
    path: 'adicionar',
    loadComponent: () =>
      import('./adicionar/adicionar.page').then((m) => m.AdicionarPage),
  },
  {
    path: 'listar-contatos',
    loadComponent: () =>
      import('./listar-contatos/listar-contatos.page').then(
        (m) => m.ListarContatosPage
      ),
  },
];

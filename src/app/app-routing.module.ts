import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'cadastro-comprador',
    loadChildren: () => import('./pages/cadastro-comprador/cadastro-comprador.module').then( m => m.CadastroCompradorPageModule)
  },
  {
    path: 'listar-compradores',
    loadChildren: () => import('./pages/listar-compradores/listar-compradores.module').then( m => m.ListarCompradoresPageModule)
  },
  {
    path: 'cadastro-produto',
    loadChildren: () => import('./pages/cadastro-produto/cadastro-produto.module').then( m => m.CadastroProdutoPageModule)
  },
  {
    path: 'listar-produtos',
    loadChildren: () => import('./pages/listar-produtos/listar-produtos.module').then( m => m.ListarProdutosPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
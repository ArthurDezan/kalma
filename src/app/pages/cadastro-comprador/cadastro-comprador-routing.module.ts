import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CadastroCompradorPage } from './cadastro-comprador.page';

const routes: Routes = [
  {
    path: '',
    component: CadastroCompradorPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CadastroCompradorPageRoutingModule {}

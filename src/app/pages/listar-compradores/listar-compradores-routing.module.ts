import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ListarCompradoresPage } from './listar-compradores.page';

const routes: Routes = [
  {
    path: '',
    component: ListarCompradoresPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListarCompradoresPageRoutingModule {}

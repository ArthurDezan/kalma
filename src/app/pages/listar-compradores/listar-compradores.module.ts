import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ListarCompradoresPageRoutingModule } from './listar-compradores-routing.module';

import { ListarCompradoresPage } from './listar-compradores.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ListarCompradoresPageRoutingModule
  ],
  declarations: [ListarCompradoresPage]
})
export class ListarCompradoresPageModule {}

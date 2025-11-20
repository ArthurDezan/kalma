import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CadastroCompradorPageRoutingModule } from './cadastro-comprador-routing.module';

import { CadastroCompradorPage } from './cadastro-comprador.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CadastroCompradorPageRoutingModule
  ],
  declarations: [CadastroCompradorPage]
})
export class CadastroCompradorPageModule {}

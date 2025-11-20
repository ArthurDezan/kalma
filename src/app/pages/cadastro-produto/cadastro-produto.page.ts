import { Component, OnInit } from '@angular/core';
// Importação com caminho relativo correto
import { ApiService } from '../../services/api';
import { ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro-produto',
  templateUrl: './cadastro-produto.page.html',
  styleUrls: ['./cadastro-produto.page.scss'],
  standalone: false,
})
export class CadastroProdutoPage implements OnInit {

  produto = {
    nome: '',
    valor: '' // Inicializa vazio
  };

  constructor(
    private api: ApiService,
    private toastController: ToastController,
    private router: Router
  ) { }

  ngOnInit() {
  }

  salvar() {
    // Validação simples
    if (!this.produto.nome || !this.produto.valor) {
      this.exibirMensagem('Preencha nome e valor!');
      return;
    }

    this.api.salvarProduto(this.produto).subscribe(
      async (resposta: any) => {
        await this.exibirMensagem('Produto salvo com sucesso!');
        this.limparFormulario();
      },
      async (erro: any) => {
        console.error(erro);
        await this.exibirMensagem('Erro ao salvar produto.');
      }
    );
  }

  async exibirMensagem(texto: string) {
    const toast = await this.toastController.create({
      message: texto,
      duration: 2000,
      position: 'bottom'
    });
    toast.present();
  }

  limparFormulario() {
    this.produto = { nome: '', valor: '' };
  }

}
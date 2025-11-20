import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-listar-produtos',
  templateUrl: './listar-produtos.page.html',
  styleUrls: ['./listar-produtos.page.scss'],
  standalone: false,
})
export class ListarProdutosPage implements OnInit {

  listaProdutos: any[] = [];

  constructor(
    private api: ApiService,
    private alertController: AlertController
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.carregarDados();
  }

  carregarDados(event?: any) {
    // Lógica segura para pegar o texto da busca
    let termo = '';
    if (event && event.target && event.target.value) {
      termo = event.target.value;
    } else if (event && event.detail && event.detail.value) {
      termo = event.detail.value;
    }

    this.api.getProdutos(termo).subscribe(
      (dados: any) => {
        this.listaProdutos = dados;
      },
      (erro: any) => console.error(erro)
    );
  }

  async excluir(produto: any) {
    const alert = await this.alertController.create({
      header: 'Excluir Produto',
      message: `Tem certeza que deseja apagar <strong>${produto.nome}</strong>?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Sim, excluir',
          handler: () => {
            this.api.excluirProduto(produto.id).subscribe(() => {
              // Atualiza a lista visualmente removendo o item
              this.listaProdutos = this.listaProdutos.filter(p => p.id !== produto.id);
            });
          }
        }
      ]
    });
    await alert.present();
  }

  formatarPreco(valor: any) {
    // Converte para número, fixa 2 decimais e troca ponto por vírgula
    return Number(valor).toFixed(2).replace('.', ',');
  }

}
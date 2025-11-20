import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api';
import { AlertController } from '@ionic/angular'; // IMPORTAR ISSO

@Component({
  selector: 'app-listar-compradores',
  templateUrl: './listar-compradores.page.html',
  styleUrls: ['./listar-compradores.page.scss'],
  standalone: false,
})
export class ListarCompradoresPage implements OnInit {

  listaCompradores: any[] = [];

  // INJETAR O ALERT CONTROLLER
  constructor(
    private api: ApiService,
    private alertController: AlertController 
  ) { }

  ngOnInit() {}

  ionViewWillEnter() {
    this.carregarDados();
  }

  carregarDados(event?: any) {
    // ... (código igual ao que fizemos antes) ...
    let termo = event?.target?.value || '';
    this.api.getCompradores(termo).subscribe(
      (dados: any) => this.listaCompradores = dados,
      (erro: any) => console.error(erro)
    );
  }

  // NOVA FUNÇÃO DE EXCLUIR
  async excluir(cliente: any) {
    const alert = await this.alertController.create({
      header: 'Atenção!',
      message: `Deseja realmente excluir <strong>${cliente.nome}</strong>?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Sim, excluir',
          handler: () => {
            // Se clicar em Sim, chama a API
            this.deletarConfirmado(cliente.id);
          }
        }
      ]
    });

    await alert.present();
  }

  deletarConfirmado(id: any) {
    this.api.excluirComprador(id).subscribe(
      () => {
        // Remove visualmente da lista sem precisar recarregar tudo da internet
        this.listaCompradores = this.listaCompradores.filter(c => c.id !== id);
      },
      (erro) => {
        console.error('Erro ao excluir', erro);
      }
    );
  }

}
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api'; // Importar nosso serviço
import { ToastController } from '@ionic/angular'; // Para mostrar mensagem de sucesso
import { Router } from '@angular/router'; // Para navegar para outra tela

@Component({
  selector: 'app-cadastro-comprador',
  templateUrl: './cadastro-comprador.page.html',
  styleUrls: ['./cadastro-comprador.page.scss'],
  standalone: false,
})
export class CadastroCompradorPage implements OnInit {

  // Objeto para guardar os dados do formulário
  comprador = {
    nome: '',
    telefone: '',
    endereco: ''
  };

  constructor(
    private api: ApiService,
    private toastController: ToastController,
    private router: Router
  ) { }

  ngOnInit() {
  }

  // Função chamada ao clicar no botão
  salvar() {
    // Validação simples
    if (!this.comprador.nome || !this.comprador.telefone) {
      this.exibirMensagem('Preencha nome e telefone!');
      return;
    }

    // Chama a API
    this.api.salvarComprador(this.comprador).subscribe(
      async (resposta) => {
        // Deu certo
        await this.exibirMensagem('Comprador salvo com sucesso!');
        this.limparFormulario();
        // Opcional: voltar para a home
        // this.router.navigate(['/home']); 
      },
      async (erro) => {
        // Deu erro
        console.error(erro);
        await this.exibirMensagem('Erro ao salvar. Verifique a API.');
      }
    );
  }

  // Função auxiliar para mostrar o Toast (mensagem na tela)
  async exibirMensagem(texto: string) {
    const toast = await this.toastController.create({
      message: texto,
      duration: 2000, // 2 segundos
      position: 'bottom'
    });
    toast.present();
  }

  limparFormulario() {
    this.comprador = { nome: '', telefone: '', endereco: '' };
  }

}
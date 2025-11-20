import { Component } from '@angular/core';
import { NavController } from '@ionic/angular'; // Importação correta

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor(private navCtrl: NavController) {}

  navegar(url: string) {
    // TRUQUE: Tira o foco do botão para não travar a animação
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    // Pequeno atraso para garantir a fluidez
    setTimeout(() => {
      this.navCtrl.navigateForward(url);
    }, 50);
  }

}
import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor(private navCtrl: NavController) {}

  navegar(url: string) {
    // 1. Remove o foco do botão que foi clicado
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    // 2. Dá um pequeno tempo para o navegador processar (50ms)
    setTimeout(() => {
      this.navCtrl.navigateForward(url);
    }, 50);
  }

}
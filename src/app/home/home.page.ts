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
    // Remove o foco do botão para evitar travamento da tela
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    
    // Navega para a próxima página
    setTimeout(() => {
      this.navCtrl.navigateForward(url);
    }, 50);
  }

}
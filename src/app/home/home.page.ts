import { Component } from '@angular/core';
import { Router } from '@angular/router'; // 1. Importar o Roteador

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  // 2. Injetar o roteador no construtor
  constructor(private router: Router) {}

  // 3. Criar a função que força a mudança de página
  navegar(url: string) {
    this.router.navigate([url]);
  }

}
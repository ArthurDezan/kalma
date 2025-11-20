import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://192.168.0.120:3000';

  constructor(private http: HttpClient) { }

  // --- CORREÇÃO AQUI ---
  // Antes estava: getCompradores() { ... }
  // Agora deve ficar assim:
  getCompradores(telefone: string = ''): Observable<any> {
    // Adicionamos ?telefone=... na URL
    return this.http.get(`${this.apiUrl}/compradores?telefone=${telefone}`);
  }
  // ---------------------

  salvarComprador(dados: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/compradores`, dados);
  }

  getProdutos(nome: string = ''): Observable<any> {
    return this.http.get(`${this.apiUrl}/produtos?nome=${nome}`);
  }

  salvarProduto(dados: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/produtos`, dados);
  }

  excluirProduto(id: any): Observable<any> {
    return this.http.delete(`${this.apiUrl}/produtos/${id}`);
  }
 
  excluirComprador(id: any): Observable<any> {
    return this.http.delete(`${this.apiUrl}/compradores/${id}`);
  }
} 

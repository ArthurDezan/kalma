import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CadastroCompradorPage } from './cadastro-comprador.page';

describe('CadastroCompradorPage', () => {
  let component: CadastroCompradorPage;
  let fixture: ComponentFixture<CadastroCompradorPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CadastroCompradorPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

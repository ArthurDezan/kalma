import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListarCompradoresPage } from './listar-compradores.page';

describe('ListarCompradoresPage', () => {
  let component: ListarCompradoresPage;
  let fixture: ComponentFixture<ListarCompradoresPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ListarCompradoresPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

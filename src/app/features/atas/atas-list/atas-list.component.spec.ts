import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtasListComponent } from './atas-list.component';

// Testes do AtasListComponent: criação básica do componente
describe('AtasListComponent', () => {
  let component: AtasListComponent;
  let fixture: ComponentFixture<AtasListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtasListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtasListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // Verifica se o componente é criado corretamente
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

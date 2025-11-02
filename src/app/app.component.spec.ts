import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

// Testes do AppComponent: criação, título e renderização do cabeçalho
describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  // Verifica se o componente é instanciado com sucesso
  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // Garante que a propriedade de título está definida corretamente
  it(`should have the 'fast-workshops' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('fast-workshops');
  });

  // Confere se o título é renderizado na tela
  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, fast-workshops');
  });
});

import { TestBed } from '@angular/core/testing';

import { MockDataService } from './mock-data.service';

// Testes do MockDataService: criação do serviço
describe('MockDataService', () => {
  let service: MockDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MockDataService);
  });

  // Verifica se o serviço é instanciado corretamente
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

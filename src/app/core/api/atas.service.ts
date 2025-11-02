// Responsabilidade: fornecer dados de Atas/Workshops via API com fallback para mock
// - getAtas: aplica filtros e consulta API quando autenticado; caso contrário usa mock
// - getWorkshopById: tenta backend e recorre ao mock em caso de erro/sem token
// - filterByColaborador: refina resultados por nome de colaborador
import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { MockDataService } from '../data/mock-data.service';
import { Ata } from '../models/ata';
import { Workshop } from '../models/workshop';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AtasService {
  constructor(private api: ApiService, private mock: MockDataService) {}

  getAtas(filters: { workshop?: string; data?: string; colaborador?: string }): Observable<Ata[]> {
    // Se houver token, consulta a API; senão, usa os dados mockados
    if (this.api.token) {
      // Monta query params suportados pelo backend
      const params: Record<string, string> = {};
      if (filters.workshop) params['workshopNome'] = filters.workshop;
      if (filters.data) params['data'] = filters.data;
      return this.api.get<Ata[]>(`/atas`, { params }).pipe(
        // Refina no cliente por colaborador (quando necessário)
        map(list => this.filterByColaborador(list, filters.colaborador)),
        // Fallback: caso a API falhe, utiliza o mock com mesmos filtros
        catchError(() => of(this.filterByColaborador(this.mock.filterAtas(filters), filters.colaborador)))
      );
    }
    // Sem token: retorna mock
    return of(this.filterByColaborador(this.mock.filterAtas(filters), filters.colaborador));
  }

  getWorkshopById(id: number): Observable<Workshop | undefined> {
    if (this.api.token) {
      // Preferencialmente obtém do backend; em erro, recorre ao mock
      return this.api.get<Workshop>(`/workshops/${id}`).pipe(
        map(w => w),
        catchError(() => of(this.mock.getWorkshopById(id)))
      );
    }
    return of(this.mock.getWorkshopById(id));
  }

  private filterByColaborador(atas: Ata[], query?: string): Ata[] {
    // Quando informado, filtra por substring no nome do colaborador (case-insensitive)
    const q = (query || '').trim().toLowerCase();
    if (!q) return atas;
    return atas.filter(a => a.colaboradores.some(c => c.nome.toLowerCase().includes(q)));
  }
}

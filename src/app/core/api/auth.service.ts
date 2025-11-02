// Responsabilidade: gerenciar autenticação via API
// - login: obtém token JWT e o persiste
// - logout: remove token
// - isAuthenticated: indica se há sessão ativa
import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // ApiService fornece POST com/sem autenticação
  constructor(private api: ApiService) {}

  login(username: string, password: string) {
    // Chama endpoint público de login e guarda o token no ApiService
    return this.api.post<{ token: string }>(`/auth/login`, { username, password }, { skipAuth: true })
      .pipe(map(res => {
        this.api.token = res.token; // persiste JWT
        return res.token; // retorna para uso imediato se necessário
      }));
  }

  logout() {
    // Encerra sessão removendo token
    this.api.token = null;
  }

  isAuthenticated(): boolean {
    // Verdadeiro quando existe JWT válido no storage
    return !!this.api.token;
  }
}

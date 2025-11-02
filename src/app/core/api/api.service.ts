// Responsabilidade: encapsula chamadas HTTP à API (baseUrl, headers com JWT) e
// fornece métodos genéricos GET/POST com autenticação opcional.
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  // URL base da API (ajuste conforme ambiente)
  readonly baseUrl = 'http://localhost:8080/api';

  // HttpClient injeta cliente HTTP do Angular
  constructor(private http: HttpClient) {}

  get token(): string | null {
    // Lê o JWT persistido no navegador
    return localStorage.getItem('jwt');
  }

  set token(value: string | null) {
    // Salva ou remove o JWT do storage
    if (value) localStorage.setItem('jwt', value); else localStorage.removeItem('jwt');
  }

  headersAuth(): HttpHeaders {
    // Gera headers com Authorization quando houver token
    const t = this.token;
    return new HttpHeaders(t ? { Authorization: `Bearer ${t}` } : {});
  }

  get<T>(path: string, options: { params?: Record<string, string> } = {}) {
    // GET tipado com headers e params opcionais
    const headers = this.headersAuth();
    return this.http.get<T>(`${this.baseUrl}${path}` , { headers, params: options.params });
  }

  post<T>(path: string, body: any, opts: { skipAuth?: boolean } = {}) {
    // POST tipado; pode pular auth para endpoints públicos (ex.: login)
    const headers = opts.skipAuth ? new HttpHeaders() : this.headersAuth();
    return this.http.post<T>(`${this.baseUrl}${path}`, body, { headers });
  }
}

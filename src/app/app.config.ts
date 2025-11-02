// Responsabilidade: configuração principal da aplicação Angular (providers globais)
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    // Otimiza detecção de mudanças em eventos
    provideZoneChangeDetection({ eventCoalescing: true }),
    // Registro de rotas da aplicação
    provideRouter(routes),
    // Habilita hidratação do lado do cliente (SSR)
    provideClientHydration(),
    // Disponibiliza HttpClient para serviços
    provideHttpClient(),
  ]
};

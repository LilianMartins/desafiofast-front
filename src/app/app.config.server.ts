// Responsabilidade: extender a configuração do app para execução no servidor (SSR)
import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';

const serverConfig: ApplicationConfig = {
  providers: [
    // Habilita recursos específicos de renderização no servidor
    provideServerRendering()
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);

// Responsabilidade: componente shell da aplicação (navbar + outlet de rotas)
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <!-- Barra de navegação superior com logo e título -->
    <div class="navbar bg-neutral text-neutral-content shadow-sm">
      <div class="container mx-auto px-4">
        <div class="flex-1">
          <a routerLink="/" class="flex items-center gap-3 text-lg font-semibold">
            <img src="/favicon.jpg" alt="FAST" class="h-8 w-auto rounded" />
            <span>FAST Soluções · Workshops</span>
          </a>
        </div>
      </div>
    </div>
    <!-- Ponto de injeção das páginas -->
    <router-outlet />
  `,
})
export class AppComponent {
  // Título padrão usado em exemplos/demonstração
  title = 'fast-workshops';
}

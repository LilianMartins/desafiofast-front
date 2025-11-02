// Responsabilidade: definir as rotas públicas da aplicação
import { Routes } from '@angular/router';
import { AtasListComponent } from './features/atas/atas-list/atas-list.component';
import { WorkshopDetailsComponent } from './features/workshops/workshop-details/workshop-details.component';
import { LoginComponent } from './features/auth/login/login.component';

export const routes: Routes = [
  // Redireciona raiz para login
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  // Tela de autenticação/registro local
  { path: 'login', component: LoginComponent },
  // Listagem e filtro de atas + gráficos
  { path: 'atas', component: AtasListComponent },
  // Detalhes de um workshop específico
  { path: 'workshops/:id', component: WorkshopDetailsComponent },
  // Qualquer rota desconhecida volta para login
  { path: '**', redirectTo: 'login' },
];

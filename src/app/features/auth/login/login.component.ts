import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/api/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-[calc(100vh-64px)] bg-gradient-to-br from-neutral/90 via-base-200 to-base-300 flex items-center justify-center p-4 sm:p-6 md:p-10">
      <section class="w-full max-w-lg card bg-base-100/95 backdrop-blur-md border border-base-300/70 shadow-2xl rounded-2xl">
        <div class="card-body p-6 sm:p-8 md:p-10">
          <div class="mb-6 flex flex-col items-center text-center gap-3">
            <img src="/favicon.jpg" alt="FAST" class="h-10 w-auto rounded" />
            <div>
              <h3 class="card-title text-2xl md:text-3xl"><span class="text-primary">FAST</span> Acesso</h3>
              <p class="text-base-content/70">Informe suas credenciais para continuar</p>
            </div>
          </div>

          <form #form="ngForm" (ngSubmit)="login()" class="flex flex-col gap-6">
            <div class="form-control">
              <label class="label" for="usuario"><span class="label-text text-base-content/80">Usuário</span></label>
              <div class="relative">
                <span class="pointer-events-none absolute inset-y-0 left-0 pl-4 flex items-center text-base-content/50">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
                    <path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5zM4 20c0-3.314 3.582-6 8-6s8 2.686 8 6v1H4v-1z" />
                  </svg>
                </span>
                <input id="usuario" name="usuario" type="text"
                       class="input input-bordered input-lg w-full rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/60 pl-11 pr-4"
                       [(ngModel)]="usuario" #usuarioModel="ngModel" required minlength="3" placeholder="seu.usuario" />
              </div>
              <div class="mt-1 text-sm text-error" *ngIf="usuarioModel.invalid && (usuarioModel.dirty || usuarioModel.touched)">
                <span *ngIf="usuarioModel.errors?.['required']">Informe o usuário.</span>
                <span *ngIf="usuarioModel.errors?.['minlength']">Mínimo de 3 caracteres.</span>
              </div>
            </div>

            <div class="form-control">
              <div class="flex items-center">
                <label class="label" for="senha"><span class="label-text text-base-content/80">Senha</span></label>
                <button type="button" class="ml-auto text-sm link link-hover text-primary" (click)="toggleSenha()">
                  {{ mostrarSenha ? 'Ocultar' : 'Mostrar' }} senha
                </button>
              </div>
              <div class="relative">
                <span class="pointer-events-none absolute inset-y-0 left-0 pl-4 flex items-center text-base-content/50">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
                    <path d="M12 2a5 5 0 00-5 5v3H6a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-1V7a5 5 0 00-5-5zm3 8H9V7a3 3 0 016 0v3z"/>
                  </svg>
                </span>
                <input id="senha" name="senha" [type]="mostrarSenha ? 'text' : 'password'"
                       class="input input-bordered input-lg w-full rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/60 pl-11 pr-4"
                       [(ngModel)]="senha" #senhaModel="ngModel" required minlength="4" placeholder="••••••••" />
              </div>
              <div class="mt-1 text-sm text-error" *ngIf="senhaModel.invalid && (senhaModel.dirty || senhaModel.touched)">
                <span *ngIf="senhaModel.errors?.['required']">Informe a senha.</span>
                <span *ngIf="senhaModel.errors?.['minlength']">Mínimo de 4 caracteres.</span>
              </div>
            </div>

            <div class="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button type="submit" [disabled]="form.invalid"
                      class="btn btn-primary btn-lg rounded-full w-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition disabled:opacity-50">Entrar</button>
              <button type="button" [disabled]="form.invalid"
                      class="btn btn-outline btn-lg rounded-full w-full hover:border-primary hover:text-primary transition disabled:opacity-50" (click)="registrar()">Registrar</button>
            </div>
          </form>
        </div>
      </section>
    </div>
  `,
})
export class LoginComponent {
  usuario = '';
  senha = '';
  mostrarSenha = false;

  constructor(private router: Router, private auth: AuthService) {}

  private readUsers(): Record<string, string> {
    // Lê mapa de usuários salvos localmente (apenas para fallback sem backend)
    try {
      return JSON.parse(localStorage.getItem('users') || '{}');
    } catch {
      return {};
    }
  }

  private writeUsers(users: Record<string, string>) {
    // Persiste mapa de usuários no storage (uso local)
    localStorage.setItem('users', JSON.stringify(users));
  }

  private setCurrentUser(user: string) {
    // Define usuário atual (controle simples de sessão local)
    localStorage.setItem('currentUser', user);
  }

  toggleSenha() {
    // Alterna visibilidade do campo de senha
    this.mostrarSenha = !this.mostrarSenha;
  }

  async login() {
    // Primeiro tenta autenticar via API; se falhar, usa fallback local
    this.auth.login(this.usuario, this.senha).subscribe({
      next: async () => {
        this.setCurrentUser(this.usuario);
        await this.router.navigate(['/atas']);
      },
      error: async () => {
        // Fallback local: valida credenciais armazenadas no navegador
        const users = this.readUsers();
        if (users[this.usuario] && users[this.usuario] === this.senha) {
          this.setCurrentUser(this.usuario);
          await this.router.navigate(['/atas']);
        } else {
          alert('Usuário ou senha inválidos.');
        }
      }
    });
  }

  async registrar() {
    // Registra usuário/senha localmente quando backend não está disponível
    if (!this.usuario || !this.senha) {
      alert('Preencha usuário e senha para registrar.');
      return;
    }
    const users = this.readUsers();
    users[this.usuario] = this.senha;
    this.writeUsers(users);
    this.setCurrentUser(this.usuario);
    await this.router.navigate(['/atas']);
  }
}

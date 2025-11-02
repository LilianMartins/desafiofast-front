# FAST Workshops – Frontend (Angular)

## Sobre o desafio
Construir uma aplicação para gerenciar participação de colaboradores em workshops trimestrais: listar atas, filtrar por colaborador/workshop/data, visualizar detalhes e autenticar usuário (API ou fallback local).

## Ferramentas utilizadas
- Angular 18 (Standalone, SSR opcional com @angular/ssr e Express)
- TailwindCSS + daisyUI (tema “fast”)
- Chart.js (CDN) para gráficos
- RxJS e HttpClient
- Node 18+ (execução), npm

## Testes
- Documentação da API (Swagger no backend): acesse a URL do backend e navegue pela UI do Swagger para testar endpoints.
- Executar localmente:
  - Instalar dependências e iniciar o app (veja “Como executar”).
  - Rodar testes unitários: 'npm test'.
- Observações:
  - Com token válido, a listagem consulta a API 'GET /api/atas?workshopNome&data'.
  - Sem backend/token, usa MOCK em memória para navegação e testes de interface.

## Como executar
1) Instalar dependências
'''bash
npm install
'''

2) Ambiente de desenvolvimento (SPA)
'''bash
npx ng serve --open
# App: http://localhost:4200
'''

3) Produção (build)
'''bash
npx ng build
'''

4) SSR opcional (após build)
'''bash
npm run serve:ssr:fast-workshops
# Servidor SSR Express: http://localhost:4000 (porta configurada em server.ts)
'''

5) Backend (opcional para dados reais)
- Base da API: 'http://localhost:8080/api'
- Autenticação: 'POST /api/auth/login' → '{ token }' (JWT)
- Atas: 'GET /api/atas?workshopNome&data'

## Histórias de usuário
Gestão de Atas e Workshops:
- Eu, como usuário, quero visualizar uma lista de atas para acompanhar as participações em workshops.
- Eu, como usuário, quero filtrar atas por colaborador, nome do workshop e data para localizar informações rapidamente.
- Eu, como usuário, quero ver detalhes de um workshop (descrição, data, participantes) para entender seu contexto.

Autenticação e Sessão:
- Eu, como usuário não autenticado, quero me autenticar via API para acessar dados reais.
- Eu, como usuário sem backend disponível, quero registrar/login localmente para navegar e testar a interface.
- Eu, como usuário autenticado, quero manter minha sessão ativa para não precisar refazer login a cada navegação.

Relatórios e Visualizações:
- Eu, como usuário, quero visualizar gráficos com participações por colaborador e por workshop para análise rápida.

## Solução
Angular 18, Tailwind/daisyUI, Chart.js e SSR opcional:

Justificativa:
- Angular fornece arquitetura robusta e modular (rotas, DI, HttpClient), ideal para escalar recursos como filtros, gráficos e SSR.
- Tailwind + daisyUI agilizam a criação de UI consistente e responsiva com tema custom “fast”.
- Chart.js via CDN evita dependências adicionais e simplifica a entrega de gráficos.
- SSR opcional (Express + @angular/ssr) melhora SEO/performance inicial se necessário.

Defesa técnica:
- Standalone Components reduzem boilerplate e simplificam composição.
- Tema centralizado em tailwind.config.js garante consistência visual.
- Fallback inteligente no 'AtasService': consulta API quando há token; caso contrário, utiliza 'MockDataService' mantendo a experiência funcional.

Pipeline e Implantação (sugestão):
- CI/CD com GitHub Actions/Jenkins para build, testes e deploy estático (SPA) ou SSR em Node.
- Hospedagem SPA: Netlify/Vercel/GitHub Pages.
- SSR: instância Node (EC2, Railway, Render etc.).

## Estrutura do projeto (resumo)
'''
src/
 app/
     core/ (api, data mock, models)
     features/ (auth, atas, workshops)
     app.routes.ts | app.config.ts | app.component.ts
    index.html (Chart.js via CDN)
    styles.css (Tailwind)
    tailwind.config.js (tema “fast”)
'''

## Endpoints (para o backend)
- POST '/api/auth/login' → '{ token }'
- GET '/api/atas?workshopNome&data'

## Scripts úteis
'''bash
npm start                  # ng serve (dev)
npm run build              # build produção
npm test                  
npm run serve:ssr:fast-workshops  # serve SSR (após build)
'''


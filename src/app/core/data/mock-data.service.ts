import { Injectable } from '@angular/core';
import { Colaborador } from '../../core/models/colaborador';
import { Workshop } from '../../core/models/workshop';
import { Ata } from '../../core/models/ata';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  // Base de colaboradores estática para uso em desenvolvimento
  private colaboradores: Colaborador[] = [
    { id: 1, nome: 'Ana Silva' },
    { id: 2, nome: 'Bruno Santos' },
    { id: 3, nome: 'Carla Souza' },
    { id: 4, nome: 'Diego Alves' },
    { id: 5, nome: 'Elisa Ramos' },
    { id: 6, nome: 'Felipe Lima' },
    { id: 7, nome: 'Gabriela Rocha' },
    { id: 8, nome: 'Henrique Costa' },
    { id: 9, nome: 'Isabela Nunes' },
    { id: 10, nome: 'João Pedro' },
  ];

  // Workshops de exemplo com participantes referenciados por ID
  private workshops: Workshop[] = [
    {
      id: 101,
      nome: 'Angular Avançado',
      dataRealizacao: '2025-01-15',
      descricao: 'Boas práticas, standalone components e performance.',
      participantes: [1, 2, 3].map(id => this.colaboradores.find(c => c.id === id)!)
    },
    {
      id: 102,
      nome: 'UX para Devs',
      dataRealizacao: '2025-04-20',
      descricao: 'Princípios de UX e UI para aplicações corporativas.',
      participantes: [2, 4, 5].map(id => this.colaboradores.find(c => c.id === id)!)
    },
    {
      id: 103,
      nome: 'DevOps Essentials',
      dataRealizacao: '2025-07-10',
      descricao: 'Integração contínua, deploy e observabilidade.',
      participantes: [1, 3, 5].map(id => this.colaboradores.find(c => c.id === id)!)
    },
    {
      id: 104,
      nome: 'Docker na Prática',
      dataRealizacao: '2025-02-12',
      descricao: 'Containers, imagens e registries.',
      participantes: [1, 4, 6, 7].map(id => this.colaboradores.find(c => c.id === id)!)
    },
    {
      id: 105,
      nome: 'Kubernetes Essentials',
      dataRealizacao: '2025-03-18',
      descricao: 'Pods, deployments e services.',
      participantes: [2, 3, 6, 8].map(id => this.colaboradores.find(c => c.id === id)!)
    },
    {
      id: 106,
      nome: 'Clean Architecture',
      dataRealizacao: '2025-05-05',
      descricao: 'Arquitetura limpa e separação de camadas.',
      participantes: [1, 5, 7, 9].map(id => this.colaboradores.find(c => c.id === id)!)
    },
    {
      id: 107,
      nome: 'TDD e Testes',
      dataRealizacao: '2025-06-15',
      descricao: 'TDD, jest e estratégias de teste.',
      participantes: [3, 4, 6, 10].map(id => this.colaboradores.find(c => c.id === id)!)
    },
    {
      id: 108,
      nome: 'Acessibilidade Web',
      dataRealizacao: '2025-08-22',
      descricao: 'Boas práticas de a11y para web.',
      participantes: [2, 5, 7, 9].map(id => this.colaboradores.find(c => c.id === id)!)
    },
    {
      id: 109,
      nome: 'Observabilidade 101',
      dataRealizacao: '2025-09-10',
      descricao: 'Logs, métricas e tracing.',
      participantes: [1, 3, 8, 10].map(id => this.colaboradores.find(c => c.id === id)!)
    },
    {
      id: 110,
      nome: 'Angular Avançado',
      dataRealizacao: '2025-10-05',
      descricao: 'Atualização: performance e sinalização.',
      participantes: [1, 2, 6, 9].map(id => this.colaboradores.find(c => c.id === id)!)
    },
    {
      id: 111,
      nome: 'UX para Devs',
      dataRealizacao: '2025-11-14',
      descricao: 'Design tokens e heurísticas.',
      participantes: [2, 4, 7, 10].map(id => this.colaboradores.find(c => c.id === id)!)
    },
    {
      id: 112,
      nome: 'DevOps Essentials',
      dataRealizacao: '2025-12-12',
      descricao: 'Pipelines e automações.',
      participantes: [1, 3, 5, 8].map(id => this.colaboradores.find(c => c.id === id)!)
    },
  ];

  // Gera atas a partir dos workshops (1-para-1)
  private atas: Ata[] = this.workshops.map((w, idx) => ({
    id: idx + 1,
    workshop: w,
    colaboradores: w.participantes,
  }));

  // Retorna cópia das atas mockadas
  getAtas(): Ata[] {
    return [...this.atas];
  }

  // Busca um workshop pelo ID
  getWorkshopById(id: number): Workshop | undefined {
    return this.workshops.find(w => w.id === id);
  }

  // Filtra atas por colaborador, nome do workshop e data exata (YYYY-MM-DD)
  filterAtas(options: { colaborador?: string; workshop?: string; data?: string }): Ata[] {
    const colabQ = (options.colaborador || '').trim().toLowerCase();
    const workQ = (options.workshop || '').trim().toLowerCase();
    const dateQ = (options.data || '').trim();

    return this.atas.filter(ata => {
      const matchesColab = !colabQ || ata.colaboradores.some(c => c.nome.toLowerCase().includes(colabQ));
      const matchesWorkshop = !workQ || ata.workshop.nome.toLowerCase().includes(workQ);
      const matchesDate = !dateQ || ata.workshop.dataRealizacao === dateQ;
      return matchesColab && matchesWorkshop && matchesDate;
    });
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AtasService } from '../../../core/api/atas.service';
import { Ata } from '../../../core/models/ata';

// Responsabilidade: listar e filtrar atas; exibir gráficos de distribuição
// - Filtros por colaborador, workshop e data
// - Gráficos (barras/pizza) com paleta variada
@Component({
  selector: 'app-atas-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './atas-list.component.html',
  styleUrl: './atas-list.component.css'
})
export class AtasListComponent {
  colaborador = '';
  workshop = '';
  data = '';
  atas: Ata[] = [];
  loading = false;
  showGrafico = false;
  private barChart: any | null = null;
  private pieChart: any | null = null;

  constructor(private atasService: AtasService) { this.load(); }

  filtrar() {
    this.load();
  }

  limpar() {
    this.colaborador = '';
    this.workshop = '';
    this.data = '';
    this.load();
  }

  toggleGrafico() {
    this.showGrafico = !this.showGrafico;
    if (this.showGrafico) {
      this.renderCharts();
    } else {
      this.destroyCharts();
    }
  }

  private load() {
    this.loading = true;
    this.atasService.getAtas({
      colaborador: this.colaborador,
      workshop: this.workshop,
      data: this.data,
    }).subscribe({
      next: (res) => { this.atas = res; this.loading = false; this.refreshChartsIfVisible(); },
      error: () => { this.loading = false; }
    });
  }

  private refreshChartsIfVisible() {
    if (this.showGrafico) {
      // Re-renderiza após nova busca
      this.renderCharts();
    }
  }

  private ensureChartsLoaded(): Promise<void> {
    return new Promise(resolve => {
      const check = () => {
        // Biblioteca Chart é carregada via script externo; supressão do tipo é intencional
        // @ts-ignore
        if ((window as any).Chart) return resolve();
        setTimeout(check, 50);
      };
      check();
    });
  }

  private async renderCharts() {
    await this.ensureChartsLoaded();
    this.destroyCharts();

    // Agrega participações por colaborador
    const participacoesPorColab = new Map<string, number>();
    for (const ata of this.atas) {
      for (const c of ata.colaboradores) {
        participacoesPorColab.set(c.nome, (participacoesPorColab.get(c.nome) || 0) + 1);
      }
    }
    const colabLabels = Array.from(participacoesPorColab.keys());
    const colabData = Array.from(participacoesPorColab.values());

    // Agrega quantidade de colaboradores por workshop
    const porWorkshopLabels = this.atas.map(a => a.workshop.nome);
    const porWorkshopData = this.atas.map(a => a.colaboradores.length);

    // Cores: paleta variada (inspirada no tema)
    const palette = [
      '#2563EB', // blue-600 (primary)
      '#22C55E', // green-500 (success)
      '#F59E0B', // amber-500 (warning)
      '#EF4444', // red-500 (error)
      '#8B5CF6', // violet-500
      '#14B8A6', // teal-500 (accent)
      '#F472B6', // pink-400
      '#0EA5E9', // sky-500 (info)
      '#84CC16', // lime-500
      '#EAB308', // yellow-500
      '#D946EF', // fuchsia-500
      '#10B981', // emerald-500
    ];

    // Criação dos gráficos
    const ChartRef: any = (window as any).Chart;
    const barCtx = (document.getElementById('chart-bar') as HTMLCanvasElement)?.getContext('2d');
    const pieCtx = (document.getElementById('chart-pie') as HTMLCanvasElement)?.getContext('2d');
    if (barCtx) {
      this.barChart = new ChartRef(barCtx, {
        type: 'bar',
        data: {
          labels: colabLabels,
          datasets: [{
            label: 'Participações por colaborador',
            data: colabData,
            backgroundColor: colabLabels.map((_, i) => palette[i % palette.length] + 'CC'),
            borderColor: colabLabels.map((_, i) => palette[i % palette.length]),
            borderWidth: 1,
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }
    if (pieCtx) {
      this.pieChart = new ChartRef(pieCtx, {
        type: 'pie',
        data: {
          labels: porWorkshopLabels,
          datasets: [{
            label: 'Colaboradores por workshop',
            data: porWorkshopData,
            backgroundColor: porWorkshopLabels.map((_, i) => palette[i % palette.length]),
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }
  }

  private destroyCharts() {
    if (this.barChart) { this.barChart.destroy(); this.barChart = null; }
    if (this.pieChart) { this.pieChart.destroy(); this.pieChart = null; }
  }

  // Converte valor OKLCH para HEX quando aplicável (fallback seguro)
  private hexFromOkLch(_value: string): string | undefined {
    return '#2AA0FF';
  }
}

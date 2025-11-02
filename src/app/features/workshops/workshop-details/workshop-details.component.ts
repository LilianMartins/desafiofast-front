// Responsabilidade: exibir detalhes de um workshop selecionado pela rota
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MockDataService } from '../../../core/data/mock-data.service';
import { Workshop } from '../../../core/models/workshop';

@Component({
  selector: 'app-workshop-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './workshop-details.component.html',
  styleUrl: './workshop-details.component.css'
})
export class WorkshopDetailsComponent {
  workshop?: Workshop;

  constructor(private route: ActivatedRoute, private data: MockDataService) {
    // Lê o parâmetro de rota ":id" e busca o workshop correspondente
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.workshop = this.data.getWorkshopById(id);
  }
}

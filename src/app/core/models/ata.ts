// Modelo de domínio: representa uma ata de workshop
import { Colaborador } from './colaborador';
import { Workshop } from './workshop';

export interface Ata {
  id: number;                 // Identificador da ata
  workshop: Workshop;         // Workshop associado
  colaboradores: Colaborador[]; // Participantes presentes
}

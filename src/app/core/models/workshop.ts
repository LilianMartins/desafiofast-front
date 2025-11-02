// Modelo de domínio: representa um workshop
import { Colaborador } from './colaborador';

export interface Workshop {
  id: number;                  // Identificador do workshop
  nome: string;                // Nome do workshop
  dataRealizacao: string;      // Data em ISO para simplificar
  descricao: string;           // Descrição breve
  participantes: Colaborador[]; // Participantes confirmados
}

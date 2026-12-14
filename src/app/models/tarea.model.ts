export type TipoFiltro = 'todas' | 'pendientes' | 'completadas';

export type PrioridadTarea = 'baja' | 'media' | 'alta';

export interface Tarea {
  id: number;
  titulo: string;
  prioridad: PrioridadTarea;
  completada: boolean;
}

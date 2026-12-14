import { Injectable } from '@angular/core';
import { PrioridadTarea, Tarea, TipoFiltro } from '../models/tarea.model';

@Injectable({
  providedIn: 'root'
})
export class TaskManagerService {
  private tareas: Tarea[] = [
    {
      id: 1,
      titulo: 'Configurar proyecto Angular Standalone',
      prioridad: 'alta',
      completada: true
    },
    {
      id: 2,
      titulo: 'Migrar vistas a directivas @if y @for',
      prioridad: 'media',
      completada: false
    }
  ];

  private filtroActual: TipoFiltro = 'todas';

  public getTareas(): Tarea[] {
    if (this.filtroActual === 'pendientes') {
      return this.tareas.filter((tarea) => !tarea.completada);
    }
    if (this.filtroActual === 'completadas') {
      return this.tareas.filter((tarea) => tarea.completada);
    }
    return this.tareas;
  }

  public getFiltroActual(): TipoFiltro {
    return this.filtroActual;
  }

  public agregarTarea(titulo: string, prioridad: PrioridadTarea): void {
    const tituloLimpio = titulo.trim();
    if (!tituloLimpio) {
      return;
    }

    const nuevaTarea: Tarea = {
      id: Date.now(),
      titulo: tituloLimpio,
      prioridad: prioridad,
      completada: false
    };

    this.tareas = [...this.tareas, nuevaTarea];
  }

  public cambiarEstado(id: number): void {
    this.tareas = this.tareas.map((tarea) =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    );
  }

  public cambiarFiltro(nuevoFiltro: TipoFiltro): void {
    this.filtroActual = nuevoFiltro;
  }
}

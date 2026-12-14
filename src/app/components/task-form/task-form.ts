import { Component, EventEmitter, Output } from '@angular/core';
import { PrioridadTarea } from '../../models/tarea.model';

export interface NuevaTareaEvento {
  titulo: string;
  prioridad: PrioridadTarea;
}

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskFormComponent {
  @Output() tareaCreada = new EventEmitter<NuevaTareaEvento>();

  public enviarFormulario(
    event: Event,
    inputTitulo: HTMLInputElement,
    selectPrioridad: HTMLSelectElement
  ): void {
    event.preventDefault();

    const titulo = inputTitulo.value.trim();
    if (!titulo) {
      return;
    }

    const prioridad = selectPrioridad.value as PrioridadTarea;

    this.tareaCreada.emit({
      titulo: titulo,
      prioridad: prioridad
    });

    inputTitulo.value = '';
    selectPrioridad.value = 'media';
  }
}

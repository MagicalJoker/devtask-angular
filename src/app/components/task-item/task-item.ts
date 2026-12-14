import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarea } from '../../models/tarea.model';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [],
  templateUrl: './task-item.html',
  styleUrl: './task-item.css'
})
export class TaskItemComponent {
  @Input({ required: true }) tarea!: Tarea;
  @Output() estadoCambiado = new EventEmitter<number>();

  public notificarCambioEstado(): void {
    this.estadoCambiado.emit(this.tarea.id);
  }
}

import { Component } from '@angular/core';
import { TaskManagerService } from './services/task-manager.service';
import { NuevaTareaEvento, TaskFormComponent } from './components/task-form/task-form';
import { TaskFilterComponent } from './components/task-filter/task-filter';
import { TaskItemComponent } from './components/task-item/task-item';
import { Tarea, TipoFiltro } from './models/tarea.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskFormComponent, TaskFilterComponent, TaskItemComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  public cargando: boolean = false;

  constructor(private taskManagerService: TaskManagerService) {}

  public get tareasVisibles(): Tarea[] {
    return this.taskManagerService.getTareas();
  }

  public get filtroActual(): TipoFiltro {
    return this.taskManagerService.getFiltroActual();
  }

  public onAgregarTarea(evento: NuevaTareaEvento): void {
    this.taskManagerService.agregarTarea(evento.titulo, evento.prioridad);
  }

  public onCambiarFiltro(nuevoFiltro: TipoFiltro): void {
    this.taskManagerService.cambiarFiltro(nuevoFiltro);
  }

  public onCambiarEstado(id: number): void {
    this.taskManagerService.cambiarEstado(id);
  }
}

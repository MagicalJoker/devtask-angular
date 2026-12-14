# DevTask - Fase 3 (Arquitectura Standalone en Angular)

## 1. Arquitectura General
En esta fase se ha migrado la aplicación desde la manipulación imperativa del DOM hacia una arquitectura declarativa basada en **Componentes Standalone** y un **Servicio Centralizado** (`TaskManagerService`).

- **`TaskManagerService` (`src/app/services/task-manager.service.ts`)**: Mantiene encapsulados los atributos privados `tareas: Tarea[]` y `filtroActual: TipoFiltro`. Expone los métodos públicos `getTareas()`, `agregarTarea()`, `cambiarEstado()` y `cambiarFiltro()`, actualizando siempre los arrays de forma inmutable.

## 2. Flujo y Paso de Datos entre Componentes

1. **Inyección de Dependencias (`TaskManagerService` -> `AppComponent`)**:
   - `AppComponent` recibe una instancia única del servicio mediante el `constructor` y actúa como componente contenedor que coordina el estado visible de la interfaz.

2. **Comunicación Descendente (`@Input()` — Padre a Hijo)**:
   - `AppComponent` envía `[filtroActivo]="filtroActual"` hacia `TaskFilterComponent` para resaltar visualmente el botón de filtro activo mediante `[class.activo]`.
   - Dentro del bucle `@for (tarea of tareasVisibles; track tarea.id)`, `AppComponent` envía cada objeto individual `[tarea]="tarea"` hacia `TaskItemComponent`.

3. **Comunicación Ascendente (`@Output()` + `EventEmitter` — Hijo a Padre)**:
   - `TaskFormComponent` captura el evento `(submit)` del formulario, lee los campos mediante variables de referencia de plantilla (`#inputTitulo`, `#selectPrioridad`) y emite el evento `(tareaCreada)` hacia `AppComponent`.
   - `TaskFilterComponent` captura el `(click)` en los botones de estado y emite `(filtroCambiado)` con el nuevo `TipoFiltro`.
   - `TaskItemComponent` captura el `(click)` en el botón de acción y emite `(estadoCambiado)` pasando únicamente el `id` numérico de la tarea.

4. **Actualización Declarativa de la Vista**:
   - Al recibir cada evento en `AppComponent`, este delega la operación a `TaskManagerService`. Angular detecta el cambio de estado y actualiza automáticamente el DOM mediante `@if`, `@for` con `track tarea.id` y `[class.completada]`, sin utilizar ningún método manual del DOM.

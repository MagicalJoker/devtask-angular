# DevTask - Fase 3 (Angular Standalone)

## 1. ¿En qué consiste esta fase?

En las fases anteriores (JavaScript Vanilla y TypeScript) teníamos que buscar elementos del HTML a mano con `document.querySelector` e ir creando o modificando etiquetas con `createElement` y `appendChild` cada vez que añadíamos o completábamos una tarea.

En esta **Fase 3** hemos pasado la aplicación a **Angular (arquitectura Standalone)**. La diferencia principal es que ahora ya no tocamos el DOM manualmente: nos centramos en gestionar los datos en TypeScript y Angular se encarga de actualizar el HTML automáticamente cuando esos datos cambian.

---

## 2. Estructura del proyecto

Para no tener todo el código mezclado en un mismo sitio, hemos dividido la aplicación en carpetas según la función de cada archivo dentro de `src/app/`:

* **`models/tarea.model.ts`**: Define la interfaz `Tarea` (con `id`, `titulo`, `prioridad` y `completada`) y los tipos permitidos para los filtros (`TipoFiltro`) y prioridades (`PrioridadTarea`), asegurando que todo esté tipado.
* **`services/task-manager.service.ts`**: Es el servicio central donde se guardan las tareas y el filtro seleccionado. Contiene toda la lógica para leer, añadir, filtrar y cambiar el estado de las tareas.
* **`components/task-form/`**: Componente encargado únicamente del formulario para crear tareas nuevas.
* **`components/task-filter/`**: Componente con los botones (*Todas*, *Pendientes*, *Completadas*) para cambiar el filtro activo.
* **`components/task-item/`**: Componente reutilizable que representa una sola fila de tarea en la lista.
* **`app.ts` y `app.html` (`AppComponent`)**: Componente principal (padre) que une todas las piezas anteriores y coordina la aplicación.

---

## 3. Cómo funciona el paso de datos entre componentes

Uno de los puntos más importantes de Angular es que **los componentes hijos no modifican los datos directamente**. Todo sigue un orden claro entre el servicio, el componente padre (`AppComponent`) y los componentes hijos:

### A. El servicio como almacén único (`TaskManagerService`)
En `TaskManagerService` las propiedades `tareas` y `filtroActual` son `private`. Esto evita que cualquier componente pueda alterar la lista por su cuenta. Para interactuar con los datos, el servicio ofrece métodos públicos (`getTareas()`, `agregarTarea()`, `cambiarEstado()` y `cambiarFiltro()`), actualizando siempre los arrays sin mutarlos directamente (usando el operador spread `...`, `.map()` y `.filter()`).

### B. Inyección en el componente padre (`AppComponent`)
`AppComponent` recibe el servicio a través de su `constructor`:
```typescript
constructor(private taskManagerService: TaskManagerService) {}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { Task, CreateTaskDto, UpdateTaskDto } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  private apiUrl = 'http://localhost:3000/api/tasks';
  private STORAGE_KEY = 'mini-kanban-tasks';

  constructor(private http: HttpClient) {}

  private saveToLocalStorage(tasks: Task[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
  }

  private loadFromLocalStorage(): Task[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  getAllTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl).pipe(
      tap((tasks) => this.saveToLocalStorage(tasks)),
      catchError(() => {
        console.warn(
          'Sin acceso al servidor, cargando tareas desde el almacenamiento local.'
        );
        return of(this.loadFromLocalStorage());
      })
    );
  }

  createTask(taskDto: CreateTaskDto): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, taskDto).pipe(
      tap((newTask) => {
        const tasks = this.loadFromLocalStorage();
        tasks.unshift(newTask);
        this.saveToLocalStorage(tasks);
      }),
      catchError((error) => {
        // Creando ofline con un ID temporal
        console.warn(
          'No se pudo conectar al servidor, creando tarea en modo offline.'
        );
        const offLineTask: Task = {
          id: 'temp-' + Date.now(),
          ...taskDto,
          status: taskDto.status || 'TODO',
          description: taskDto.description || '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        const tasks = this.loadFromLocalStorage();
        tasks.unshift(offLineTask);
        this.saveToLocalStorage(tasks);

        return of(offLineTask);
      })
    );
  }

  updateTask(id: string, taskDto: UpdateTaskDto): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${id}`, taskDto).pipe(
      tap((updatedTask) => {
        const tasks = this.loadFromLocalStorage();
        const index = tasks.findIndex((t) => t.id === id);
        if (index !== -1) {
          tasks[index] = updatedTask;
          this.saveToLocalStorage(tasks);
        }
      }),
      catchError((error) => {
        const tasks = this.loadFromLocalStorage();
        const index = tasks.findIndex((t) => t.id === id);
        if (index !== -1) {
          tasks[index] = { ...tasks[index], ...taskDto } as Task;
          this.saveToLocalStorage(tasks);
          return of(tasks[index]);
        }
        return throwError(() => error);
      })
    );
  }

  deleteTask(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        const tasks = this.loadFromLocalStorage();
        const filtered = tasks.filter((t) => t.id !== id);
        this.saveToLocalStorage(filtered);
      }),
      catchError((error) => {
        const tasks = this.loadFromLocalStorage();
        const filtered = tasks.filter((t) => t.id !== id);
        this.saveToLocalStorage(filtered);
        return of(void 0);
      })
    );
  }

  clearLocalStorage(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }
}

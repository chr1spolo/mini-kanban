import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, transferArrayItem } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatMenuModule } from '@angular/material/menu';
import { HttpResponseBase } from '@angular/common/http';

import { TasksService } from '../../../core/services/tasks.service';
import { Task, TaskStatus } from '../../../core/models/task.model';
import { KanbanColumnComponent } from '../kanban-column/kanban-column.component';
import {
  TaskFormDialogComponent,
  DialogData,
} from '../task-form-dialog/task-form-dialog.component';

import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatToolbarModule,
    MatProgressSpinnerModule,
    MatMenuModule,
    MatDividerModule,
    KanbanColumnComponent,
  ],
  templateUrl: './kanban-board.component.html',
  styleUrl: './kanban-board.component.scss',
})
export class KanbanBoardComponent {
  loading = true;

  todoTasks: Task[] = [];
  inProgressTasks: Task[] = [];
  doneTasks: Task[] = [];

  currentUserEmail: string = '';
  currentUserName: string | null = null;

  isOnline: boolean = navigator.onLine;

  constructor(
    private tasksService: TasksService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUserData();
    this.loadTasks();


    window.addEventListener('online', () => {
      this.isOnline = true;
      this.showMessage('Conexión restaurada', 'success');
      this.loadTasks();
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
      this.showMessage('Sin conexión. Trabajando offline', 'error');
    });
  }

  loadUserData(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.currentUserEmail = user.email;
      this.currentUserName = user.name;
    }
  }

  logout(): void {
    if (confirm('¿Estás seguro de cerrar sesión?')) {
      this.authService.logout().subscribe({
        next: () => {
          this.showMessage('Sesión cerrada', 'success');
          this.router.navigate(['/login']);
        },
        error: (error) => {
          console.error('Error al cerrar sesión:', error);
          this.router.navigate(['/login']);
        },
      });
    }
  }

  loadTasks(): void {
    this.loading = true;
    this.tasksService.getAllTasks().subscribe({
      next: (tasks) => {
        this.organizeTasks(tasks);
        this.loading = false;
      },
      error: (error) => {
        this.showMessage('Error al cargar tareas', 'error');
        console.error(error);
        this.loading = false;
      },
    });
  }

  organizeTasks(tasks: Task[]): void {
    this.todoTasks = tasks.filter((t) => t.status === 'TODO');
    this.inProgressTasks = tasks.filter((t) => t.status === 'IN_PROGRESS');
    this.doneTasks = tasks.filter((t) => t.status === 'DONE');
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(TaskFormDialogComponent, {
      width: '500px',
      data: { mode: 'create' } as DialogData,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.createTask(result);
      }
    });
  }

  openEditDialog(task: Task): void {
    const dialogRef = this.dialog.open(TaskFormDialogComponent, {
      width: '500px',
      data: { task, mode: 'edit' } as DialogData,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.updateTask(result);
      }
    });
  }

  createTask(taskData: any): void {
    this.tasksService.createTask(taskData).subscribe({
      next: (task) => {
        this.loadTasks();
        this.showMessage('Tarea creada exitosamente', 'success');
      },
      error: (error) => {
        if (error instanceof HttpResponseBase && 'error' in error) {
          this.showMessage(
            `Error al crear tarea: ${(error.error as { error: string }).error}`,
            'error'
          );
        } else {
          this.showMessage(
            'Error al crear tarea, intentalo nuevamente.',
            'error'
          );
        }
        console.error(error);
      },
    });
  }

  updateTask(task: Task): void {
    this.tasksService.updateTask(task.id, task).subscribe({
      next: () => {
        this.loadTasks();
        this.showMessage('Tarea actualizada', 'success');
      },
      error: (error) => {
        this.showMessage('Error al actualizar tarea', 'error');
        console.error(error);
      },
    });
  }

  deleteTask(taskId: string): void {
    if (confirm('¿Estás seguro de eliminar esta tarea?')) {
      this.tasksService.deleteTask(taskId).subscribe({
        next: () => {
          this.loadTasks();
          this.showMessage('Tarea eliminada', 'success');
        },
        error: (error) => {
          this.showMessage('Error al eliminar tarea', 'error');
          console.error(error);
        },
      });
    }
  }

  onTaskDropped(event: CdkDragDrop<Task[]>): void {
    if (event.previousContainer === event.container) {
      return;
    }

    const task = event.previousContainer.data[event.previousIndex];

    let newStatus: TaskStatus;
    console.log(event.container.id);
    if (event.container.id === 'todo-list') {
      newStatus = 'TODO';
    } else if (event.container.id === 'in-progress-list') {
      newStatus = 'IN_PROGRESS';
    } else {
      newStatus = 'DONE';
    }

    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );

    this.tasksService.updateTask(task.id, { status: newStatus }).subscribe({
      next: () => {
        this.showMessage('Tarea movida', 'success');
      },
      error: (error) => {
        this.showMessage('Error al mover tarea', 'error');
        console.error(error);
        this.loadTasks();
      },
    });
  }

  showMessage(message: string, type: 'success' | 'error'): void {
    this.snackBar.open(message, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: type === 'success' ? 'snack-success' : 'snack-error',
    });
  }
}

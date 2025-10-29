import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { MatCardModule } from '@angular/material/card';
import { Task } from '../../../core/models/task.model';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'app-kanban-column',
  standalone: true,
  imports: [CommonModule, DragDropModule, MatCardModule, TaskCardComponent],
  templateUrl: './kanban-column.component.html',
  styleUrl: './kanban-column.component.scss',
})
export class KanbanColumnComponent {
  @Input() title!: string;
  @Input() listId!: string;
  
  @Input() tasks: Task[] = [];
  @Input() connectedLists: string[] = [];

  @Output() taskDropped = new EventEmitter<CdkDragDrop<Task[]>>();
  @Output() editTask = new EventEmitter<Task>();
  @Output() deleteTask = new EventEmitter<string>();

  onDrop(event: CdkDragDrop<Task[]>) {
    this.taskDropped.emit(event);
  }

  onEdit(task: Task) {
    this.editTask.emit(task);
  }

  onDelete(taskId: string) {
    this.deleteTask.emit(taskId);
  }
}

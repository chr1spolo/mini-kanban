import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskCardComponent } from './task-card.component';
import { Task } from '../../../core/models/task.model';

describe('TaskCardComponent', () => {
  let component: TaskCardComponent;
  let fixture: ComponentFixture<TaskCardComponent>;

  const mockTask: Task = {
    id: '1',
    title: 'Test Task',
    description: 'Test Description',
    status: 'TODO',
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskCardComponent);
    component = fixture.componentInstance;
    component.task = mockTask;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display task title', () => {
    const compiled = fixture.nativeElement;
    const titleElement = compiled.querySelector('mat-card-title');
    expect(titleElement.textContent).toContain('Test Task');
  });

  it('should display task description', () => {
    const compiled = fixture.nativeElement;
    const descElement = compiled.querySelector('.description');
    expect(descElement.textContent).toContain('Test Description');
  });

  it('should show "Sin descripción" when no description', () => {
    component.task = { ...mockTask, description: '' };
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    const descElement = compiled.querySelector('.description');
    expect(descElement.textContent).toContain('Sin descripción');
  });

  it('should emit edit event when edit button clicked', () => {
    spyOn(component.edit, 'emit');

    component.onEdit();

    expect(component.edit.emit).toHaveBeenCalledWith(mockTask);
  });

  it('should emit delete event when delete button clicked', () => {
    spyOn(component.delete, 'emit');

    component.onDelete();

    expect(component.delete.emit).toHaveBeenCalledWith(mockTask.id);
  });

  it('should format date correctly', () => {
    const formattedDate = component.formatDate('2025-01-15T10:00:00.000Z');
    expect(formattedDate).toBeTruthy();
    expect(typeof formattedDate).toBe('string');
  });
});

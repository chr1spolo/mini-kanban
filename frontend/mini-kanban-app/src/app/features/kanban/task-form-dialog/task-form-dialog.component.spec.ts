import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from '@angular/material/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { TaskFormDialogComponent } from './task-form-dialog.component';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

describe('TaskFormDialogComponent', () => {
  let component: TaskFormDialogComponent;
  let fixture: ComponentFixture<TaskFormDialogComponent>;
  let dialogRef: jasmine.SpyObj<MatDialogRef<TaskFormDialogComponent>>;

  beforeEach(async () => {
    const dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      imports: [
        TaskFormDialogComponent,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
      ],
      providers: [
        { provide: MatDialogRef, useValue: dialogRefSpy },
        {
          provide: MAT_DIALOG_DATA,
          useValue: { mode: 'create' },
        },
      ],
    }).compileComponents();

    dialogRef = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<TaskFormDialogComponent>
    >;

    fixture = TestBed.createComponent(TaskFormDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values in create mode', () => {
    expect(component.taskForm.get('title')?.value).toBe('');
    expect(component.taskForm.get('status')?.value).toBe('TODO');
  });

  it('should validate title field', () => {
    const titleControl = component.taskForm.get('title');

    titleControl?.setValue('');
    expect(titleControl?.hasError('required')).toBeTruthy();

    titleControl?.setValue('ab');
    expect(titleControl?.hasError('minlength')).toBeTruthy();

    titleControl?.setValue('Valid Title');
    expect(titleControl?.valid).toBeTruthy();
  });

  it('should close dialog with data on submit', () => {
    component.taskForm.setValue({
      title: 'Test Task',
      description: 'Test Description',
      status: 'TODO',
    });

    component.onSubmit();

    expect(dialogRef.close).toHaveBeenCalledWith({
      title: 'Test Task',
      description: 'Test Description',
      status: 'TODO',
    });
  });

  it('should close dialog without data on cancel', () => {
    component.onCancel();
    expect(dialogRef.close).toHaveBeenCalledWith();
  });
});

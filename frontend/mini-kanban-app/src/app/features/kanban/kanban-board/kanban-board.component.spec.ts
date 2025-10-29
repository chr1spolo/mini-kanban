import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of } from 'rxjs';

import { KanbanBoardComponent } from './kanban-board.component';
import { TasksService } from '../../../core/services/tasks.service';
import { AuthService } from '../../../core/services/auth.service';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

describe('KanbanBoardComponent', () => {
  let component: KanbanBoardComponent;
  let fixture: ComponentFixture<KanbanBoardComponent>;
  let tasksService: jasmine.SpyObj<TasksService>;
  let authService: jasmine.SpyObj<AuthService>;

  beforeEach(async () => {
    const tasksServiceSpy = jasmine.createSpyObj('TasksService', [
      'getAllTasks',
      'createTask',
      'updateTask',
      'deleteTask',
    ]);
    const authServiceSpy = jasmine.createSpyObj('AuthService', [
      'getCurrentUser',
      'logout',
    ]);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    const snackBarSpy = jasmine.createSpyObj('MatSnackBar', ['open']);

    // Mock de getCurrentUser
    authServiceSpy.getCurrentUser.and.returnValue({
      id: '1',
      email: 'test@test.com',
      name: 'Test User',
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
    });

    // Mock de getAllTasks
    tasksServiceSpy.getAllTasks.and.returnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [
        KanbanBoardComponent,
        HttpClientTestingModule,
        BrowserAnimationsModule,
        MatToolbarModule,
        MatButtonModule,
        MatIconModule,
        MatMenuModule,
        MatProgressSpinnerModule,
      ],
      providers: [
        { provide: TasksService, useValue: tasksServiceSpy },
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: MatDialog, useValue: dialogSpy },
        { provide: MatSnackBar, useValue: snackBarSpy },
      ],
    }).compileComponents();

    tasksService = TestBed.inject(TasksService) as jasmine.SpyObj<TasksService>;
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;

    fixture = TestBed.createComponent(KanbanBoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load tasks on init', () => {
    expect(tasksService.getAllTasks).toHaveBeenCalled();
  });

  it('should load user data on init', () => {
    expect(authService.getCurrentUser).toHaveBeenCalled();
    expect(component.currentUserEmail).toBe('test@test.com');
    expect(component.currentUserName).toBe('Test User');
  });
});

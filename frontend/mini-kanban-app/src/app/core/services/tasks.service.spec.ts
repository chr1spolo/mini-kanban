import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { TasksService } from './tasks.service';
import { Task } from '../models/task.model';

describe('TasksService', () => {
  let service: TasksService;
  let httpMock: HttpTestingController;

  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Task 1',
      description: 'Description 1',
      status: 'TODO',
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
    },
    {
      id: '2',
      title: 'Task 2',
      description: 'Description 2',
      status: 'IN_PROGRESS',
      createdAt: '2025-01-02T00:00:00.000Z',
      updatedAt: '2025-01-02T00:00:00.000Z',
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TasksService],
    });

    service = TestBed.inject(TasksService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllTasks', () => {
    it('should return tasks', (done) => {
      service.getAllTasks().subscribe((tasks) => {
        expect(tasks.length).toBe(2);
        expect(tasks).toEqual(mockTasks);
        done();
      });

      const req = httpMock.expectOne('http://localhost:3000/api/tasks');
      expect(req.request.method).toBe('GET');
      req.flush(mockTasks);
    });
  });

  describe('createTask', () => {
    it('should create a task', (done) => {
      const newTask = {
        title: 'New Task',
        description: 'New Description',
        status: 'TODO' as const,
      };

      const createdTask: Task = {
        id: '3',
        ...newTask,
        createdAt: '2025-01-03T00:00:00.000Z',
        updatedAt: '2025-01-03T00:00:00.000Z',
      };

      service.createTask(newTask).subscribe((task) => {
        expect(task).toEqual(createdTask);
        done();
      });

      const req = httpMock.expectOne('http://localhost:3000/api/tasks');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newTask);
      req.flush(createdTask);
    });
  });

  describe('updateTask', () => {
    it('should update a task', (done) => {
      const taskId = '1';
      const updates = {
        title: 'Updated Task',
        status: 'DONE' as const,
      };

      const updatedTask: Task = {
        ...mockTasks[0],
        ...updates,
      };

      service.updateTask(taskId, updates).subscribe((task) => {
        expect(task).toEqual(updatedTask);
        done();
      });

      const req = httpMock.expectOne(
        `http://localhost:3000/api/tasks/${taskId}`
      );
      expect(req.request.method).toBe('PUT');
      req.flush(updatedTask);
    });
  });

  describe('deleteTask', () => {
    it('should delete a task', (done) => {
      const taskId = '1';

      service.deleteTask(taskId).subscribe(() => {
        done();
      });

      const req = httpMock.expectOne(
        `http://localhost:3000/api/tasks/${taskId}`
      );
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });
});

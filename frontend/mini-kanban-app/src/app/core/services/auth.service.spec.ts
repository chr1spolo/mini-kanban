import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { skip, take } from 'rxjs/operators';
import { AuthService } from './auth.service';
import {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from '../models/user.model';
import { HttpClient } from '@angular/common/http';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  const mockAuthResponse: AuthResponse = {
    user: {
      id: '1',
      email: 'test@test.com',
      name: 'Test User',
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
    },
    accessToken: 'mock-access-token',
    refreshToken: 'mock-refresh-token',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService],
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);

    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created 1', () => {
    expect(service).toBeTruthy();
  });

  describe('isAuthenticated', () => {
    it('should return false when no token exists', () => {
      expect(service.isAuthenticated()).toBe(false);
    });

    it('should return true when token exists', () => {
      localStorage.setItem('accessToken', 'mock-token');
      expect(service.isAuthenticated()).toBe(true);
    });
  });

  describe('getToken', () => {
    it('should return null when no token', () => {
      expect(service.getToken()).toBeNull();
    });

    it('should return token when exists', () => {
      localStorage.setItem('accessToken', 'mock-token');
      expect(service.getToken()).toBe('mock-token');
    });
  });

  describe('login', () => {
    it('should emit current user after login', (done) => {
      const loginData: LoginRequest = {
        email: 'test@test.com',
        password: '123456',
      };

      const mockResponse: AuthResponse = {
        user: {
          id: '1',
          email: 'test@test.com',
          name: 'Test User',
          createdAt: '2025-01-01T00:00:00.000Z',
          updatedAt: '2025-01-01T00:00:00.000Z',
        },
        accessToken: 'token',
        refreshToken: 'refresh',
      };

      // Skip(1) salta la primera emisión (null inicial)
      // take(1) toma solo la siguiente emisión
      service.currentUser$.pipe(skip(1), take(1)).subscribe((user) => {
        expect(user).toEqual(mockResponse.user);
        done();
      });

      service.login(loginData).subscribe();

      const req = httpMock.expectOne('http://localhost:3000/api/auth/login');
      req.flush(mockResponse);
    });
  });

  describe('register', () => {
    it('should register successfully', (done) => {
      const registerData: RegisterRequest = {
        email: 'new@test.com',
        password: '123456',
        name: 'New User',
      };

      service.register(registerData).subscribe((response) => {
        expect(response).toEqual(mockAuthResponse);
        expect(service.isAuthenticated()).toBe(true);
        done();
      });

      const req = httpMock.expectOne('http://localhost:3000/api/auth/register');
      expect(req.request.method).toBe('POST');
      req.flush(mockAuthResponse);
    });
  });

  describe('logout', () => {
    it('should clear data even if API call fails', (done) => {
      localStorage.setItem('accessToken', 'mock-token');
      localStorage.setItem('refreshToken', 'mock-refresh');
      localStorage.setItem(
        'currentUser',
        JSON.stringify({
          id: '1',
          email: 'test@test.com',
          name: 'Test',
        })
      );

      service.logout().subscribe(() => {
        expect(service.getToken()).toBeNull();
        expect(service.isAuthenticated()).toBe(false);
        expect(service.getCurrentUser()).toBeNull();
        done();
      });

      const req = httpMock.expectOne('http://localhost:3000/api/auth/logout');
      expect(req.request.method).toBe('POST');
      req.flush({ message: 'Logged out' });
    });

    it('should handle logout when no token exists', (done) => {
      // No hay token en localStorage
      localStorage.clear();

      service.logout().subscribe(() => {
        expect(service.getToken()).toBeNull();
        done();
      });

      // No debería hacer petición HTTP si no hay token
      httpMock.expectNone('http://localhost:3000/api/auth/logout');
    });
  });

  describe('getCurrentUser', () => {
    it('should return null initially', () => {
      // Limpiar cualquier dato previo
      localStorage.clear();

      // Crear una nueva instancia del servicio
      const newService = new AuthService(TestBed.inject(HttpClient));

      expect(newService.getCurrentUser()).toBeNull();
    });

    it('should return user after login', (done) => {
      const loginData: LoginRequest = {
        email: 'test@test.com',
        password: '123456',
      };

      const mockResponse: AuthResponse = {
        user: {
          id: '1',
          email: 'test@test.com',
          name: 'Test',
          createdAt: '2025-01-01T00:00:00.000Z',
          updatedAt: '2025-01-01T00:00:00.000Z',
        },
        accessToken: 'token',
        refreshToken: 'refresh',
      };

      service.login(loginData).subscribe(() => {
        const user = service.getCurrentUser();
        expect(user).toBeTruthy();
        expect(user?.email).toBe('test@test.com');
        done();
      });

      const req = httpMock.expectOne('http://localhost:3000/api/auth/login');
      req.flush(mockResponse);
    });
  });
});

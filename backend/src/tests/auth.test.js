import { jest } from '@jest/globals';

// Solo mockear si estamos en un test unitario (no de integración)
const mockPrisma = {
  user: {
    findUnique: jest.fn(),
    create: jest.fn(),
  },
  session: {
    create: jest.fn(),
    delete: jest.fn(),
    deleteMany: jest.fn(),
  },
};

// Mock del módulo de database solo para este archivo
jest.unstable_mockModule('../config/database.js', () => ({
  default: mockPrisma
}));

// Importar después del mock
const { registerService, loginService, logoutService, meService } = await import('../services/auth.service.js');
const { hashPassword } = await import('../utils/password.js');


describe("Auth Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("register", () => {
    test("debe registrar un nuevo usuario correctamente", async () => {
      const mockUser = {
        id: "user-123",
        email: "test@test.com",
        name: "Test User",
        password: "hashedpassword",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrisma.user.findUnique.mockResolvedValue(null);
      mockPrisma.user.create.mockResolvedValue(mockUser);
      mockPrisma.session.create.mockResolvedValue({
        id: "session-123",
        userId: mockUser.id,
        token: "access-token",
        refreshToken: "refresh-token",
        expiresAt: new Date(),
        createdAt: new Date(),
      });

      const result = await registerService({
        email: "test@test.com",
        password: "123456",
        name: "Test User",
      });

      expect(result).toHaveProperty("user");
      expect(result).toHaveProperty("accessToken");
      expect(result).toHaveProperty("refreshToken");
      expect(result.user.email).toBe("test@test.com");
      expect(result.user.password).toBeUndefined(); // No debe retornar password
    });

    test("debe lanzar error si email ya existe", async () => {
      mockPrisma.user.findUnique.mockResolvedValue({
        id: "existing-user",
        email: "test@test.com",
      });

      await expect(
        registerService({
          email: "test@test.com",
          password: "123456",
        })
      ).rejects.toThrow("Email is already registered");
    });

    test("debe lanzar error si password es muy corto", async () => {
      await expect(
        registerService({
          email: "test@test.com",
          password: "123",
        })
      ).rejects.toThrow("Password must be at least 6 characters long");
    });

    test("debe lanzar error si falta email", async () => {
      await expect(
        registerService({
          password: "123456",
        })
      ).rejects.toThrow("Email and password are required");
    });
  });

  describe("login", () => {
    test("debe hacer login correctamente con credenciales válidas", async () => {
      const hashedPassword = await hashPassword("123456");
      const mockUser = {
        id: "user-123",
        email: "test@test.com",
        name: "Test User",
        password: hashedPassword,
      };

      mockPrisma.user.findUnique.mockResolvedValue(mockUser);
      mockPrisma.session.deleteMany.mockResolvedValue({ count: 0 });
      mockPrisma.session.create.mockResolvedValue({
        id: "session-123",
        userId: mockUser.id,
        token: "access-token",
        refreshToken: "refresh-token",
        expiresAt: new Date(),
        createdAt: new Date(),
      });

      const result = await loginService({
        email: "test@test.com",
        password: "123456",
      });

      expect(result).toHaveProperty("user");
      expect(result).toHaveProperty("accessToken");
      expect(result).toHaveProperty("refreshToken");
      expect(result.user.password).toBeUndefined();
    });

    test("debe lanzar error con email incorrecto", async () => {
      mockPrisma.user.findUnique.mockResolvedValue(null);

      await expect(
        loginService({
          email: "wrong@test.com",
          password: "123456",
        })
      ).rejects.toThrow("Invalid credentials");
    });

    test("debe lanzar error con contraseña incorrecta", async () => {
      const hashedPassword = await hashPassword("123456");
      const mockUser = {
        id: "user-123",
        email: "test@test.com",
        password: hashedPassword,
      };

      mockPrisma.user.findUnique.mockResolvedValue(mockUser);

      await expect(
        loginService({
          email: "test@test.com",
          password: "wrongpassword",
        })
      ).rejects.toThrow("Invalid credentials");
    });
  });

  describe("me", () => {
    test("debe retornar los datos del usuario correctamente", async () => {
      const mockUser = {
        id: "user-123",
        email: "test@test.com",
        name: "Test User",
      };

      mockPrisma.user.findUnique.mockResolvedValue(mockUser);

      const result = await meService("user-123");

      expect(result).toHaveProperty("id");
      expect(result).toHaveProperty("email");
      expect(result).toHaveProperty("name");
      expect(result.id).toBe(mockUser.id);
      expect(result.email).toBe(mockUser.email);
      expect(result.name).toBe(mockUser.name);
    });
  });

  describe("logout", () => {
    test("debe cerrar sesión correctamente", async () => {
      mockPrisma.session.delete.mockResolvedValue({
        id: "session-123",
      });

      const result = await logoutService("session-123");

      expect(result).toHaveProperty("message");
      expect(mockPrisma.session.delete).toHaveBeenCalledWith({
        where: { id: "session-123" },
      });
    });
  });
});

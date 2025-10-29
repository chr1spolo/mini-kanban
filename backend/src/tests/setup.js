// Configuración global para Jest
import { jest } from '@jest/globals';

// Hacer que jest esté disponible globalmente
global.jest = jest;

// Mock global de consola para evitar logs durante tests
global.console = {
  ...console,
  log: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

// Configurar beforeEach para limpiar todos los mocks
beforeEach(() => {
  jest.clearAllMocks();
});
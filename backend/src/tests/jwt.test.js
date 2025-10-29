import {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
} from "../utils/jwt.js";

describe("JWT Utils", () => {
  const mockUserId = "user-123";

  describe("generateAccessToken", () => {
    test("debe generar un token válido", () => {
      const token = generateAccessToken(mockUserId);

      expect(token).toBeDefined();
      expect(typeof token).toBe("string");
      expect(token.split(".").length).toBe(3); // JWT tiene 3 partes separadas por puntos
    });

    test("el token debe contener el userId", () => {
      const token = generateAccessToken(mockUserId);
      const decoded = verifyAccessToken(token);

      expect(decoded).toBeDefined();
      expect(decoded.userId).toBe(mockUserId);
    });
  });

  describe("generateRefreshToken", () => {
    test("debe generar un refresh token válido", () => {
      const token = generateRefreshToken(mockUserId);

      expect(token).toBeDefined();
      expect(typeof token).toBe("string");
    });
  });

  describe("verifyAccessToken", () => {
    test("debe verificar un token válido", () => {
      const token = generateAccessToken(mockUserId);
      const decoded = verifyAccessToken(token);

      expect(decoded).toBeDefined();
      expect(decoded.userId).toBe(mockUserId);
    });

    test("debe retornar null para token inválido", () => {
      const invalidToken = "invalid.token.here";
      const decoded = verifyAccessToken(invalidToken);

      expect(decoded).toBeNull();
    });

    test("debe retornar null para token expirado", () => {
      // Simulación de un token expirado
      const expiredToken =
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c2VyLTEyMyIsImlhdCI6MTYwMDAwMDAwMCwiZXhwIjoxNjAwMDAwMDAxfQ.invalid";
      const decoded = verifyAccessToken(expiredToken);

      expect(decoded).toBeNull();
    });
  });

  describe("verifyRefreshToken", () => {
    test("debe verificar un refresh token válido", () => {
      const token = generateRefreshToken(mockUserId);
      const decoded = verifyRefreshToken(token);

      expect(decoded).toBeDefined();
      expect(decoded.userId).toBe(mockUserId);
    });
  });
});

import { hashPassword, comparePassword } from "../utils/password.js";

describe("Parseo de contraseñas y comparación", () => {
  describe("hashPassword", () => {
    test("debería devolver una contraseña hasheada diferente de la original", async () => {
      const password = "mySecurePassword";
      const hashed = await hashPassword(password);
      expect(hashed).toBeDefined();
      expect(hashed).not.toBe(password);
      expect(hashed.length).toBeGreaterThan(8);
    });

    test("debe generar hashes diferentes para la misma contraseña", async () => {
      const password = "mySecurePassword";
      const hash1 = await hashPassword(password);
      const hash2 = await hashPassword(password);
      expect(hash1).not.toBe(hash2);
    });

    test("debe generar hash para contraseñas vacías", async () => {
      const hash = await hashPassword("");
      expect(hash).toBeDefined();
    });
  });
  describe("comparePassword", () => {
    test("debe validar correctamente una contraseña correcta", async () => {
      const password = "mySecurePassword";
      const hash = await hashPassword(password);

      const isValid = await comparePassword(password, hash);
      expect(isValid).toBe(true);
    });

    test("debe rechazar una contraseña incorrecta", async () => {
      const password = "mySecurePassword";
      const wrongPassword = "wrongpassword";
      const hash = await hashPassword(password);

      const isValid = await comparePassword(wrongPassword, hash);
      expect(isValid).toBe(false);
    });

    test("debe ser case-sensitive", async () => {
      const password = "mySecurePassword";
      const hash = await hashPassword(password);

      const isValid = await comparePassword("MySecurePassword", hash);
      expect(isValid).toBe(false);
    });
  });
});

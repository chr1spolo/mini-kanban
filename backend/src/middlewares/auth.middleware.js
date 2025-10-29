import prismaClient from "../config/database.js";
import { verifyAccessToken } from "../utils/jwt.js";

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        error: "No autorizado. Token no proporcionado.",
      });
    }

    const token = authHeader.substring(7);

    const decoded = verifyAccessToken(token);

    if (!decoded) {
      return res.status(401).json({
        error: "Token inválido o expirado.",
      });
    }

    const session = await prismaClient.session.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!session) {
      return res.status(401).json({
        error: "Sesión no válida.",
      });
    }

    if (new Date() > session.expiresAt) {
      await prismaClient.session.delete({ where: { id: session.id } });
      return res.status(401).json({
        error: "Sesión expirada.",
      });
    }

    req.user = session.user;
    req.sessionId = session.id;

    next();
  } catch (error) {
    console.error("Error en authMiddleware:", error);
    return res.status(500).json({
      error: "Error de autenticación.",
    });
  }
};

export default authMiddleware;

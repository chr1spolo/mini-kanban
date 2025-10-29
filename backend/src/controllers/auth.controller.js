import {
  registerService,
  loginService,
  logoutService,
  meService,
} from "../services/auth.service.js";

const register = async (req, res, next) => {
  try {
    const result = await registerService(req.body ?? {});
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const result = await loginService(req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    const result = await logoutService(req.sessionId);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const me = async (req, res, next) => {
  try {
    const user = await meService(req.user.id);
    res.json(user);
  } catch (error) {
    next(error);
  }
};

export { register, login, logout, me };

import {
  getAllTasksService,
  createTaskService,
  updateTaskService,
  deleteTaskService,
} from "../services/tasks.service.js";

const getAllTasks = async (_req, res, next) => {
  try {
    const tasks = await getAllTasksService();
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const task = await createTaskService(req.body);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const task = await updateTaskService(req.params.id, req.body);
    res.json(task);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    await deleteTaskService(req.params.id);
    res.status(204).json({ message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export { getAllTasks, createTask, updateTask, deleteTask };

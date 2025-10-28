import prismaClient from "../config/database.js";

const VALID_STATUSES = ["TODO", "IN_PROGRESS", "DONE"];

const validateTask = (task) => {
  if (!task.title || typeof task.title !== "string") {
    throw new Error("Invalid or missing title.");
  }

  if (task.title.length > 100) {
    throw new Error("Title exceeds maximum length of 100 characters.");
  }

  if (task.title.trim().length < 3) {
    throw new Error("Title must be at least 3 characters long.");
  }

  if (task.description && typeof task.description !== "string") {
    throw new Error("Invalid description.");
  }

  if (!VALID_STATUSES.includes(task.status)) {
    throw new Error(`Status must be one of: ${VALID_STATUSES.join(", ")}`);
  }

  return true;
};

const getAllTasksService = async () => {
  try {
    return await prismaClient.task.findMany();
  } catch (error) {
    throw new Error("Failed to fetch tasks.");
  }
};

const createTaskService = async (taskData) => {
  validateTask(taskData);
  return await prisma.task.create({
    data: {
      title: data.title,
      description: data.description || "",
      status: data.status || "todo",
    },
  });
};

const updateTaskService = async (uuid, taskData) => {
  validateTask(taskData);

  const task = await prismaClient.task.findUnique({
    where: { id: uuid },
  });

  if (!task) {
    throw new Error("Task not found.");
  }

  return await prismaClient.task.update({
    where: { id: uuid },
    data: {
      title: taskData.title,
      description: taskData.description || "",
      status: taskData.status,
    },
  });
};

const deleteTaskService = async (uuid) => {
  const task = await prismaClient.task.findUnique({
    where: { id: uuid },
  });

  if (!task) {
    throw new Error("Task not found.");
  }

  return await prismaClient.task.delete({
    where: { id: uuid },
  });
};

export {
  getAllTasksService,
  createTaskService,
  updateTaskService,
  deleteTaskService,
};

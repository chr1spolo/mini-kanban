import express from "express";
import cors from "cors";
import config from "./config/main.js";
import errorHandler from "./middlewares/errorHandler.js";
import tasksRoutes from "./routes/tasks.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", tasksRoutes);

// Error Handling Middleware
app.use(errorHandler);

// not found route handler
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found", status: false });
});

app.listen(config.port, () => {
  console.log(`🚀 Server running on port ${config.port}`);
});

export default app;

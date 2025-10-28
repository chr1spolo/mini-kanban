import express from "express";
import cors from "cors";
import config from "./config/main.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("Welcome to the Mini Kanban Backend!");
});

// not found route handler
app.use((_req, res) => {
  res.status(404).json({ status: false, message: "Route not found" });
});

app.listen(config.port, () => {
  console.log(`🚀 Server running on port ${config.port}`);
});

export default app;

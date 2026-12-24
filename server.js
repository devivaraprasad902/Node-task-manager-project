const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let nextId = 3;
let tasks = [
  { id: 1, title: "Build my first Docker image", completed: false },
  { id: 2, title: "Run the application in a container", completed: true }
];

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "node-task-manager" });
});

app.get("/api/tasks", (_req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
  if (!title) return res.status(400).json({ error: "Task title is required" });

  const task = { id: nextId++, title, completed: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.patch("/api/tasks/:id", (req, res) => {
  const task = tasks.find(item => item.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });

  task.completed = Boolean(req.body.completed);
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const before = tasks.length;
  tasks = tasks.filter(item => item.id !== Number(req.params.id));
  if (tasks.length === before) return res.status(404).json({ error: "Task not found" });
  res.status(204).end();
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Task Manager listening on port ${PORT}`);
});

// server.js
const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data store
let todos = [];
let currentId = 1;

// POST /todos - Create a new to-do
app.post("/todos", (req, res) => {
  const { task } = req.body;
  if (!task) return res.status(400).json({ message: "Task is required" });

  const newTodo = {
    id: currentId++,
    task,
    isCompleted: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// GET /todos - Get all to-dos
app.get("/todos", (req, res) => res.json(todos));

// GET /todos/:id - Get a single to-do by ID
app.get("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ message: "Not found" });
  res.json(todo);
});

// PUT /todos/:id - Update a to-do
app.put("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { task, isCompleted } = req.body;
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ message: "Not found" });

  if (task !== undefined) todo.task = task;
  if (isCompleted !== undefined) todo.isCompleted = isCompleted;
  res.json(todo);
});

// DELETE /todos/:id - Delete a to-do
app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ message: "Not found" });

  todos.splice(index, 1);
  res.json({ message: "Deleted successfully" });
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));

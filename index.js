const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const todos = [
  {
    id: 1,
    task: "Create Project Todo",
    completed: true,
  },
  {
    id: 2,
    task: "Build an API",
    completed: false,
  },
];
//ROUTES

app.get("/", (req, res) => {
  res.json(todos);
});

app.get("/todos", (req, res) => {
  res.json(todos);
});

app.get("/todos/:id", (req, res) => {
  const todoId = req.params.id;
  const todo = todos.find((t) => t.id === parseInt(todoId));
  if (!todo) return res.status(404).send("Todo not found");
  res.json(todo);
});

app.post("/todos", (req, res) => {
  const newTodo = {
    id: todos.length + 1,
    task: req.body.task,
    completed: req.body.completed || false,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.put("/todos", (req, res) => {
  const { id, task, completed } = req.body;
  const todo = todos.find((t) => t.id === parseInt(id));

  if (!todo) return res.status(404).send("Todo not found");

  todo.task = task != undefined ? task : todo.task;
  todo.completed = completed != undefined ? completed : todo.completed;

  res.json(todo);
});

app.delete("/todos/:id", (req, res) => {
  const todoId = req.params.id;
  const todoIndex = todos.findIndex((t) => t.id === parseInt(todoId));

  if (!todoIndex) return res.status(404).send("Todo to be deleted not found");

  const deletedTodo = todos.splice(todoIndex, 1);
  res.json(deletedTodo);
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

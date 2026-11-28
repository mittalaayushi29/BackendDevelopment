
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const dataDir = path.join(__dirname, "data");
const dataFile = path.join(dataDir, "todos.json");

fs.mkdirSync(dataDir, { recursive: true });

if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, "[]");
}

function readTodos() {
  return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}

function saveTodos(todos) {
  fs.writeFileSync(dataFile, JSON.stringify(todos, null, 2));
}

// View all tasks
app.get("/api/todos", (req, res) => {
  res.json(readTodos());
});

// Create task
app.post("/api/todos", (req, res) => {
  const title = String(req.body.title || "").trim();

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const todos = readTodos();
  const todo = {
    id: require("crypto").randomUUID(),
    title,
    completed: false
  };

  todos.push(todo);
  saveTodos(todos);
  res.status(201).json(todo);
});

// Update task
app.put("/api/todos/:id", (req, res) => {
  const todos = readTodos();
  const todo = todos.find(t => t.id === req.params.id);

  if (!todo) {
    return res.status(404).json({ error: "Task not found" });
  }

  if (req.body.title !== undefined) {
    const title = String(req.body.title).trim();
    if (!title) {
      return res.status(400).json({ error: "Title cannot be empty" });
    }
    todo.title = title;
  }

  if (req.body.completed !== undefined) {
    if (typeof req.body.completed !== "boolean") {
      return res.status(400).json({ error: "completed must be boolean" });
    }
    todo.completed = req.body.completed;
  }

  saveTodos(todos);
  res.json(todo);
});

// Delete task
app.delete("/api/todos/:id", (req, res) => {
  const todos = readTodos();
  const remaining = todos.filter(t => t.id !== req.params.id);

  if (remaining.length === todos.length) {
    return res.status(404).json({ error: "Task not found" });
  }

  saveTodos(remaining);
  res.json({ message: "Task deleted" });
});

// Browser interface
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Docker Todo App</title>
      <style>
        body { font-family: Arial; max-width: 650px;
               margin: 50px auto; padding: 20px; }
        h1 { color: #2563eb; }
        input { padding: 10px; }
        button { padding: 10px; cursor: pointer; margin: 3px; }
        li { margin: 12px 0; }
      </style>
    </head>
    <body>
      <h1>Docker Todo Application</h1>
      <input id="title" placeholder="Enter a task">
      <button onclick="addTodo()">Add Task</button>
      <ul id="list"></ul>

      <script>
        async function loadTodos() {
          const response = await fetch("/api/todos");
          const todos = await response.json();
          const list = document.getElementById("list");
          list.replaceChildren();

          for (const todo of todos) {
            const li = document.createElement("li");
            const label = document.createElement("span");
            label.textContent = todo.title +
              (todo.completed ? " (Completed)" : "");

            const complete = document.createElement("button");
            complete.textContent = todo.completed ? "Undo" : "Complete";
            complete.onclick = () =>
              updateTodo(todo.id, { completed: !todo.completed });

            const edit = document.createElement("button");
            edit.textContent = "Edit";
            edit.onclick = () => {
              const title = prompt("Edit task:", todo.title);
              if (title !== null && title.trim()) {
                updateTodo(todo.id, { title: title.trim() });
              }
            };

            const remove = document.createElement("button");
            remove.textContent = "Delete";
            remove.onclick = () => deleteTodo(todo.id);

            li.append(label, complete, edit, remove);
            list.appendChild(li);
          }
        }

        async function addTodo() {
          const input = document.getElementById("title");
          if (!input.value.trim()) return;

          await fetch("/api/todos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title: input.value.trim() })
          });

          input.value = "";
          loadTodos();
        }

        async function updateTodo(id, changes) {
          await fetch("/api/todos/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(changes)
          });
          loadTodos();
        }

        async function deleteTodo(id) {
          await fetch("/api/todos/" + id, { method: "DELETE" });
          loadTodos();
        }

        loadTodos();
      </script>
    </body>
    </html>
  `);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port " + PORT);
});

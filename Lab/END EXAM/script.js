"use strict";

const STORAGE_KEY = "end-exam-static-todos";
const form = document.getElementById("todo-form");
const input = document.getElementById("title");
const list = document.getElementById("list");
const empty = document.getElementById("empty");

function loadTodos() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch (error) {
    console.error("Could not read saved tasks:", error);
    return [];
  }
}

let todos = loadTodos();

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    return true;
  } catch (error) {
    console.error("Could not save tasks:", error);
    alert("Unable to save tasks in this browser.");
    return false;
  }
}

function renderTodos() {
  list.replaceChildren();
  empty.hidden = todos.length > 0;

  for (const todo of todos) {
    const li = document.createElement("li");
    const label = document.createElement("span");
    label.className = "task-label";
    label.textContent = todo.title + (todo.completed ? " (Completed)" : "");

    const complete = document.createElement("button");
    complete.type = "button";
    complete.textContent = todo.completed ? "Undo" : "Complete";
    complete.addEventListener("click", () => {
      todo.completed = !todo.completed;
      saveTodos();
      renderTodos();
    });

    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "Edit";
    edit.addEventListener("click", () => {
      const newTitle = prompt("Edit task:", todo.title);
      if (newTitle === null) return;
      const title = newTitle.trim();
      if (!title || title.length > 200) {
        alert("Enter a task title between 1 and 200 characters.");
        return;
      }
      todo.title = title;
      saveTodos();
      renderTodos();
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      todos = todos.filter(item => item.id !== todo.id);
      saveTodos();
      renderTodos();
    });

    li.append(label, complete, edit, remove);
    list.appendChild(li);
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  todos.push({ id: crypto.randomUUID(), title, completed: false });
  saveTodos();
  input.value = "";
  renderTodos();
  input.focus();
});

renderTodos();

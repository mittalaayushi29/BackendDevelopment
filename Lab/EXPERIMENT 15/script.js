
const STORAGE_KEY = "experiment15_todos";

const form = document.getElementById("todo-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const taskCount = document.getElementById("task-count");

let tasks = [];

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  tasks = Array.isArray(saved) ? saved : [];
} catch (error) {
  console.error("Could not load tasks:", error);
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  taskList.replaceChildren();

  emptyState.style.display = tasks.length ? "none" : "block";

  const completed = tasks.filter(task => task.completed).length;
  taskCount.textContent = `${tasks.length} tasks · ${completed} completed`;

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item";

    if (task.completed) {
      li.classList.add("completed");
    }

    const title = document.createElement("span");
    title.className = "task-title";

    if (task.completed) {
      const strike = document.createElement("s");
      strike.textContent = task.title;
      title.appendChild(strike);
    } else {
      title.textContent = task.title;
    }

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.className = task.completed
      ? "btn btn-sm btn-toggle-done"
      : "btn btn-sm btn-toggle";
    toggleBtn.textContent = task.completed ? "Undo" : "Done";
    toggleBtn.onclick = () => toggleTask(task.id);

    const editBtn = document.createElement("button");
    editBtn.className = "btn btn-sm btn-secondary";
    editBtn.textContent = "Edit";
    editBtn.onclick = () => editTask(task.id);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-sm btn-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteTask(task.id);

    actions.append(toggleBtn, editBtn, deleteBtn);
    li.append(title, actions);
    taskList.appendChild(li);
  });
}

function addTask(title) {
  tasks.push({
    id: crypto.randomUUID(),
    title: title,
    completed: false
  });

  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id
      ? { ...task, completed: !task.completed }
      : task
  );

  saveTasks();
  renderTasks();
}

function editTask(id) {
  const task = tasks.find(task => task.id === id);
  if (!task) return;

  const newTitle = prompt("Edit task:", task.title);

  if (newTitle === null) return;

  const title = newTitle.trim();

  if (!title || title.length > 200) {
    alert("Enter a valid task title (1–200 characters).");
    return;
  }

  task.title = title;
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  if (!confirm("Delete this task?")) return;

  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const title = input.value.trim();

  if (!title) return;

  addTask(title);
  input.value = "";
  input.focus();
});

renderTasks();

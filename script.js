// ---------- State ----------
// The single source of truth: an array of task objects.
// Every change updates this array, saves it, then re-draws the list.
let tasks = loadTasks();
let currentFilter = "all"; // "all" | "active" | "done"

// ---------- DOM references ----------
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const countLabel = document.getElementById("count");
const clearBtn = document.getElementById("clear-done");
const filterButtons = document.querySelectorAll(".filter");

// ---------- Storage (browser localStorage) ----------
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  } catch {
    return []; // corrupted or blocked storage: start fresh
  }
}

function saveTasks() {
  try {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } catch {
    // storage unavailable: the app still works for this session
  }
}

// ---------- Actions that change state ----------
function addTask(text) {
  tasks.push({ id: Date.now(), text: text, done: false });
  update();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.done = !task.done;
  update();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  update();
}

function clearCompleted() {
  tasks = tasks.filter((t) => !t.done);
  update();
}

function update() {
  saveTasks();
  render();
}

// ---------- Rendering ----------
function visibleTasks() {
  if (currentFilter === "active") return tasks.filter((t) => !t.done);
  if (currentFilter === "done") return tasks.filter((t) => t.done);
  return tasks;
}

function render() {
  list.innerHTML = "";

  const shown = visibleTasks();
  if (shown.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No tasks here. Add one above.";
    list.appendChild(empty);
  }

  shown.forEach((task) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark done: " + task.text);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    // textContent (not innerHTML) so typed text can never run as HTML
    const span = document.createElement("span");
    span.className = "text";
    span.textContent = task.text;

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "×";
    del.setAttribute("aria-label", "Delete: " + task.text);
    del.addEventListener("click", () => deleteTask(task.id));

    li.append(checkbox, span, del);
    list.appendChild(li);
  });

  const left = tasks.filter((t) => !t.done).length;
  countLabel.textContent = left + (left === 1 ? " task left" : " tasks left");
}

// ---------- Event listeners ----------
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = "";
  input.focus();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    render();
  });
});

clearBtn.addEventListener("click", clearCompleted);

// ---------- Start ----------
render();

const STORAGE_KEY = "focusboard.tasks.v1";

const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const count = document.querySelector("#task-count");
const remainingLabel = document.querySelector("#remaining-label");
const clearCompletedButton = document.querySelector("#clear-completed");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const todayLabel = document.querySelector("#today-label");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved)
      ? saved.filter((task) => task && typeof task.id === "string" && typeof task.text === "string")
      : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function makeTask(text) {
  return { id: crypto.randomUUID(), text, completed: false, createdAt: Date.now() };
}

function renderTasks() {
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });
  const activeCount = tasks.filter((task) => !task.completed).length;

  count.textContent = String(tasks.length);
  remainingLabel.textContent = tasks.length === 0
    ? "Nothing on your list yet"
    : activeCount === 0
      ? "Everything is done — nice work!"
      : `${activeCount} ${activeCount === 1 ? "task" : "tasks"} left to do`;
  clearCompletedButton.hidden = !tasks.some((task) => task.completed);
  emptyState.hidden = visibleTasks.length > 0;
  list.replaceChildren(...visibleTasks.map(createTaskElement));
}

function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = `task-item${task.completed ? " completed" : ""}`;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "check-button";
  toggle.textContent = "✓";
  toggle.setAttribute("aria-label", task.completed ? `Mark ${task.text} as active` : `Complete ${task.text}`);
  toggle.setAttribute("aria-pressed", String(task.completed));
  toggle.addEventListener("click", () => {
    tasks = tasks.map((entry) => entry.id === task.id ? { ...entry, completed: !entry.completed } : entry);
    saveTasks();
    renderTasks();
  });

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text;

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "delete-button";
  remove.textContent = "×";
  remove.setAttribute("aria-label", `Delete ${task.text}`);
  remove.addEventListener("click", () => {
    tasks = tasks.filter((entry) => entry.id !== task.id);
    saveTasks();
    renderTasks();
  });

  item.append(toggle, text, remove);
  return item;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.unshift(makeTask(text));
  saveTasks();
  currentFilter = "all";
  updateFilterButtons();
  renderTasks();
  form.reset();
  input.focus();
});

function updateFilterButtons() {
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    updateFilterButtons();
    renderTasks();
  });
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

todayLabel.textContent = new Intl.DateTimeFormat("en", {
  weekday: "long", month: "long", day: "numeric"
}).format(new Date()).toUpperCase();

renderTasks();

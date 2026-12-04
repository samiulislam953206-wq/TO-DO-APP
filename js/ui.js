const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const formMessage = document.getElementById("form-message");
const countEl = document.getElementById("count");
const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");
const errorText = document.getElementById("error-text");
const retryBtn = document.getElementById("retry-btn");
const emptyEl = document.getElementById("empty");
const listEl = document.getElementById("todo-list");

// Show only the sections named in `visible`, hide the rest.
function showOnly(visible) {
  loadingEl.hidden = !visible.includes("loading");
  errorEl.hidden = !visible.includes("error");
  emptyEl.hidden = !visible.includes("empty");
  listEl.hidden = !visible.includes("list");
  countEl.hidden = !visible.includes("count");
}

export function showLoading() {
  showOnly(["loading"]);
}

export function showError(message) {
  errorText.textContent = message;
  showOnly(["error"]);
}

export function showFormMessage(message) {
  formMessage.textContent = message;
  formMessage.hidden = message === "";
}

export function clearForm() {
  input.value = "";
  input.focus();
}

export function updateCount(todos) {
  const done = todos.filter((todo) => todo.completed).length;
  countEl.textContent = done + " of " + todos.length + " completed";
}

// Rebuilds the whole list from the data every time it is called.
export function renderTodos(todos, handlers) {
  listEl.replaceChildren();
  updateCount(todos);

  if (todos.length === 0) {
    showOnly(["empty", "count"]);
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", "Mark as complete: " + todo.title);
    checkbox.addEventListener("change", () => handlers.onToggle(todo.id));

    const title = document.createElement("span");
    title.className = "todo-title";
    title.textContent = todo.title;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("aria-label", "Delete: " + todo.title);
    deleteBtn.addEventListener("click", () => handlers.onDelete(todo.id));

    li.append(checkbox, title, deleteBtn);
    listEl.appendChild(li);
  });

  showOnly(["list", "count"]);
}

// Event hooks: main.js passes in what should happen.
export function onFormSubmit(handler) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    handler(input.value);
  });
}

export function onRetry(handler) {
  retryBtn.addEventListener("click", handler);
}
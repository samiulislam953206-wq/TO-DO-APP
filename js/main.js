import { fetchTodos } from "./api.js";
import {
  showLoading,
  showError,
  showFormMessage,
  clearForm,
  renderTodos,
  onFormSubmit,
  onRetry,
} from "./ui.js";

let todos = [];
let nextId = 1;

function render() {
  renderTodos(todos, { onToggle: toggleTodo, onDelete: deleteTodo });
}

async function loadTodos() {
  showLoading();
  try {
    todos = await fetchTodos();
    nextId = todos.reduce((max, todo) => Math.max(max, todo.id), 0) + 1;
    render();
  } catch (error) {
    console.error(error);
    showError("Sorry, we could not load your tasks. Please check your internet connection and try again.");
  }
}

function addTodo(rawTitle) {
  const title = rawTitle.trim();

  if (title === "") {
    showFormMessage("Please type a task before adding it.");
    return;
  }

  showFormMessage("");
  todos.push({ userId: 1, id: nextId++, title: title, completed: false });
  clearForm();
  render();
}

function toggleTodo(id) {
  const todo = todos.find((item) => item.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    render();
  }
}

function deleteTodo(id) {
  todos = todos.filter((item) => item.id !== id);
  render();
}

onFormSubmit(addTodo);
onRetry(loadTodos);
loadTodos();
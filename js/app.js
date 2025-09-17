// app.js
// Main entry: initializes board, form, and renders tasks

import { loadTasks, saveTasks } from "./storage.js";
import { createTask, renderTask } from "./tasks.js";
import { enableDragDrop } from "./dragdrop.js";

// Load tasks from storage
const tasks = loadTasks();
const board = document.querySelector(".board");
const form = document.querySelector("#taskForm");

// Render all tasks into their respective columns
const renderAll = () => {
  ["todo", "inprogress", "done"].forEach(status => {
    const container = document.getElementById(status);
    container.innerHTML = "";
    tasks
      .filter(t => t.status === status)
      .forEach(t => container.appendChild(renderTask(t)));
  });
  saveTasks(tasks); // keep storage in sync
};

// Handle form submit (add new task)
form.addEventListener("submit", e => {
  e.preventDefault();
  const title = document.querySelector("#title").value.trim();
  const desc = document.querySelector("#desc").value.trim();
  if (!title) return;

  const newTask = createTask(title, desc);
  tasks.push(newTask);
  saveTasks(tasks);
  renderAll();
  form.reset();
});

// Enable drag & drop behavior
enableDragDrop(board, tasks, renderAll);

// Initial render
renderAll();

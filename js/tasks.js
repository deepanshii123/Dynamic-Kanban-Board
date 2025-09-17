// tasks.js
// Handles task creation and rendering

import { createEl } from "./dom.js";

// Render a single task card
export const renderTask = (task) => {
  const card = createEl(
    "div",
    { class: "task", draggable: "true", "data-id": task.id },
    createEl("strong", {}, task.title),
    createEl("p", {}, task.desc || "")
  );
  return card;
};

// Create a new task object
export const createTask = (title, desc) => ({
  id: Date.now().toString(),
  title,
  desc,
  status: "todo"
});

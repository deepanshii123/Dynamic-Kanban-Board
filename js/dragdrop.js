// dragdrop.js
// Handles drag & drop between columns

import { saveTasks } from "./storage.js";

export const enableDragDrop = (boardEl, tasks, renderAll) => {
  // When dragging starts, store the task ID
  boardEl.addEventListener("dragstart", e => {
    if (e.target.classList.contains("task")) {
      e.dataTransfer.setData("id", e.target.dataset.id);
    }
  });

  // Allow dropping
  boardEl.addEventListener("dragover", e => e.preventDefault());

  // When task is dropped, update its status
  boardEl.addEventListener("drop", e => {
    e.preventDefault();
    const id = e.dataTransfer.getData("id");
    const targetColumn = e.target.closest(".column");
    if (targetColumn) {
      const status = targetColumn.dataset.status;
      const task = tasks.find(t => t.id === id);
      if (task) {
        task.status = status;
        saveTasks(tasks);
        renderAll();
      }
    }
  });
};

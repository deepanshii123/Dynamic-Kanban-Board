// storage.js
// LocalStorage wrapper for saving & loading tasks

const STORAGE_KEY = "taskBoard";

// Save tasks array into localStorage
export const saveTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

// Load tasks from localStorage
export const loadTasks = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
};

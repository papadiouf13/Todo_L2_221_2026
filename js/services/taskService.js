import {
  addTaskToStore,
  clearTasks,
  getTasks,
  removeTaskFromStore,
  toggleTaskInStore,
} from "../store/taskStore.js";

export function createTaskObject(label) {
  return {
    id: crypto.randomUUID(),
    label,
    done: false,
    createdAt: new Date(),
  };
}

export function addTask(label) {
  const trimmed = label.trim();

  if (!trimmed) {
    throw new Error("Saisis une tâche d'abord !");
  }

  const task = createTaskObject(trimmed);
  addTaskToStore(task);
  return task;
}

export function deleteTask(taskId) {
  removeTaskFromStore(taskId);
}

export function toggleTask(taskId) {
  toggleTaskInStore(taskId);
}

export function deleteAllTasks() {
  clearTasks();
}

export function getTaskStats() {
  const tasks = getTasks();
  const doneCount = tasks.filter((task) => task.done).length;

  return {
    total: tasks.length,
    done: doneCount,
    remaining: tasks.length - doneCount,
  };
}

const STORAGE_KEY = "todos";

function normalizeTask(rawTask) {
  return {
    id: rawTask.id,
    label: rawTask.label,
    done: Boolean(rawTask.done),
    createdAt: rawTask.createdAt ? new Date(rawTask.createdAt) : new Date(),
  };
}

function loadTasksFromStorage() {
  try {
    const storedValue = localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      return [];
    }

    const parsed = JSON.parse(storedValue);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter((task) => task && typeof task === "object" && task.id && task.label)
      .map(normalizeTask);
  } catch {
    return [];
  }
}

function saveTasksToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

let tasks = loadTasksFromStorage();

export function getTasks() {
  return tasks;
}

export function setTasks(newTasks) {
  tasks = Array.isArray(newTasks) ? newTasks.map(normalizeTask) : [];
  saveTasksToStorage();
}

export function addTaskToStore(task) {
  tasks.push(normalizeTask(task));
  saveTasksToStorage();
}

export function removeTaskFromStore(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  saveTasksToStorage();
}

export function toggleTaskInStore(taskId) {
  tasks = tasks.map((task) =>
    task.id === taskId
      ? { ...task, done: !task.done }
      : task
  );
  saveTasksToStorage();
}

export function clearTasks() {
  tasks = [];
  saveTasksToStorage();
}

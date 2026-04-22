import { list } from "../dom/elements.js";
import { formatTaskDate } from "../utils/dateFormatter.js";
import { openModal } from "./modalRenderer.js";

export function renderTask(task, { onToggle, onDelete }) {
  const li = document.createElement("li");
  li.className = `task-item ${task.done ? "done" : ""}`;
  li.dataset.id = task.id;

  const checkBox = document.createElement("div");
  checkBox.className = "check-box";
  checkBox.title = "Marquer comme terminée";

  const content = document.createElement("div");
  content.className = "task-content";

  const text = document.createElement("div");
  text.className = "task-text";
  text.textContent = task.label;

  const date = document.createElement("div");
  date.className = "task-date";
  date.textContent = formatTaskDate(task.createdAt);

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "del-btn";
  deleteBtn.textContent = "✕";
  deleteBtn.title = "Supprimer la tâche";

  content.appendChild(text);
  content.appendChild(date);

  li.appendChild(checkBox);
  li.appendChild(content);
  li.appendChild(deleteBtn);

  checkBox.addEventListener("click", () => onToggle(task.id));

  deleteBtn.addEventListener("click", function () {
      openModal("Voulez-vous supprimer cette tâche ?", function () {
        onDelete(task.id);
      });
    });
  
  list.appendChild(li);
}

export function renderTaskList(tasks, handlers) {
  list.innerHTML = "";
  tasks.forEach((task) => renderTask(task, handlers));
}
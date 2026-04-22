import { btnAdd, btnClear, taskInp, confirmDeleteBtn, message, cancelDeleteBtn, confirmModal, list } from "./dom/elements.js";
import { getTasks } from "./store/taskStore.js";
import {
  addTask,
  deleteAllTasks,
  deleteTask,
  getTaskStats,
  toggleTask,
} from "./services/taskService.js";
import { setMessage } from "./ui/messageRenderer.js";
import { renderStats } from "./ui/statsRenderer.js";
import { renderTaskList } from "./ui/taskRenderer.js";
import { openModal, closeModal, confirmPendingAction } from "./ui/modalRenderer.js";

function refreshUI() {
  renderTaskList(getTasks(), {
    onToggle: handleToggleTask,
    onDelete: handleDeleteTask,
  });

  renderStats(getTaskStats());

  if (getTasks().length === 0) {
    setMessage("Aucune tâche pour le moment");
  }
}

function handleAddTask() {
  try {
    addTask(taskInp.value);
    taskInp.value = "";
    taskInp.focus();
    setMessage("Tâche ajoutée !");
    refreshUI();
  } catch (error) {
    setMessage(error.message, true);
  }
}

function handleToggleTask(taskId) {
  toggleTask(taskId);
  const task = getTasks().find((item) => item.id === taskId);

  setMessage(task.done ? "Tâche terminée !" : "Tâche réactivée.");
  refreshUI();
}

function handleDeleteTask(taskId) {
  deleteTask(taskId);
  setMessage("Tâche supprimée.");
  refreshUI();
}

function handleClearTasks() {
  deleteAllTasks();
  setMessage("Toutes les tâches ont été supprimées.");
  refreshUI();
}

btnAdd.addEventListener("click", handleAddTask);

taskInp.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleAddTask();
  }
});

// Suppression multiple: minimum 3 tâches cochées, puis confirmation modale
btnClear.addEventListener("click", function () {
  const doneTasks = getTasks().filter((task) => task.done);

  if (doneTasks.length < 3) {
    setMessage("Coche au minimum 3 taches pour une suppression multiple", true);
    message.style.background = "#18181f";
    message.style.borderLeft = "3px solid #7c3aed";
    return;
  }

  openModal("Confirmer la suppression des taches cochées ?", function () {
    doneTasks.forEach((task) => deleteTask(task.id));
    setMessage(doneTasks.length + " taches supprimées");
    refreshUI();
  });
});

cancelDeleteBtn.addEventListener("click", function () {
    closeModal()
})

// Exécute l'action en attente seulement après confirmation explicite
confirmDeleteBtn.addEventListener("click", function () {
  confirmPendingAction()
    closeModal()
})

confirmModal.addEventListener("click", function (event) {
    if (event.target === confirmModal) {
        closeModal()
    }
})

//btnClear.addEventListener("click", handleClearTasks);

refreshUI();
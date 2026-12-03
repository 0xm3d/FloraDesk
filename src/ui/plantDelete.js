import {
  deleteDialog,
  deleteForm,
  cancelDeleteButton,
  deleteMessage,
} from "../dom/elements.js";

import { updateDashboard } from "./dashboard.js";
import { deletePlant } from "../state/plants.js";

let selectedPlantId = null;
let onDeleteCallback = null;

export function openDeleteDialog(plant, callback) {
  selectedPlantId = plant.id;
  onDeleteCallback = callback;

  deleteMessage.textContent = `Are you sure you want to delete "${plant.name}"? This action cannot be undone.`;

  deleteDialog.showModal();
}

cancelDeleteButton.addEventListener("click", () => {
  deleteDialog.close();
});

deleteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!selectedPlantId) return;

  deletePlant(selectedPlantId);

  if (onDeleteCallback) {
    onDeleteCallback();
  }

  updateDashboard();

  deleteDialog.close();
});

deleteDialog.addEventListener("close", () => {
  selectedPlantId = null;
  onDeleteCallback = null;
});

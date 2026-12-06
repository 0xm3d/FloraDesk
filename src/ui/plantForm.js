import {
  plantDialog,
  addPlantButton,
  cancelPlantButton,
  plantForm,
  plantNameInput,
  scientificNameInput,
  plantCategoryInput,
  plantExpositionInput,
  plantQuantityInput,
  plantPriceInput,
  plantImageInput,
  plantWateringInput,
  plantNameError,
  scientificNameError,
  plantCategoryError,
  plantExpositionError,
  plantWateringError,
  plantQuantityError,
  plantPriceError,
  plantImageError,
} from "../dom/elements.js";

import {
  addPlant,
  getPlants,
  updatePlant,
  getEditingPlantId,
  setEditingPlantId,
} from "../state/plants.js";

import { updateDashboard } from "./dashboard.js";

import {
  validateRequired,
  validateNumber,
  validateInteger,
  validateUrl,
} from "../utils/validation.js";

import { displayPlants } from "./plantCards.js";

// open dialog
addPlantButton.addEventListener("click", () => {
  setEditingPlantId(null);
  plantForm.reset();
  clearErrors();
  plantDialog.showModal();
});

// close dialog
cancelPlantButton.addEventListener("click", () => {
  plantDialog.close();
  plantForm.reset();
  clearErrors();
  setEditingPlantId(null);
});

// display an error message
function showError(errorElement, message) {
  errorElement.textContent = message;
}

// clear all error messages
function clearErrors() {
  plantNameError.textContent = "";
  scientificNameError.textContent = "";
  plantCategoryError.textContent = "";
  plantExpositionError.textContent = "";
  plantWateringError.textContent = "";
  plantQuantityError.textContent = "";
  plantPriceError.textContent = "";
  plantImageError.textContent = "";
}

// validate one field
function validateField(input, errorElement, validation, message) {
  if (!validation(input.value)) {
    showError(errorElement, message);
    return false;
  }

  showError(errorElement, "");
  return true;
}

// validate fields while typing or changing values
plantNameInput.addEventListener("input", () => {
  validateField(
    plantNameInput,
    plantNameError,
    validateRequired,
    "Plant name is required.",
  );
});

scientificNameInput.addEventListener("input", () => {
  validateField(
    scientificNameInput,
    scientificNameError,
    validateRequired,
    "Scientific name is required.",
  );
});

plantCategoryInput.addEventListener("change", () => {
  validateField(
    plantCategoryInput,
    plantCategoryError,
    validateRequired,
    "Please select a category.",
  );
});

plantExpositionInput.addEventListener("change", () => {
  validateField(
    plantExpositionInput,
    plantExpositionError,
    validateRequired,
    "Please select an exposition.",
  );
});

plantWateringInput.addEventListener("change", () => {
  validateField(
    plantWateringInput,
    plantWateringError,
    validateRequired,
    "Please select a watering frequency.",
  );
});

plantQuantityInput.addEventListener("input", () => {
  validateField(
    plantQuantityInput,
    plantQuantityError,
    validateInteger,
    "Quantity must be a whole number.",
  );
});

plantPriceInput.addEventListener("input", () => {
  validateField(
    plantPriceInput,
    plantPriceError,
    validateNumber,
    "Price must be greater than 0.",
  );
});

plantImageInput.addEventListener("input", () => {
  validateField(
    plantImageInput,
    plantImageError,
    validateUrl,
    "Please enter a valid image URL.",
  );
});

// validate the form when submitted
plantForm.addEventListener("submit", (event) => {
  event.preventDefault();

  clearErrors();

  let isValid = true;

  // validate plant name
  if (!validateRequired(plantNameInput.value)) {
    showError(plantNameError, "Plant name is required.");
    isValid = false;
  }

  // validate scientific name
  if (!validateRequired(scientificNameInput.value)) {
    showError(scientificNameError, "Scientific name is required.");
    isValid = false;
  }

  // validate category
  if (!validateRequired(plantCategoryInput.value)) {
    showError(plantCategoryError, "Please select a category.");
    isValid = false;
  }

  // validate exposition
  if (!validateRequired(plantExpositionInput.value)) {
    showError(plantExpositionError, "Please select an exposition.");
    isValid = false;
  }

  // validate watering
  if (!validateRequired(plantWateringInput.value)) {
    showError(plantWateringError, "Please select a watering frequency.");
    isValid = false;
  }

  // validate quantity
  if (!validateInteger(plantQuantityInput.value)) {
    showError(plantQuantityError, "Quantity must be a whole number.");
    isValid = false;
  }

  // validate price
  if (!validateNumber(plantPriceInput.value)) {
    showError(plantPriceError, "Price must be greater than 0.");
    isValid = false;
  }

  // validate image url
  if (!validateUrl(plantImageInput.value)) {
    showError(plantImageError, "Please enter a valid image URL.");
    isValid = false;
  }

  // stop if the form is invalid
  if (!isValid) return;

  const editingPlantId = getEditingPlantId();

  const plantData = {
    id: editingPlantId || `plt-${Date.now()}`,
    name: plantNameInput.value.trim(),
    scientificName: scientificNameInput.value.trim(),
    category: plantCategoryInput.value,
    exposition: plantExpositionInput.value,
    watering: plantWateringInput.value,
    quantity: Number(plantQuantityInput.value),
    price: Number(plantPriceInput.value),
    image: plantImageInput.value.trim(),
  };

  // update or add plant
  if (editingPlantId) {
    updatePlant(plantData);
  } else {
    addPlant(plantData);
  }

  displayPlants(getPlants());
  updateDashboard();

  // reset form and editing state
  setEditingPlantId(null);
  plantForm.reset();
  plantDialog.close();
});

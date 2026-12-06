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

// clear all error messages and accessibility states
function clearErrors() {
  const fields = [
    [plantNameInput, plantNameError],
    [scientificNameInput, scientificNameError],
    [plantCategoryInput, plantCategoryError],
    [plantExpositionInput, plantExpositionError],
    [plantWateringInput, plantWateringError],
    [plantQuantityInput, plantQuantityError],
    [plantPriceInput, plantPriceError],
    [plantImageInput, plantImageError],
  ];

  fields.forEach(([input, errorElement]) => {
    showError(errorElement, "");
    input.setAttribute("aria-invalid", "false");
    input.setAttribute("aria-describedby", errorElement.id);
  });
}

// validate one field
function validateField(input, errorElement, validation, message) {
  const isValid = validation(input.value);

  input.setAttribute("aria-invalid", String(!isValid));
  input.setAttribute("aria-describedby", errorElement.id);

  if (!isValid) {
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

  let isValid = true;

  // validate plant name
  if (
    !validateField(
      plantNameInput,
      plantNameError,
      validateRequired,
      "Plant name is required.",
    )
  ) {
    isValid = false;
  }

  // validate scientific name
  if (
    !validateField(
      scientificNameInput,
      scientificNameError,
      validateRequired,
      "Scientific name is required.",
    )
  ) {
    isValid = false;
  }

  // validate category
  if (
    !validateField(
      plantCategoryInput,
      plantCategoryError,
      validateRequired,
      "Please select a category.",
    )
  ) {
    isValid = false;
  }

  // validate exposition
  if (
    !validateField(
      plantExpositionInput,
      plantExpositionError,
      validateRequired,
      "Please select an exposition.",
    )
  ) {
    isValid = false;
  }

  // validate watering
  if (
    !validateField(
      plantWateringInput,
      plantWateringError,
      validateRequired,
      "Please select a watering frequency.",
    )
  ) {
    isValid = false;
  }

  // validate quantity
  if (
    !validateField(
      plantQuantityInput,
      plantQuantityError,
      validateInteger,
      "Quantity must be a whole number.",
    )
  ) {
    isValid = false;
  }

  // validate price
  if (
    !validateField(
      plantPriceInput,
      plantPriceError,
      validateNumber,
      "Price must be greater than 0.",
    )
  ) {
    isValid = false;
  }

  // validate image url
  if (
    !validateField(
      plantImageInput,
      plantImageError,
      validateUrl,
      "Please enter a valid image URL.",
    )
  ) {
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
  clearErrors();
  plantDialog.close();
});

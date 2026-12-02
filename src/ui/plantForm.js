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
  validateRequired,
  validateNumber,
  validateInteger,
  validateUrl,
} from "../utils/validation.js";

// Open the plant dialog
addPlantButton.addEventListener("click", () => {
  plantDialog.showModal();
});

// Close the plant dialog
cancelPlantButton.addEventListener("click", () => {
  plantDialog.close();
});

// Display an error message
function showError(errorElement, message) {
  errorElement.textContent = message;
}

// Clear all error messages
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

// Validate the form when submitted
plantForm.addEventListener("submit", (event) => {
  event.preventDefault();

  clearErrors();

  let isValid = true;

  // Validate plant name
  if (!validateRequired(plantNameInput.value)) {
    showError(plantNameError, "Plant name is required.");
    isValid = false;
  }

  // Validate scientific name
  if (!validateRequired(scientificNameInput.value)) {
    showError(scientificNameError, "Scientific name is required.");
    isValid = false;
  }

  // Validate category
  if (!validateRequired(plantCategoryInput.value)) {
    showError(plantCategoryError, "Please select a category.");
    isValid = false;
  }

  // Validate exposition
  if (!validateRequired(plantExpositionInput.value)) {
    showError(plantExpositionError, "Please select an exposition.");
    isValid = false;
  }

  // Validate watering
  if (!validateRequired(plantWateringInput.value)) {
    showError(plantWateringError, "Please select a watering frequency.");
    isValid = false;
  }

  // Validate quantity
  if (!validateInteger(plantQuantityInput.value)) {
    showError(plantQuantityError, "Quantity must be a whole number.");
    isValid = false;
  }

  // Validate price
  if (!validateNumber(plantPriceInput.value)) {
    showError(plantPriceError, "Price must be greater than 0.");
    isValid = false;
  }

  // Validate image URL (optional)
  if (!validateUrl(plantImageInput.value)) {
    showError(plantImageError, "Please enter a valid image URL.");
    isValid = false;
  }

  // Stop if the form is invalid
  if (!isValid) return;

  const newPlant = {
    name: plantNameInput.value.trim(),
    scientificName: scientificNameInput.value.trim(),
    category: plantCategoryInput.value,
    exposition: plantExpositionInput.value,
    watering: plantWateringInput.value,
    quantity: Number(plantQuantityInput.value),
    price: Number(plantPriceInput.value),
    image: plantImageInput.value.trim(),
  };

  console.log(newPlant);
});

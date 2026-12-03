import {
  searchPlantsInput,
  filterCategorySelect,
  emptyInventory,
} from "../dom/elements.js";

import { getPlants } from "../state/plants.js";
import { displayPlants } from "./plantCards.js";

console.log("plantSearch.js loaded");

function filterPlants() {
  console.log("filter function called");
  const searchValue = searchPlantsInput.value.toLowerCase().trim();
  const selectedCategory = filterCategorySelect.value;

  console.log("selected category:", selectedCategory);
  console.log("available categories:", [
    ...new Set(getPlants().map((plant) => plant.category)),
  ]);

  const filteredPlants = getPlants().filter((plant) => {
    const matchesSearch =
      plant.name.toLowerCase().includes(searchValue) ||
      plant.scientificName.toLowerCase().includes(searchValue);

    const matchesCategory =
      selectedCategory === "" ||
      plant.category.trim() === selectedCategory.trim();

    return matchesSearch && matchesCategory;
  });

  console.log("matching plants:", filteredPlants.length);

  displayPlants(filteredPlants);

  if (filteredPlants.length === 0) {
    emptyInventory.textContent = "No plants match your filters.";
  } else {
    emptyInventory.textContent = "Your collection is waiting to grow.";
  }
}

if (searchPlantsInput) {
  searchPlantsInput.addEventListener("input", filterPlants);
}

if (filterCategorySelect) {
  filterCategorySelect.addEventListener("change", filterPlants);
}

import {
  searchPlantsInput,
  filterCategorySelect,
  sortPlantsSelect,
  emptyInventory,
} from "../dom/elements.js";

import { getPlants } from "../state/plants.js";
import { displayPlants } from "./plantCards.js";

function filterPlants() {
  const searchValue = searchPlantsInput.value.toLowerCase().trim();
  const selectedCategory = filterCategorySelect.value;
  const selectedSort = sortPlantsSelect.value;

  // filter plants by name and category
  let filteredPlants = getPlants().filter((plant) => {
    const matchesSearch =
      plant.name.toLowerCase().includes(searchValue) ||
      plant.scientificName.toLowerCase().includes(searchValue);

    const matchesCategory =
      selectedCategory === "" || plant.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // sort plants
  filteredPlants.sort((a, b) => {
    switch (selectedSort) {
      case "name-asc":
        return a.name.localeCompare(b.name);

      case "name-desc":
        return b.name.localeCompare(a.name);

      case "price-asc":
        return a.price - b.price;

      case "price-desc":
        return b.price - a.price;

      case "quantity-asc":
        return a.quantity - b.quantity;

      case "quantity-desc":
        return b.quantity - a.quantity;

      default:
        return 0;
    }
  });

  // display filtered and sorted plants
  displayPlants(filteredPlants);

  // update empty state
  if (filteredPlants.length === 0) {
    emptyInventory.textContent = "No plants match your filters.";
  } else {
    emptyInventory.textContent = "Your collection is waiting to grow.";
  }
}

// search plants
searchPlantsInput.addEventListener("input", filterPlants);

// filter by category
filterCategorySelect.addEventListener("change", filterPlants);

// sort plants
sortPlantsSelect.addEventListener("change", filterPlants);

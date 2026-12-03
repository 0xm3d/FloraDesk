import { searchPlantsInput, emptyInventory } from "../dom/elements.js";
import { getPlants } from "../state/plants.js";
import { displayPlants } from "./plantCards.js";

searchPlantsInput.addEventListener("input", () => {
  const searchValue = searchPlantsInput.value.toLowerCase().trim();

  const filteredPlants = getPlants().filter((plant) => {
    return (
      plant.name.toLowerCase().includes(searchValue) ||
      plant.scientificName.toLowerCase().includes(searchValue)
    );
  });

  displayPlants(filteredPlants);

  if (filteredPlants.length === 0) {
    emptyInventory.textContent = "No plants match your search.";
  } else {
    emptyInventory.textContent = "Your collection is waiting to grow.";
  }
});

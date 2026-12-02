import "./style.css";

import { getPlants } from "./api/plants.js";
import { displayPlants } from "./ui/plantCards.js";
import "./ui/plantForm.js";

async function init() {
  try {
    const plants = await getPlants();

    displayPlants(plants);
  } catch (error) {
    console.error("failed to load plants:", error);
  }
}

init();

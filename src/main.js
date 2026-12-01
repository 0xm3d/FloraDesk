import "./style.css";

import { getPlants } from "./api/plants.js";
import { displayPlants } from "./ui/plantCards.js";

async function loadPlants() {
  try {
    const plants = await getPlants();

    displayPlants(plants);

    console.log("Loaded plants:", plants);
    console.log("Number of plants:", plants.length);
  } catch (error) {
    console.error("Failed to load plants:", error);
  }
}

loadPlants();

import "./style.css";

import { getPlants as fetchPlants } from "./api/plants.js";
import { setPlants, getPlants } from "./state/plants.js";
import { displayPlants } from "./ui/plantCards.js";
import { updateDashboard } from "./ui/dashboard.js";
import "./ui/plantSearch.js";
import "./ui/weather";

import "./ui/plantForm.js";
import "./ui/plantSearch.js";

async function init() {
  try {
    const initialPlants = await fetchPlants();

    setPlants(initialPlants);

    displayPlants(getPlants());
    updateDashboard();
  } catch (error) {
    console.error("failed to load plants:", error);
  }
}

init();

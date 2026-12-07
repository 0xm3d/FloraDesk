import "./style.css";

import { getPlants as fetchPlants } from "./api/plants.js";
import { setPlants, getPlants } from "./state/plants.js";
import { displayPlants } from "./ui/plantCards.js";
import { updateDashboard } from "./ui/dashboard.js";
import "./ui/plantSearch.js";
import "./ui/weather";
import "./ui/plantForm.js";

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

// const cards = document.querySelectorAll(".article");
// console.log(cards);
// for (let card of cards) {
//   let nerArr = [];
//   // if()
// }

let plants = getPlants();
const filteredPlant = plants.filter((plant) => {
  return plant.price >= 100;
});
console.log(filteredPlant);

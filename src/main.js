import "./style.css";
import plants from "../public/data/plants.json";
import {
  // Dashboard
  totalTypes,
  totalStock,
  inventoryTotal,

  // Weather
  cityInput,
  searchWeatherButton,
  weatherInfo,

  // Inventory
  plantsGrid,
  emptyInventory,
  addPlantButton,

  // Dialog
  plantDialog,
  plantForm,
  dialogTitle,
  cancelPlantButton,
  savePlantButton,

  // Plant form inputs
  plantNameInput,
  scientificNameInput,
  plantCategoryInput,
  plantExposureInput,
  plantQuantityInput,
  plantPriceInput,
  plantImageInput,
} from "./dom/elements.js";

import { getPlants } from "./api/plants.js";

async function loadPlants() {
  const plants = await getPlants();
  console.log(plants);
}

loadPlants();

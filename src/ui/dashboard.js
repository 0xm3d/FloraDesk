import { totalTypes, totalStock, inventoryTotal } from "../dom/elements.js";
import { getPlants } from "../state/plants.js";

export function updateDashboard() {
  const plants = getPlants();

  const types = plants.length;

  const stock = plants.reduce((total, plant) => {
    return total + plant.quantity;
  }, 0);

  const value = plants.reduce((total, plant) => {
    return total + plant.quantity * plant.price;
  }, 0);

  totalTypes.textContent = types;
  totalStock.textContent = stock;
  inventoryTotal.textContent = `${value.toFixed(2)} DH`;
}

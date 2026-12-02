let plants = [];

export function setPlants(initialPlants) {
  plants = initialPlants;
}

export function getPlants() {
  return plants;
}

export function addPlant(plant) {
  plants.push(plant);
}

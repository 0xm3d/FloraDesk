let plants = [];
let editingPlantId = null;

export function setPlants(initialPlants) {
  plants = initialPlants;
}

export function getPlants() {
  return plants;
}

export function addPlant(plant) {
  plants.push(plant);
}

export function setEditingPlantId(id) {
  editingPlantId = id;
}

export function getEditingPlantId() {
  return editingPlantId;
}

export function updatePlant(updatedPlant) {
  const index = plants.findIndex((plant) => plant.id === updatedPlant.id);

  if (index === -1) return;

  plants[index] = updatedPlant;
}

export function deletePlant(plantId) {
  plants = plants.filter((plant) => plant.id !== plantId);
}

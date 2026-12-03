import {
  plantsGrid,
  emptyInventory,
  plantDialog,
  plantNameInput,
  scientificNameInput,
  plantCategoryInput,
  plantExpositionInput,
  plantWateringInput,
  plantQuantityInput,
  plantPriceInput,
  plantImageInput,
} from "../dom/elements.js";

import { openDeleteDialog } from "./plantDelete.js";

import { getPlants, setEditingPlantId } from "../state/plants.js";

export function createPlantCard(plant) {
  const card = document.createElement("article");

  card.className =
    "group overflow-hidden rounded-xl border border-[#E6E7DE] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg";

  // create plant image
  const img = document.createElement("img");
  img.src = plant.image;
  img.alt = `${plant.name} cover image`;
  img.className =
    "h-52 w-full object-cover transition duration-500 group-hover:scale-105";

  // create card content
  const div = document.createElement("div");
  div.className = "flex flex-col gap-2 p-4";

  // plant name
  const name = document.createElement("h3");
  name.textContent = plant.name;
  name.className = "text-lg font-semibold text-[#26332B]";

  // scientific name
  const scName = document.createElement("p");
  scName.textContent = plant.scientificName;
  scName.className = "text-sm italic text-[#818B80]";

  // category
  const category = document.createElement("span");
  category.textContent = plant.category;
  category.className =
    "w-fit rounded-full bg-[#E9EFE5] px-3 py-1 text-xs font-medium text-[#355C45]";

  // exposition
  const exposition = document.createElement("p");
  exposition.textContent = `Exposition: ${plant.exposition}`;
  exposition.className = "text-sm text-[#818B80]";

  // quantity
  const quantity = document.createElement("p");
  quantity.textContent = `Quantity: ${plant.quantity}`;
  quantity.className = "text-sm font-medium text-[#26332B]";

  if (plant.quantity <= 5) {
    const critical = document.createElement("span");
    critical.textContent = "Low stock";
    critical.className =
      "border border-red-500 text-red-600 px-2 py-1 ml-3 rounded-xl";
    quantity.append(critical);
  }

  // price
  const price = document.createElement("p");
  price.textContent = `${plant.price} MAD`;
  price.className = "mt-2 text-lg font-semibold text-[#355C45]";

  div.append(name, scName, category, exposition, quantity, price);

  // create action buttons
  const btns = document.createElement("div");
  btns.className = "flex justify-between p-3 mt-2";

  // modify button
  const modify = document.createElement("button");
  modify.textContent = "Modify";
  modify.className =
    "bg-green-600 text-white px-2 py-1 mx-5 rounded-[8px] w-[100px]";
  modify.dataset.id = plant.id;

  // open and prefill edit form
  modify.addEventListener("click", () => {
    const selectedPlant = getPlants().find(
      (item) => item.id === modify.dataset.id,
    );

    if (!selectedPlant) return;

    setEditingPlantId(selectedPlant.id);

    plantNameInput.value = selectedPlant.name;
    scientificNameInput.value = selectedPlant.scientificName;
    plantCategoryInput.value = selectedPlant.category;
    plantExpositionInput.value = selectedPlant.exposition;
    plantWateringInput.value = selectedPlant.watering;
    plantQuantityInput.value = selectedPlant.quantity;
    plantPriceInput.value = selectedPlant.price;
    plantImageInput.value = selectedPlant.image;

    plantDialog.showModal();
  });

  const remove = document.createElement("button");

  remove.type = "button";
  remove.textContent = "Delete";
  remove.dataset.id = plant.id;

  remove.className =
    "bg-red-600 text-white px-2 py-1 mx-5 rounded-[8px] w-[100px]";

  remove.addEventListener("click", () => {
    const selectedPlant = getPlants().find(
      (item) => item.id === remove.dataset.id,
    );

    if (!selectedPlant) return;

    openDeleteDialog(selectedPlant, () => {
      displayPlants(getPlants());
    });
  });

  btns.append(modify, remove);

  card.append(img, div, btns);

  return card;
}

export function displayPlants(plants) {
  plantsGrid.replaceChildren();

  if (!plants || plants.length === 0) {
    emptyInventory.classList.remove("hidden");
    return;
  }

  emptyInventory.classList.add("hidden");

  plants.forEach((plant) => {
    const card = createPlantCard(plant);
    plantsGrid.append(card);
  });
}

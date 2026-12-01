import { plantsGrid, emptyInventory } from "../dom/elements.js";

export function createPlantCard(plant) {
  const card = document.createElement("article");

  card.className =
    "group overflow-hidden rounded-xl border border-[#E6E7DE] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg";

  // Image
  const img = document.createElement("img");
  img.src = plant.image;
  img.alt = `${plant.name} cover image`;
  img.className =
    "h-52 w-full object-cover transition duration-500 group-hover:scale-105";

  // Card content
  const div = document.createElement("div");
  div.className = "flex flex-col gap-2 p-4";

  // Name
  const name = document.createElement("h3");
  name.textContent = plant.name;
  name.className = "text-lg font-semibold text-[#26332B]";

  // Scientific name
  const scName = document.createElement("p");
  scName.textContent = plant.scientificName;
  scName.className = "text-sm italic text-[#818B80]";

  // Category
  const category = document.createElement("span");
  category.textContent = plant.category;
  category.className =
    "w-fit rounded-full bg-[#E9EFE5] px-3 py-1 text-xs font-medium text-[#355C45]";

  // Exposure
  const exposition = document.createElement("p");
  exposition.textContent = `Exposition: ${plant.exposition}`;
  exposition.className = "text-sm text-[#818B80]";

  // Quantity
  const quantity = document.createElement("p");
  quantity.textContent = `Quantity: ${plant.quantity}`;
  quantity.className = "text-sm font-medium text-[#26332B]";
  if (plant.quantity <= 10) {
    const critical = document.createElement("span");
    critical.textContent = `The quantity is low`;
    critical.className =
      "border border-red-500 text-red-600 px-2 py-1 ml-3 rounded-xl";
    quantity.append(critical);
  }

  // Price
  const price = document.createElement("p");
  price.textContent = `${plant.price} MAD`;
  price.className = "mt-2 text-lg font-semibold text-[#355C45]";

  div.append(name, scName, category, exposition, quantity, price);

  card.append(img, div);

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

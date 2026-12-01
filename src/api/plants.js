export async function getPlants() {
  try {
    const res = await fetch("../../public/data/plants.json");
    if (!res.ok) {
      throw new Error("Failed to load plants");
    }
    const plants = await res.json();
    return plants;
  } catch (error) {
    console.log("Error loading plants:", error);
    throw error;
  }
}

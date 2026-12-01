export async function getPlants() {
  try {
    const response = await fetch("/data/plants.json");

    if (!response.ok) {
      throw new Error("Failed to load plants");
    }

    const data = await response.json();

    return data.plants;
  } catch (error) {
    console.error("Error loading plants:", error);
    throw error;
  }
}

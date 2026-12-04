import {
  cityInput,
  searchWeatherButton,
  weatherInfo,
} from "../dom/elements.js";

import { getCity, getWeather } from "../api/weather.js";
import { WEATHER_CODES } from "../utils/weathercodes.js";
async function searchWeather() {
  const city = cityInput.value.trim();

  if (city === "") {
    weatherInfo.textContent = "Please enter a city name.";
    return;
  }

  weatherInfo.textContent = "Loading weather...";

  try {
    const cityData = await getCity(city);

    const weather = await getWeather(cityData.latitude, cityData.longitude);

    const current = weather.current;
    const daily = weather.daily;

    const condition = WEATHER_CODES[current.weather_code] || {
      label: "Unknown conditions",
      icon: "❔",
    };

    const cityName = document.createElement("h3");
    cityName.className = "text-xl font-semibold";
    cityName.textContent = `${cityData.name}, ${cityData.country}`;

    const temperature = document.createElement("p");
    temperature.className = "mt-3 text-3xl font-bold";
    temperature.textContent = `${Math.round(current.temperature_2m)}°C`;

    const description = document.createElement("p");
    description.className = "mt-2 text-gray-600";
    description.textContent = `${condition.icon} ${condition.label}`;

    const wind = document.createElement("p");
    wind.className = "mt-2 text-sm";
    wind.textContent = `Wind: ${current.wind_speed_10m} km/h`;

    const rain = document.createElement("p");
    rain.className = "mt-2 text-sm";
    rain.textContent = `Rain probability: ${daily.precipitation_probability_max[0]}%`;

    weatherInfo.replaceChildren(cityName, temperature, description, wind, rain);
  } catch (error) {
    if (error.message === "CITY_NOT_FOUND") {
      weatherInfo.textContent = "City not found. Please try again.";
    } else {
      weatherInfo.textContent = "Unable to load weather. Please try again.";
    }

    console.error(error);
  }
}

searchWeatherButton.addEventListener("click", searchWeather);

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchWeather();
  }
});

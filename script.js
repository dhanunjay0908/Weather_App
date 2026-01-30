// Your API Key
const API_KEY = "7d8ef1050b5b3db6b9e0e5fcf6a25f5e";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// UI elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locBtn = document.getElementById("locBtn");
const nameEl = document.getElementById("name");
const tempEl = document.getElementById("temp");
const descEl = document.getElementById("desc");
const detailsEl = document.getElementById("details");

// Show basic message
function showMessage(text) {
  nameEl.textContent = text;
  tempEl.textContent = "";
  descEl.textContent = "";
  detailsEl.textContent = "";
}

// Fetch weather by city name
async function fetchWeatherByCity(city) {
  try {
    showMessage("Loading...");
    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);

    if (!res.ok) {
      showMessage("City not found");
      return;
    }

    const data = await res.json();
    renderWeather(data);
  } catch (err) {
    console.error(err);
    showMessage("Error fetching weather");
  }
}

// Fetch weather using latitude & longitude
async function fetchWeatherByCoords(lat, lon) {
  try {
    showMessage("Loading...");
    const url = `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);

    if (!res.ok) {
      showMessage("Location error");
      return;
    }

    const data = await res.json();
    renderWeather(data);
  } catch (err) {
    console.error(err);
    showMessage("Unable to fetch location weather");
  }
}

// Render weather data into UI
function renderWeather(data) {
  const city = `${data.name}, ${data.sys.country}`;
  const temp = Math.round(data.main.temp);
  const desc = data.weather[0].description;

  nameEl.textContent = city;
  tempEl.textContent = `${temp}°C`;
  descEl.textContent = desc.charAt(0).toUpperCase() + desc.slice(1);

  detailsEl.textContent = `Feels like: ${data.main.feels_like}°C • Humidity: ${data.main.humidity}% • Wind: ${data.wind.speed} m/s`;
}

// Search button click
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) return showMessage("Please enter a city name");
  fetchWeatherByCity(city);
});

// Enter key triggers search
cityInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") searchBtn.click();
});

// Location button click
locBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    return showMessage("Geolocation not supported");
  }

  showMessage("Getting location...");

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
    },
    () => showMessage("Location permission denied")
  );
});

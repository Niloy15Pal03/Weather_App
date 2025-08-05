// TODO: replace with your personal OpenWeatherMap key
const apiKey  = "8476ca41b616892007b786588ffe4f0e";
const baseUrl = "https://api.openweathermap.org/data/2.5/weather";

// DOM elements
const searchBtn  = document.getElementById("searchBtn");
const cityInput  = document.getElementById("cityInput");
const cityName   = document.getElementById("cityName");
const iconImg    = document.getElementById("icon");
const temp       = document.getElementById("temp");
const description= document.getElementById("description");
const details    = document.getElementById("details");
const weatherBox = document.getElementById("weather");
const errorBox   = document.getElementById("error");

// Search on button click or Enter key
searchBtn.addEventListener("click", handleSearch);
cityInput.addEventListener("keyup", e => { if (e.key === "Enter") handleSearch(); });

function handleSearch() {
  const city = cityInput.value.trim();
  if (!city) return showError("Please enter a city name.");
  fetchWeather(city);
}

// Fetch data from API
async function fetchWeather(city) {
  hideError();
  weatherBox.classList.add("hidden");
  try {
    const url = `${baseUrl}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found");
    const data = await res.json();
    renderWeather(data);
  } catch (err) {
    showError(err.message);
  }
}

// Render data to UI
function renderWeather(data) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  const { icon, description: desc } = data.weather[0];
  iconImg.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  iconImg.alt = desc;

  temp.textContent        = `${Math.round(data.main.temp)}°C`;
  description.textContent = desc.charAt(0).toUpperCase() + desc.slice(1);
  details.textContent     = `Feels like ${Math.round(data.main.feels_like)}°C • `
                          + `Humidity ${data.main.humidity}% • `
                          + `Wind ${Math.round(data.wind.speed)} m/s`;

  weatherBox.classList.remove("hidden");
}

// Helpers
function showError(msg) {
  errorBox.textContent = msg;
  errorBox.classList.remove("hidden");
}
function hideError()  { errorBox.classList.add("hidden"); }

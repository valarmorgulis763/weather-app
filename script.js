const API_KEY = "d341b3574e0242bb94a30859251407"; 
async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Please enter a city name");
    return;
  }
  fetchWeather(city);
}

async function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      fetchWeather(null, pos.coords.latitude, pos.coords.longitude);
    });
  } else {
    alert("Geolocation is not supported by this browser.");
  }
}

async function fetchWeather(city, lat = null, lon = null) {
  let url = "";

  if (city) {
    url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3&aqi=no&alerts=no`;
  } else {
    url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${lat},${lon}&days=3&aqi=no&alerts=no`;
  }

  try {
    const res = await fetch(url);
    const data = await res.json();

    displayWeather(data);
    displayForecast(data.forecast.forecastday);
  } catch (error) {
    console.error("Error fetching weather:", error);
    alert("Could not fetch weather data.");
  }
}

function displayWeather(data) {
  const result = document.getElementById("weatherResult");
  const toggle = document.getElementById("unitToggle").checked;
  let tempC = data.current.temp_c;
  let tempF = data.current.temp_f;

  let temp = toggle ? `${tempF}°F` : `${tempC}°C`;

  result.innerHTML = `
    <h2>${data.location.name}, ${data.location.country}</h2>
    <img src="${data.current.condition.icon}" alt="weather-icon">
    <p><strong>${data.current.condition.text}</strong></p>
    <p>Temperature: ${temp}</p>
    <p>Humidity: ${data.current.humidity}%</p>
    <p>Wind: ${data.current.wind_kph} kph</p>
  `;
}

function displayForecast(forecast) {
  const forecastDiv = document.getElementById("forecast");
  forecastDiv.innerHTML = "";

  forecast.forEach(day => {
    const card = document.createElement("div");
    card.className = "forecast-card";

    card.innerHTML = `
      <h4>${day.date}</h4>
      <img src="${day.day.condition.icon}" alt="icon">
      <p>${day.day.condition.text}</p>
      <p>🌡 ${day.day.avgtemp_c}°C</p>
      <p>💧 ${day.day.avghumidity}%</p>
    `;
    forecastDiv.appendChild(card);
  });
}

// Toggle °C <-> °F
document.getElementById("unitToggle").addEventListener("change", () => {
  const city = document.getElementById("cityInput").value;
  if (city) {
    fetchWeather(city);
  }
});



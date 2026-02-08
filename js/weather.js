// 🔑 PUT YOUR OPENWEATHERMAP API KEY HERE
const API_KEY = "4506fe7ee48be5ad0e734d39bd65e9ca";

const btn = document.getElementById("getWeather");
const cityInput = document.getElementById("city");
const result = document.getElementById("result");

btn.addEventListener("click", async () => {
  const city = cityInput.value.trim();

  // ❌ Empty input
  if (!city) {
    result.innerHTML = `
      <div class="error-box">
        Please enter a city name 🌍
      </div>
    `;
    return;
  }

  // ⏳ Loading state
  result.innerHTML = `
    <div class="result-box">
      Fetching weather data… ⏳
    </div>
  `;

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
    );

    const data = await response.json();

    // ❌ API error (invalid key, city not found, etc.)
    if (!response.ok) {
      result.innerHTML = `
        <div class="error-box">
          ${data.message || "Unable to fetch weather data"}
        </div>
      `;
      return;
    }

    // ✅ Success UI
    result.innerHTML = `
      <div class="result-box">
        <strong>${data.name}, ${data.sys.country}</strong>

        <div class="weather-grid">
          <div class="weather-item">🌡 ${data.main.temp} °C</div>
          <div class="weather-item">🤒 Feels like ${data.main.feels_like} °C</div>
          <div class="weather-item">☁ ${data.weather[0].description}</div>
          <div class="weather-item">💧 Humidity ${data.main.humidity}%</div>
          <div class="weather-item">🌬 Wind ${data.wind.speed} m/s</div>
          <div class="weather-item">🌅 Sunrise ${formatTime(data.sys.sunrise)}</div>
        </div>
      </div>
    `;
  } catch (error) {
    // ❌ Network / fetch error
    result.innerHTML = `
      <div class="error-box">
        Network error ❌ Please try again later.
      </div>
    `;
  }
});

/* ⏰ Helper: Convert UNIX time to local time */
function formatTime(timestamp) {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

fetch("http://127.0.0.1:5000/api/weather", {
  method: "POST",
  headers: {"Content-Type": "application/json"},
  body: JSON.stringify({ city })
})
.then(res => res.json())
.then(data => weatherBox.innerText = data.weather);



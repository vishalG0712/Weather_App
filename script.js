const API_KEY = "d10b06f0550b464e840141751250310";

    const locationInput = document.getElementById("locationInput");
    const searchBtn = document.getElementById("searchBtn");
    const errorEl = document.getElementById("error");
    const resultEl = document.getElementById("result");
    const currentWeatherEl = document.getElementById("currentWeather");
    const forecastEl = document.getElementById("forecast");

    function getWeather(location) {
      const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${location}&days=7&aqi=no&alerts=no`;

      fetch(url)
        .then(res => res.json())
        .then(data => {
          if (data.error) {
            showError(data.error.message);
          } else {
            showWeather(data);
          }
        })
        .catch(() => {
          showError("Unable to fetch weather data.");
        });
    }

    function showError(msg) {
      errorEl.innerText = msg;
      errorEl.classList.remove("hidden");
      resultEl.classList.add("hidden");
    }

    function showWeather(data) {
      errorEl.classList.add("hidden");
      resultEl.classList.remove("hidden");


      currentWeatherEl.innerHTML = `
        <h2 class="text-xl font-bold">${data.location.name}, ${data.location.country}</h2>
        <p class="mt-1">Local Time: ${data.location.localtime}</p>
        <div class="flex items-center gap-4 mt-3">
          <img src="https:${data.current.condition.icon}" alt="icon" />
          <div>
            <p class="text-2xl">${data.current.temp_c}°C</p>
            <p>${data.current.condition.text}</p>
            <p>Humidity: ${data.current.humidity}% | Wind: ${data.current.wind_kph} kph</p>
          </div>
        </div>
      `;

      let forecastHTML = `<h3 class="text-lg font-semibold mb-2">📅 7-Day Forecast</h3>`;
      data.forecast.forecastday.forEach(day => {
        forecastHTML += `
          <div class="bg-white/20 p-3 rounded-lg mb-2">
            <p><b>${day.date}</b></p>
            <div class="flex items-center gap-3">
              <img src="https:${day.day.condition.icon}" alt="icon" />
              <div>
                <p>${day.day.condition.text}</p>
                <p>🌡 Avg Temp: ${day.day.avgtemp_c}°C</p>
                <p>🌅 Sunrise: ${day.astro.sunrise} | 🌇 Sunset: ${day.astro.sunset}</p>
              </div>
            </div>
          </div>
        `;
      });
      forecastEl.innerHTML = forecastHTML;
    }

    searchBtn.addEventListener("click", () => {
      const location = locationInput.value.trim();
      if (location) {
        getWeather(location);
      } else {
        showError("Please enter a city name.");
      }
    });

    locationInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") searchBtn.click();
    });

    getWeather("Pune");

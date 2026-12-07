
// CampusConnect JavaScript functionality

// Light and dark mode functionality
const themeToggle = document.getElementById("theme-toggle");

// Retrieve the user's saved theme preference
const savedTheme = localStorage.getItem("theme") || "light";

// Apply the saved theme when the page loads
document.documentElement.setAttribute("data-bs-theme", savedTheme);

// Update the theme button text
function updateThemeButton(theme) {
    if (themeToggle) {
        if (theme === "dark") {
            themeToggle.textContent = "Light Mode";
        } else {
            themeToggle.textContent = "Dark Mode";
        }

        themeToggle.setAttribute(
            "aria-pressed", theme === "dark"
        );
    }
}

// Set the initial button text
updateThemeButton(savedTheme);

// Switch between light and dark mode
if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        const currentTheme = document.documentElement.getAttribute(
            "data-bs-theme"
        );

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        // Apply the new theme
        document.documentElement.setAttribute(
            "data-bs-theme", newTheme
        );

        // Save the user's preference
        localStorage.setItem("theme", newTheme);

        // Update the button text
        updateThemeButton(newTheme);
    });
}


// ========================================
// WeatherAPI Integration
// ========================================

// Campus location
const campusLocation = "Belmont, North Carolina";

// Update an HTML element if it exists
function updateText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

// Retrieve weather information from WeatherAPI
async function loadWeather() {

    const weatherPreview = document.getElementById("weather-preview");
    const weatherPage = document.getElementById("temperature");

    // Only load weather on the home and weather pages
    if (!weatherPreview && !weatherPage) {
        return;
    }

    // Retrieve the API key for this browser session
    let apiKey = sessionStorage.getItem("weatherApiKey");

    if (!apiKey) {
        apiKey = prompt("Enter your WeatherAPI key:");

        if (!apiKey || !apiKey.trim()) {
            updateText("weather-status", "API key required.");
            updateText("weather-preview", "API key required.");
            return;
        }

        apiKey = apiKey.trim();
        sessionStorage.setItem("weatherApiKey", apiKey);
    }

    // WeatherAPI forecast endpoint
    const weatherURL =
        "https://api.weatherapi.com/v1/forecast.json" +
        "?key=" + encodeURIComponent(apiKey) +
        "&q=" + encodeURIComponent(campusLocation) +
        "&days=3&aqi=no&alerts=no";

    updateText("weather-status", "Loading weather data...");
    updateText("weather-preview", "Loading weather data...");

    try {

        const response = await fetch(weatherURL);
        const data = await response.json();

        if (!response.ok || data.error) {
            throw new Error("Unable to retrieve weather data.");
        }

        const current = data.current;
        const forecast = data.forecast.forecastday;

        // Display weather on the home dashboard
        if (weatherPreview) {
            weatherPreview.innerHTML = `
                <img src="https:${current.condition.icon}"
                     alt="${current.condition.text}">

                <h3 class="display-6">
                    ${Math.round(current.temp_f)}°F
                </h3>

                <p>${current.condition.text}</p>
                <p>Belmont, North Carolina</p>
            `;
        }

        // Display current weather information
        updateText(
            "temperature",
            Math.round(current.temp_f) + "°F"
        );

        updateText(
            "weather-condition",
            current.condition.text
        );

        updateText(
            "last-updated",
            "Last updated: " + current.last_updated
        );

        updateText(
            "humidity",
            current.humidity + "%"
        );

        updateText(
            "wind-speed",
            current.wind_mph + " mph"
        );

        updateText(
            "feels-like",
            Math.round(current.feelslike_f) + "°F"
        );

        updateText(
            "rain-chance",
            forecast[0].day.daily_chance_of_rain + "%"
        );

        // Display the current weather icon
        const weatherIcon = document.getElementById("weather-icon");

        if (weatherIcon) {
            weatherIcon.src = "https:" + current.condition.icon;
            weatherIcon.alt = current.condition.text;
            weatherIcon.hidden = false;
        }

        // Display the next six hourly forecasts
        const hourlyForecast = document.getElementById("hourly-forecast");

        if (hourlyForecast) {

            hourlyForecast.innerHTML = "";

            const allHours = forecast.flatMap(day => day.hour);

            const upcomingHours = allHours.filter(
                hour => hour.time_epoch >= data.location.localtime_epoch
            ).slice(0, 6);

            upcomingHours.forEach(hour => {

                const time = new Date(hour.time_epoch * 1000)
                    .toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                        timeZone: "America/New_York"
                    });

                hourlyForecast.innerHTML += `
                    <div class="col-6 col-md-2">
                        <div class="border rounded p-3 h-100">

                            <p>${time}</p>

                            <img src="https:${hour.condition.icon}"
                                 alt="${hour.condition.text}">

                            <p>${Math.round(hour.temp_f)}°F</p>

                            <small>
                                Rain: ${hour.chance_of_rain}%
                            </small>

                        </div>
                    </div>
                `;
            });
        }

        // Display the three-day forecast
        const dailyForecast = document.getElementById("daily-forecast");

        if (dailyForecast) {

            dailyForecast.innerHTML = "";

            forecast.forEach(day => {

                const dayName = new Date(day.date + "T12:00:00")
                    .toLocaleDateString("en-US", {
                        weekday: "long"
                    });

                dailyForecast.innerHTML += `
                    <div class="col-md-4">
                        <div class="border rounded p-3 h-100">

                            <h3 class="h5">${dayName}</h3>

                            <img src="https:${day.day.condition.icon}"
                                 alt="${day.day.condition.text}">

                            <p>${day.day.condition.text}</p>

                            <p>
                                High: ${Math.round(day.day.maxtemp_f)}°F
                            </p>

                            <p>
                                Low: ${Math.round(day.day.mintemp_f)}°F
                            </p>

                        </div>
                    </div>
                `;
            });
        }

        // Display API source
        updateText(
            "weather-status",
            "Live weather data provided by WeatherAPI.com."
        );

    } catch (error) {

        // Handle unsuccessful API requests
        console.error("Weather API error:", error);

        sessionStorage.removeItem("weatherApiKey");

        updateText(
            "weather-status",
            "Unable to load weather. Check your API key and try again."
        );

        updateText(
            "weather-condition",
            "Weather temporarily unavailable."
        );

        updateText(
            "weather-preview",
            "Weather data is currently unavailable."
        );
    }
}

// Connect the refresh weather button
const refreshWeather = document.getElementById("refresh-weather");

if (refreshWeather) {
    refreshWeather.addEventListener("click", loadWeather);
}

// Load weather automatically when the page opens
loadWeather();

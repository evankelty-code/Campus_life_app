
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

// WeatherAPI key and campus location
const apiKey = "fa615c00ea204efba4f11544261611";
const campusLocation = "Belmont, North Carolina";

// WeatherAPI forecast endpoint
const weatherURL =
    "https://api.weatherapi.com/v1/forecast.json" +
    "?key=" + encodeURIComponent(apiKey) +
    "&q=" + encodeURIComponent(campusLocation) +
    "&days=3&aqi=no&alerts=no";

// Update an HTML element if it exists
function updateText(id, value) {

    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

// Retrieve live weather information
async function loadWeather() {

    const weatherPreview = document.getElementById("weather-preview");
    const weatherPage = document.getElementById("temperature");

    // Only load weather on the home and weather pages
    if (!weatherPreview && !weatherPage) {
        return;
    }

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

        // Display the weather data source
        updateText(
            "weather-status",
            "Live weather data provided by WeatherAPI.com."
        );

    } catch (error) {

        // Handle unsuccessful weather requests
        console.error("Weather API error:", error);

        updateText(
            "weather-status",
            "Unable to load weather. Please try again."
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

// Automatically load weather when the page opens
loadWeather();


// ========================================
// Campus Events and Academic Calendar
// ========================================

// Source:
// https://belmontabbeycollege.edu/academics/calendar/

// Academic calendar event information
const campusEvents = [
    {
        title: "Final Exams Begin",
        date: "2026-12-07",
        time: "Varies by class",
        location: "Assigned classrooms",
        description: "Final examinations begin for traditional classes."
    },
    {
        title: "Feast of the Immaculate Conception",
        date: "2026-12-08",
        time: "All day",
        location: "Belmont Abbey College",
        description: "No examinations are scheduled."
    },
    {
        title: "Final Examinations",
        date: "2026-12-09",
        endDate: "2026-12-11",
        time: "Varies by class",
        location: "Assigned classrooms",
        description: "Final examinations continue."
    },
    {
        title: "Final Examinations",
        date: "2026-12-14",
        time: "Varies by class",
        location: "Assigned classrooms",
        description: "Scheduled final examinations."
    },
    {
        title: "Residence Halls Close",
        date: "2026-12-15",
        time: "12:00 PM",
        location: "Campus residence halls",
        description: "Residence halls close for winter break."
    },
    {
        title: "Final Grades Due",
        date: "2026-12-17",
        time: "12:00 PM",
        location: "Registrar's Office",
        description: "Deadline for submitting final course grades."
    },
    {
        title: "Residence Halls Reopen",
        date: "2027-01-10",
        time: "10:00 AM",
        location: "Campus residence halls",
        description: "Students may return for the spring semester."
    },
    {
        title: "Spring Registration",
        date: "2027-01-11",
        time: "See academic calendar",
        location: "Belmont Abbey College",
        description: "Spring registration and course changes begin."
    },
    {
        title: "Spring Classes Begin",
        date: "2027-01-12",
        time: "Varies by class",
        location: "Assigned classrooms",
        description: "Traditional spring semester classes begin."
    },
    {
        title: "Drop/Add Deadline",
        date: "2027-01-15",
        time: "4:00 PM",
        location: "Registrar's Office",
        description: "Deadline for most spring course changes."
    },
    {
        title: "Martin Luther King Jr. Day",
        date: "2027-01-18",
        time: "All day",
        location: "Belmont Abbey College",
        description: "No classes are scheduled."
    },
    {
        title: "Mid-Semester Break",
        date: "2027-03-06",
        endDate: "2027-03-14",
        time: "All day",
        location: "Belmont Abbey College",
        description: "Traditional classes are on break."
    },
    {
        title: "Easter Break",
        date: "2027-03-25",
        endDate: "2027-03-29",
        time: "All day",
        location: "Belmont Abbey College",
        description: "Classes are suspended for Easter break."
    },
    {
        title: "Last Day of Classes",
        date: "2027-05-03",
        time: "Varies by class",
        location: "Belmont Abbey College",
        description: "Traditional spring semester classes conclude."
    },
    {
        title: "Commencement",
        date: "2027-05-15",
        time: "11:00 AM",
        location: "Check official commencement information",
        description: "Graduation ceremony for graduating students."
    }
];

// Convert dates into a readable format
function formatEventDate(date) {
    return new Date(date + "T12:00:00")
        .toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        });
}

// Display single-day and multi-day events
function getEventDateRange(event) {
    if (event.endDate) {
        return formatEventDate(event.date) +
            " - " + formatEventDate(event.endDate);
    }

    return formatEventDate(event.date);
}

// Get today's date using campus time
function getTodayDate() {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const year = parts.find(part => part.type === "year").value;
    const month = parts.find(part => part.type === "month").value;
    const day = parts.find(part => part.type === "day").value;

    return `${year}-${month}-${day}`;
}

// Find and sort upcoming campus events
function getUpcomingEvents() {

    const today = getTodayDate();

    return campusEvents
        .filter(event => (event.endDate || event.date) >= today)
        .sort((a, b) => a.date.localeCompare(b.date));
}

// Display upcoming events on the home page
function displayEventsPreview() {

    const preview = document.getElementById("events-preview");

    if (!preview) {
        return;
    }

    const upcomingEvents = getUpcomingEvents().slice(0, 3);

    preview.innerHTML = "";

    if (upcomingEvents.length === 0) {
        preview.textContent = "No upcoming events in the current calendar.";
        return;
    }

    upcomingEvents.forEach(event => {

        preview.innerHTML += `
            <div class="border-bottom pb-2 mb-3">
                <h3 class="h6">${event.title}</h3>
                <p class="mb-1">${getEventDateRange(event)}</p>
                <small>${event.time}</small>
            </div>
        `;
    });
}

// Display information about a selected event
function showEventDetails(event) {

    const details = document.getElementById("event-details");

    if (!details) {
        return;
    }

    details.innerHTML = `
        <h3 class="h5">${event.title}</h3>

        <p>
            <strong>Date:</strong>
            ${getEventDateRange(event)}
        </p>

        <p>
            <strong>Time:</strong>
            ${event.time}
        </p>

        <p>
            <strong>Location:</strong>
            ${event.location}
        </p>

        <p>
            <strong>Description:</strong>
            ${event.description}
        </p>

        <a href="https://belmontabbeycollege.edu/academics/calendar/"
           target="_blank"
           rel="noopener noreferrer"
           class="btn btn-outline-primary">
            Official Academic Calendar
        </a>
    `;
}

// Display the upcoming events list
function displayEventsList() {

    const eventsList = document.getElementById("events-list");

    if (!eventsList) {
        return;
    }

    const upcomingEvents = getUpcomingEvents();

    eventsList.innerHTML = "";

    if (upcomingEvents.length === 0) {
        eventsList.textContent = "No upcoming events in the current calendar.";
        return;
    }

    upcomingEvents.forEach(event => {

        const eventCard = document.createElement("div");

        eventCard.className = "border rounded p-3 mb-3";

        eventCard.innerHTML = `
            <h3 class="h5">${event.title}</h3>

            <p>${getEventDateRange(event)}</p>

            <button class="btn btn-outline-primary btn-sm">
                View Details
            </button>
        `;

        // Show event details when the button is clicked
        eventCard.querySelector("button")
            .addEventListener("click", function () {
                showEventDetails(event);
            });

        eventsList.appendChild(eventCard);
    });
}

// Display events for the selected calendar date
function displayCalendarEvents(selectedDate) {

    const calendar = document.getElementById("calendar");
    const details = document.getElementById("event-details");

    if (!calendar) {
        return;
    }

    const selectedEvents = campusEvents.filter(event =>
        selectedDate >= event.date &&
        selectedDate <= (event.endDate || event.date)
    );

    calendar.innerHTML = "";

    if (details) {
        details.textContent = "Select an event to view its details.";
    }

    if (selectedEvents.length === 0) {
        calendar.textContent =
            "No events listed for this date.";

        return;
    }

    selectedEvents.forEach(event => {

        const eventButton = document.createElement("button");

        eventButton.className =
            "btn btn-outline-primary w-100 mb-2";

        eventButton.textContent = event.title;

        eventButton.addEventListener("click", function () {
            showEventDetails(event);
        });

        calendar.appendChild(eventButton);
    });
}

// Connect the calendar date selector
const eventDateInput = document.getElementById("event-date");

if (eventDateInput) {

    // Set the calendar to today's date
    eventDateInput.value = getTodayDate();

    displayCalendarEvents(eventDateInput.value);

    // Update the calendar when a new date is selected
    eventDateInput.addEventListener("change", function () {

        displayCalendarEvents(eventDateInput.value);
    });
}

// Load campus events when the page opens
displayEventsPreview();
displayEventsList();

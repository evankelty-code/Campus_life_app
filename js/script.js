
"use strict";

// ========================================
// CampusConnect JavaScript Functionality
// ========================================

// ========================================
// Light and Dark Mode
// ========================================

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme") || "light";

document.documentElement.setAttribute("data-bs-theme", savedTheme);

// Update the theme button text
function updateThemeButton(theme) {
    if (themeToggle) {
        themeToggle.textContent =
            theme === "dark" ? "Light Mode" : "Dark Mode";

        themeToggle.setAttribute(
            "aria-pressed", theme === "dark"
        );
    }
}

updateThemeButton(savedTheme);

// Switch between light and dark mode
if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        const currentTheme = document.documentElement.getAttribute(
            "data-bs-theme"
        );

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        document.documentElement.setAttribute(
            "data-bs-theme", newTheme
        );

        localStorage.setItem("theme", newTheme);

        updateThemeButton(newTheme);
    });
}


// ========================================
// WeatherAPI Integration
// ========================================

// Insert your existing WeatherAPI key below
const apiKey = "YOUR_WEATHER_API_KEY";

const campusLocation = "Belmont, North Carolina";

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

    const weatherPreview =
        document.getElementById("weather-preview");

    const weatherPage =
        document.getElementById("temperature");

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
        const weatherIcon =
            document.getElementById("weather-icon");

        if (weatherIcon) {

            weatherIcon.src =
                "https:" + current.condition.icon;

            weatherIcon.alt = current.condition.text;
            weatherIcon.hidden = false;
        }

        // Display the next six hourly forecasts
        const hourlyForecast =
            document.getElementById("hourly-forecast");

        if (hourlyForecast) {

            hourlyForecast.innerHTML = "";

            const allHours = forecast.flatMap(
                day => day.hour
            );

            const upcomingHours = allHours.filter(
                hour =>
                    hour.time_epoch >=
                    data.location.localtime_epoch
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
        const dailyForecast =
            document.getElementById("daily-forecast");

        if (dailyForecast) {

            dailyForecast.innerHTML = "";

            forecast.forEach(day => {

                const dayName =
                    new Date(day.date + "T12:00:00")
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
                                High:
                                ${Math.round(day.day.maxtemp_f)}°F
                            </p>

                            <p>
                                Low:
                                ${Math.round(day.day.mintemp_f)}°F
                            </p>

                        </div>
                    </div>
                `;
            });
        }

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
const refreshWeather =
    document.getElementById("refresh-weather");

if (refreshWeather) {
    refreshWeather.addEventListener("click", loadWeather);
}

loadWeather();


// ========================================
// Campus Events and Academic Calendar
// ========================================

// Source:
// https://belmontabbeycollege.edu/academics/calendar/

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
        title: "Winter Break",
        date: "2026-12-16",
        endDate: "2027-01-09",
        time: "All day",
        location: "Belmont Abbey College",
        description: "Estimated winter break period between residence hall closure and reopening."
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
        title: "St. Benedict's Day",
        date: "2027-03-22",
        time: "All day",
        location: "Belmont Abbey College",
        description: "College closed. No classes for 16-week sessions."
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
    },
    {
        title: "Memorial Day",
        date: "2027-05-31",
        time: "All day",
        location: "Belmont Abbey College",
        description: "College closed for Memorial Day."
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

    const values = Object.fromEntries(
        parts.map(part => [part.type, part.value])
    );

    return `${values.year}-${values.month}-${values.day}`;
}

// Find and sort upcoming campus events
function getUpcomingEvents() {

    const today = getTodayDate();

    return campusEvents
        .filter(event =>
            (event.endDate || event.date) >= today
        )
        .sort((a, b) =>
            a.date.localeCompare(b.date)
        );
}

// Display upcoming events on the home page
function displayEventsPreview() {

    const preview =
        document.getElementById("events-preview");

    if (!preview) {
        return;
    }

    const upcomingEvents =
        getUpcomingEvents().slice(0, 3);

    preview.innerHTML = "";

    if (upcomingEvents.length === 0) {

        preview.textContent =
            "No upcoming events in the current calendar.";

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

    const details =
        document.getElementById("event-details");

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

    const eventsList =
        document.getElementById("events-list");

    if (!eventsList) {
        return;
    }

    const upcomingEvents = getUpcomingEvents();

    eventsList.innerHTML = "";

    if (upcomingEvents.length === 0) {

        eventsList.textContent =
            "No upcoming events in the current calendar.";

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

        eventCard.querySelector("button")
            .addEventListener("click", function () {
                showEventDetails(event);
            });

        eventsList.appendChild(eventCard);
    });
}

// Display events for the selected calendar date
function displayCalendarEvents(selectedDate) {

    const calendar =
        document.getElementById("calendar");

    const details =
        document.getElementById("event-details");

    if (!calendar) {
        return;
    }

    const selectedEvents = campusEvents.filter(event =>
        selectedDate >= event.date &&
        selectedDate <= (event.endDate || event.date)
    );

    calendar.innerHTML = "";

    if (details) {
        details.textContent =
            "Select an event to view its details.";
    }

    if (selectedEvents.length === 0) {

        calendar.textContent =
            "No events listed for this date.";

        return;
    }

    selectedEvents.forEach(event => {

        const eventButton =
            document.createElement("button");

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
const eventDateInput =
    document.getElementById("event-date");

if (eventDateInput) {

    eventDateInput.value = getTodayDate();

    displayCalendarEvents(eventDateInput.value);

    eventDateInput.addEventListener("change", function () {

        displayCalendarEvents(eventDateInput.value);
    });
}

displayEventsPreview();
displayEventsList();


// ========================================
// Dining Hall Schedule and Live Countdown
// ========================================

// Regular dining hours by day of the week
// Source: Belmont Abbey Dine on Campus
// Sunday = 0, Saturday = 6

const diningHours = {
    0: [
        ["10:00", "14:00"],
        ["17:00", "19:00"]
    ],
    1: [["07:00", "20:30"]],
    2: [["07:00", "20:30"]],
    3: [["07:00", "20:30"]],
    4: [["07:00", "20:30"]],
    5: [["07:00", "19:00"]],
    6: [
        ["09:00", "14:00"],
        ["17:00", "19:00"]
    ]
};


// ========================================
// Holiday and Academic Break Scheduling
// ========================================

// Source: Belmont Abbey College
// 2026-2027 Academic Calendar
//
// Special dining closures are estimated using
// academic holidays and school breaks.
//
// These are not confirmed dining announcements.
// Students should verify hours with Dine on Campus.
//
// An empty array represents a full-day closure.

// Individual holiday closures
const diningExceptions = {

    // Labor Day
    "2026-09-07": [],

    // Christmas Day
    "2026-12-25": [],

    // New Year's Day
    "2027-01-01": [],

    // Martin Luther King Jr. Day
    "2027-01-18": [],

    // St. Benedict's Day
    "2027-03-22": [],

    // Memorial Day
    "2027-05-31": []
};

// Holiday names for the weekly schedule
const diningHolidayNames = {
    "2026-09-07": "Labor Day",
    "2026-12-25": "Christmas Day",
    "2027-01-01": "New Year's Day",
    "2027-01-18": "Martin Luther King Jr. Day",
    "2027-03-22": "St. Benedict's Day",
    "2027-05-31": "Memorial Day"
};

// Extended academic break schedules
const diningBreaks = [
    {
        name: "Fall Break",
        startDate: "2026-10-15",
        endDate: "2026-10-18",
        hours: []
    },
    {
        name: "Thanksgiving Break",
        startDate: "2026-11-25",
        endDate: "2026-11-29",
        hours: []
    },
    {
        name: "Winter Break",
        startDate: "2026-12-16",
        endDate: "2027-01-09",
        hours: []
    },
    {
        name: "Spring Break",
        startDate: "2027-03-06",
        endDate: "2027-03-14",
        hours: []
    },
    {
        name: "Easter Break",
        startDate: "2027-03-25",
        endDate: "2027-03-29",
        hours: []
    }
];

// Get current time in Belmont, North Carolina
function getCampusTime(instant = new Date()) {

    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    }).formatToParts(instant);

    const values = Object.fromEntries(
        parts.map(part => [part.type, part.value])
    );

    return new Date(
        `${values.year}-${values.month}-${values.day}` +
        `T${values.hour}:${values.minute}:${values.second}Z`
    );
}

// Find the academic break associated with a date
function getDiningBreak(date) {

    const dateKey = date.toISOString().slice(0, 10);

    return diningBreaks.find(breakPeriod =>
        dateKey >= breakPeriod.startDate &&
        dateKey <= breakPeriod.endDate
    );
}

// Retrieve dining hours for a specific date
function getDiningHours(date) {

    const dateKey = date.toISOString().slice(0, 10);

    // Individual holiday exceptions take priority
    if (Object.hasOwn(diningExceptions, dateKey)) {
        return diningExceptions[dateKey];
    }

    // Check for an extended academic break
    const schoolBreak = getDiningBreak(date);

    if (schoolBreak) {
        return schoolBreak.hours;
    }

    // Otherwise, use regular weekly dining hours
    return diningHours[date.getUTCDay()];
}

// Retrieve the name of a holiday or school break
function getDiningScheduleName(date) {

    const dateKey = date.toISOString().slice(0, 10);

    if (Object.hasOwn(diningHolidayNames, dateKey)) {
        return diningHolidayNames[dateKey];
    }

    const schoolBreak = getDiningBreak(date);

    return schoolBreak ? schoolBreak.name : "";
}

// Convert scheduled time into a campus wall-clock date
function createDiningTime(date, time) {

    const result = new Date(date);

    const [hours, minutes] =
        time.split(":").map(Number);

    result.setUTCHours(hours, minutes, 0, 0);

    return result;
}

// Convert a campus wall-clock time into a real timestamp.
// This accounts for Eastern Standard and Daylight Time.
function campusTimeToTimestamp(campusDate) {

    const target = campusDate.getTime();

    let timestamp = target;

    for (let i = 0; i < 4; i++) {

        const localTime =
            getCampusTime(new Date(timestamp)).getTime();

        const difference = target - localTime;

        if (difference === 0) {
            break;
        }

        timestamp += difference;
    }

    return timestamp;
}

// Convert military time to standard time
function formatDiningTime(time) {

    const [hours, minutes] =
        time.split(":").map(Number);

    const period = hours >= 12 ? "PM" : "AM";

    return (hours % 12 || 12) + ":" +
        String(minutes).padStart(2, "0") +
        " " + period;
}

// Format countdown into days, hours, minutes and seconds
function formatCountdown(milliseconds) {

    const totalSeconds = Math.max(
        0,
        Math.ceil(milliseconds / 1000)
    );

    const days = Math.floor(totalSeconds / 86400);

    const hours = Math.floor(
        (totalSeconds % 86400) / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;

    const remainingTime =
        String(hours).padStart(2, "0") + "h " +
        String(minutes).padStart(2, "0") + "m " +
        String(seconds).padStart(2, "0") + "s";

    if (days > 0) {
        return days + "d " + remainingTime;
    }

    return remainingTime;
}

// Format dining hours for display
function formatDiningHours(periods) {

    if (periods.length === 0) {
        return "Closed";
    }

    return periods.map(period => {

        return formatDiningTime(period[0]) +
            " - " +
            formatDiningTime(period[1]);

    }).join(" | ");
}

// Display dining hours and identify academic closures
function getDiningHoursLabel(date) {

    const periods = getDiningHours(date);

    const scheduleName = getDiningScheduleName(date);

    if (scheduleName && periods.length === 0) {

        return "Estimated closure - " + scheduleName;
    }

    if (scheduleName) {

        return formatDiningHours(periods) +
            " - " + scheduleName;
    }

    return formatDiningHours(periods);
}

// Display a notice about estimated holiday schedules
function displayDiningScheduleNotice() {

    if (document.getElementById("dining-schedule-notice")) {
        return;
    }

    const scheduleElement = document.getElementById(
        "weekly-dining-schedule"
    );

    const statusElement = document.getElementById(
        "dining-status"
    );

    const target = scheduleElement || statusElement;

    if (!target) {
        return;
    }

    const notice = document.createElement("p");

    notice.id = "dining-schedule-notice";
    notice.className = "small text-body-secondary mt-3";

    notice.innerHTML = `
        Holiday and academic break closures are estimated
        using the 2026-2027 academic calendar.
        Confirm current hours through
        <a href="https://dineoncampus.com/belmontabbey/hours-of-operation"
           target="_blank"
           rel="noopener noreferrer">
            Dine on Campus
        </a>.
    `;

    target.insertAdjacentElement("afterend", notice);
}

// Display the upcoming seven-day dining schedule
function displayWeeklyDiningSchedule() {

    const scheduleElement = document.getElementById(
        "weekly-dining-schedule"
    );

    if (!scheduleElement) {
        return;
    }

    const now = getCampusTime();

    scheduleElement.innerHTML = "";

    for (let i = 0; i < 7; i++) {

        const date = new Date(now);

        date.setUTCDate(date.getUTCDate() + i);

        const dayName = date.toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric",
            timeZone: "UTC"
        });

        const periods = getDiningHours(date);

        const row = document.createElement("div");

        row.className = "border-bottom py-3";

        const heading = document.createElement("h3");

        heading.className = "h6";
        heading.textContent = dayName;

        const hours = document.createElement("p");

        hours.className = "mb-0";
        hours.textContent = getDiningHoursLabel(date);

        // Highlight holiday and break closures
        if (periods.length === 0) {

            hours.classList.add(
                "text-danger",
                "fw-bold"
            );
        }

        row.appendChild(heading);
        row.appendChild(hours);

        scheduleElement.appendChild(row);
    }
}

// Track the last displayed date
let lastDiningDate = "";

// Update the dining hall countdown
function updateDiningCountdown() {

    const now = getCampusTime();

    const actualNow = Date.now();

    const today = now.toISOString().slice(0, 10);

    const todayHours = getDiningHours(now);

    const scheduleName = getDiningScheduleName(now);

    // Display the current date
    updateText(
        "current-date",
        now.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
            timeZone: "UTC"
        })
    );

    // Display today's dining hours
    updateText(
        "today-dining-hours",
        getDiningHoursLabel(now)
    );

    // Refresh the weekly schedule when the date changes
    if (today !== lastDiningDate) {

        displayWeeklyDiningSchedule();

        lastDiningDate = today;
    }

    let currentPeriod = null;
    let nextPeriod = null;

    // Search up to one year for the next opening.
    // This supports extended academic break closures.
    for (let i = 0; i < 366; i++) {

        const date = new Date(now);

        date.setUTCDate(date.getUTCDate() + i);

        const periods = getDiningHours(date);

        periods.forEach(period => {

            const start = createDiningTime(
                date,
                period[0]
            );

            const end = createDiningTime(
                date,
                period[1]
            );

            // Determine whether the dining hall is open
            if (now >= start && now < end) {

                currentPeriod = {
                    start: start,
                    end: end,
                    closingTime: period[1]
                };
            }

            // Find the next scheduled opening
            if (
                start > now &&
                (!nextPeriod || start < nextPeriod.start)
            ) {

                nextPeriod = {
                    start: start,
                    openingTime: period[0]
                };
            }
        });

        // Stop searching once an applicable period is found
        if (currentPeriod || nextPeriod) {
            break;
        }
    }

    const diningStatus = document.getElementById(
        "dining-status"
    );

    // Dining hall is currently open
    if (currentPeriod) {

        if (diningStatus) {

            diningStatus.textContent =
                "Dining Hall is Open";

            diningStatus.className =
                "text-success fw-bold";
        }

        updateText(
            "next-meal",
            "Dining Hall Closes At " +
            formatDiningTime(currentPeriod.closingTime)
        );

        updateText(
            "countdown",
            formatCountdown(
                campusTimeToTimestamp(currentPeriod.end) -
                actualNow
            )
        );

    // Dining hall is currently closed
    } else if (nextPeriod) {

        if (diningStatus) {

            if (scheduleName && todayHours.length === 0) {

                diningStatus.textContent =
                    "Estimated Closure - " + scheduleName;

            } else {

                diningStatus.textContent =
                    "Dining Hall is Closed";
            }

            diningStatus.className =
                "text-danger fw-bold";
        }

        const openingDate = nextPeriod.start
            .toISOString().slice(0, 10);

        // Include the date so extended closures are clear
        const dayName = openingDate === today
            ? "Today"
            : nextPeriod.start.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
                timeZone: "UTC"
            });

        const openingLabel =
            scheduleName && todayHours.length === 0
                ? "Estimated Reopening "
                : "Dining Hall Opens ";

        updateText(
            "next-meal",
            openingLabel + dayName + " at " +
            formatDiningTime(nextPeriod.openingTime)
        );

        updateText(
            "countdown",
            formatCountdown(
                campusTimeToTimestamp(nextPeriod.start) -
                actualNow
            )
        );

    } else {

        if (diningStatus) {

            diningStatus.textContent =
                "Dining Hall is Closed";

            diningStatus.className =
                "text-danger fw-bold";
        }

        updateText(
            "next-meal",
            "No upcoming opening hours available"
        );

        updateText("countdown", "--h --m --s");
    }
}

// Run dining functionality only on the home and dining pages
if (
    document.getElementById("next-meal") ||
    document.getElementById("countdown") ||
    document.getElementById("weekly-dining-schedule")
) {

    // Display dining schedule information immediately
    updateDiningCountdown();

    // Display the academic schedule disclaimer
    displayDiningScheduleNotice();

    // Update the countdown every second
    setInterval(updateDiningCountdown, 1000);
}

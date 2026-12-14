
# CampusConnect - Campus Life App

## Project Overview

CampusConnect is a responsive web application designed to help
Belmont Abbey College students stay informed and organized.

The application provides a centralized platform for accessing
campus events, academic dates, live weather forecasts, and
dining hall information.

The goal of CampusConnect is to improve the student experience
by making important campus information easily accessible
through a single website.

## Features

### Home Dashboard

- Centralized campus information
- Upcoming campus events
- Current weather conditions
- Dining hall status and real-time countdown
- Navigation to individual feature pages

### Campus Events

- Upcoming academic and campus events
- Interactive calendar
- Date-based event filtering
- Individual event descriptions and details
- Academic holidays and school breaks

### Live Weather

- Current weather conditions in Belmont, North Carolina
- Current temperature and feels-like temperature
- Hourly weather forecast
- Three-day weather forecast
- Humidity, wind speed, and chance of rain
- Manual weather refresh button

### Campus Dining

- Dining hall opening and closing hours
- Automatic open and closed status based on scheduled hours
- Real-time countdown until the next opening or closing
- Upcoming seven-day dining schedule
- Separate weekday and weekend schedules
- Link to the official campus dining website

### Holiday and Academic Break Scheduling

The dining hall schedule incorporates estimated closures
based on the Belmont Abbey College 2026-2027 academic
calendar.

The application supports:

- Individual holiday closures
- Extended academic break closures
- Automatic switching between regular and special schedules
- Holiday and academic break names displayed in the schedule
- Countdown calculations during extended closures
- Upcoming opening dates following academic breaks
- Countdown formatting using days, hours, minutes, and seconds
- Eastern Time conversion for scheduled opening and closing times

Individual holiday exceptions take priority over academic
break schedules and regular weekly dining hours.

Special schedules are estimated using academic calendar
information because official holiday dining hours were
not available.

Students should confirm actual operating hours through
the official Dine on Campus website.

### Light and Dark Mode

- Interactive theme toggle
- User preferences saved using localStorage
- Consistent theme across all website pages

### Responsive Design

- Mobile-friendly navigation
- Responsive Bootstrap grid layout
- Support for desktop, tablet, and mobile devices

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Bootstrap 5.3.3
- WeatherAPI.com
- Fetch API
- localStorage
- Git
- GitHub
- Visual Studio Code
- Live Server

## APIs and Data Sources

### WeatherAPI.com

WeatherAPI.com provides current weather conditions and
forecast information for Belmont, North Carolina.

Website:
https://www.weatherapi.com/

The application uses JavaScript and the Fetch API to retrieve
weather information and dynamically display it on the website.

### Belmont Abbey College

Campus events, academic calendar information, and estimated
holiday dining closures are based on the Belmont Abbey
College 2026-2027 academic calendar.

Academic Calendar:
https://belmontabbeycollege.edu/academics/calendar/

### Dine on Campus

Regular dining hall hours are based on the locally stored
Belmont Abbey College dining schedule.

Website:
https://dineoncampus.com/belmontabbey/hours-of-operation

The dining schedule is stored locally in JavaScript because
the dining API restricts cross-origin browser requests.

The countdown is calculated in real time using Eastern Time
and the stored dining schedule.

Holiday and academic break closures are estimates rather
than verified dining announcements.

## Project Structure

Campus Life App/
├── index.html
├── events.html
├── weather.html
├── dining.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/

## Installation and Setup

1. Clone the Campus Life App GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if necessary.
4. Configure access to WeatherAPI.com.
5. Right-click index.html.
6. Select Open with Live Server.
7. Navigate through the website using the navigation bar.

To clone the repository:

    git clone https://github.com/evankelty-code/Campus_life_app.git

## How to Use the Application

### Home Page

Open the home page to view upcoming campus events,
current weather conditions, and dining hall information.

### Events Page

Select a date using the calendar or select an upcoming
event to view additional information.

### Weather Page

View current weather conditions, hourly forecasts, and
the three-day forecast.

Select the refresh button to retrieve updated weather data.

### Dining Page

View the current dining hall status, today's operating
hours, the next scheduled opening or closing, and the
upcoming seven-day schedule.

Holiday and academic break schedules are automatically
applied based on the current date.

### Theme Toggle

Select the light or dark mode button to change the
website's appearance.

The selected theme is saved between browsing sessions.

## Updating Dining Schedules

The regular weekly dining schedule is stored in the
diningHours object in js/script.js.

Individual holiday exceptions are stored in the
diningExceptions object.

Extended academic breaks are stored in the diningBreaks
array.

An empty array represents a full-day closure.

When official dining hours become available, the special
schedules can be updated without modifying the countdown
or weekly schedule logic.

## API Key Security

WeatherAPI.com requires an API key to retrieve weather data.

Private API keys should not be committed to a public GitHub
repository or exposed in publicly accessible JavaScript files.

A secure backend integration is recommended for public
deployment.

The current client-side implementation cannot keep an API
key secret. Use a provider-approved public client credential
if available, or a secure backend for private credentials.

## Additional Features

The following additional features were implemented to improve
the functionality and usability of CampusConnect:

- Real-time dining hall countdown
- Holiday and academic break dining schedule support
- Extended closure countdown support
- Light and dark mode with persistent user preferences
- Date-based campus event filtering
- Dynamic weather information
- Responsive website layout

## Feedback and Final Improvements

### Unit 12 MVP Feedback

The Unit 12 MVP submission received a grade of 100%.

The existing application structure and functionality were
maintained because no major revisions were required.

### Unit 13 Peer Code Review

Peer feedback highlighted the organization of the JavaScript,
the use of comments, the dining hall countdown, and the
weather API error handling.

The primary suggestion was to incorporate different dining
hours for holidays and school breaks.

### Final Project Improvements

The following improvements were incorporated in response
to the peer review and final project requirements:

- Added individual holiday scheduling.
- Added extended academic break scheduling.
- Increased the countdown search period to 366 days.
- Added holiday and academic break labels.
- Improved countdown formatting for extended closures.
- Added a disclaimer identifying estimated dining closures.
- Updated project documentation.
- Added time-zone conversion for dining countdown calculations.

## Error Handling

CampusConnect includes error handling for unsuccessful weather
requests and unavailable weather information.

The locally stored dining schedule allows the dining countdown
to operate without relying on external dining API requests.

If no upcoming dining hall opening is available within the
search period, the application displays an appropriate message.

## Known Limitations

- Dining schedules must be manually updated when official
  dining hours change.
- Holiday and academic break closures are estimated using
  the academic calendar.
- Actual dining hall operating hours may differ from the
  estimated closure schedule.
- The academic calendar and holiday schedule must be
  updated for future academic years.
- Weather information requires an internet connection and
  valid API access.
- Campus event information requires periodic updates.
- Summer dining schedules are not currently included.
- Client-side API credentials are visible to website visitors.

## Future Improvements

- Automatic campus event synchronization
- Live dining hall API integration
- Official holiday and school break dining schedules
- Dining hall menu information
- Campus event search functionality
- Personalized student notifications
- Secure backend API integration
- Additional live API integrations

## Deployment

CampusConnect is hosted using GitHub Pages.

### GitHub Repository

https://github.com/evankelty-code/Campus_life_app

### Deployed Website

https://evankelty-code.github.io/Campus_life_app/

### Deployment Instructions

1. Push the project files to the GitHub repository.
2. Open the repository settings.
3. Navigate to the Pages section.
4. Select Deploy from a branch.
5. Select the main branch.
6. Select the root folder.
7. Save the deployment settings.
8. Open the generated GitHub Pages URL.
9. Verify that all pages and features work correctly.

## Final Testing Checklist

- [ ] Navigation between all four pages
- [ ] Responsive desktop, tablet, and mobile layouts
- [ ] Light and dark mode persistence
- [ ] Weather API integration
- [ ] Campus event calendar and filtering
- [ ] Real-time dining hall countdown
- [ ] Weekly dining hall schedule
- [ ] Holiday closure scheduling
- [ ] Extended academic break scheduling
- [ ] Countdown accuracy during time-zone transitions
- [ ] Accessibility and keyboard navigation
- [ ] Error handling
- [ ] GitHub Pages deployment

## Author

Evan Kelty

Computer Science and Cybersecurity Student

Belmont Abbey College

## Acknowledgments

- Belmont Abbey College
- Belmont Abbey College Office of the Registrar
- WeatherAPI.com
- Dine on Campus
- Bootstrap
- Unit 13 Peer Code Review

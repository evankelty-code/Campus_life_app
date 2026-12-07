
# Campus Life App

## Project Overview

Campus Life App is a responsive web application designed to help
Belmont Abbey College students stay informed and organized.
The application provides a centralized platform for accessing
campus events, academic dates, live weather forecasts, and
dining hall information.

The goal of Campus Life App is to improve the student experience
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

Website: https://www.weatherapi.com/

The application uses JavaScript and the Fetch API to retrieve
weather information and dynamically display it on the website.

### Belmont Abbey College

Campus event and academic calendar information is based on
published Belmont Abbey College information.

Website: https://belmontabbeycollege.edu/

### Dine on Campus

Dining hall hours are based on published Belmont Abbey College
dining schedules from Dine on Campus.

Website:
https://dineoncampus.com/belmontabbey/locations/dining-hall

The dining schedule is stored locally in JavaScript because
the dining API restricts cross-origin browser requests.

The countdown is calculated in real time using the current
Eastern Time and the stored dining schedule.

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

## API Key Security

WeatherAPI.com requires an API key to retrieve weather data.

Private API keys should not be committed to a public GitHub
repository or exposed in publicly accessible JavaScript files.

A secure backend integration is recommended for public
deployment.

## Additional Features

The following additional features were implemented to improve
the functionality and usability of Campus Life App:

- Real-time dining hall countdown
- Light and dark mode with persistent user preferences
- Date-based campus event filtering
- Dynamic weather information
- Responsive website layout

## Error Handling

Campus Life App includes error handling for unsuccessful weather
requests and unavailable weather information.

The locally stored dining schedule allows the dining countdown
to operate without relying on external dining API requests.

## Known Limitations

- Dining schedules must be manually updated when official
  dining hours change.
- Holiday closures and academic breaks may require manual
  schedule adjustments.
- Weather information requires an internet connection and
  valid API access.
- Campus event information may require periodic updates.
- The dining countdown may be inaccurate during daylight
  saving time transitions.

## Future Improvements

- Automatic campus event synchronization
- Live dining hall API integration
- Dining hall menu information
- Campus event search functionality
- Personalized student notifications
- Secure backend API integration

## Author

Evan Kelty

Computer Science and Cybersecurity Student

Belmont Abbey College

## Acknowledgments

- Belmont Abbey College
- WeatherAPI.com
- Dine on Campus
- Bootstrap
## Deployment

Campus Life App is hosted using GitHub Pages.

The application can be accessed directly through a web
browser without installing additional software.

## Final Testing

The following functionality was included in final testing:

- Navigation between all four pages
- Responsive desktop, tablet, and mobile layouts
- Light and dark mode persistence
- Weather API integration
- Campus event calendar and filtering
- Real-time dining hall countdown
- Weekly dining hall schedule
- Accessibility and keyboard navigation
- Error handling
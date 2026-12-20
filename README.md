# Atmosphere Weather Generator

A responsive React weather dashboard that generates simulated weather for any
city or town. It does not connect to weather services and does not provide
real-time forecasts.

## Features

- Search any city or town; no predefined city list is required
- Randomly generated conditions, temperatures, and atmospheric readings
- Celsius/Fahrenheit toggle with a mathematically accurate conversion
- Condition, humidity, wind direction and speed, air quality, pressure,
  visibility, cloud coverage, UV index, dew point, sunrise, and sunset
- Loading animation, input validation, and recent-search history
- Optional browser geolocation; generated conditions remain simulated
- Responsive dashboard and reduced-motion support
- Persistent notice: **SIMULATED WEATHER DATA – NOT REAL-TIME**

## Requirements

- Node.js and npm

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:3000`. No API key, `.env` file, or internet connection
is needed after dependencies are installed.

## Test and build

```bash
npm test -- --watchAll=false --runInBand
npm run build
```

## Data transparency

Every displayed weather measurement is generated locally by JavaScript and is
for demonstration only. City labels do not trigger geocoding or external
requests. A small built-in label map identifies a few common city examples;
all other input is accepted and labeled as a user-entered location.

## Deployment

The project includes a Create React App build configuration and a Vercel
rewrite for the single-page dashboard. No weather-service environment
variables or credentials are required.

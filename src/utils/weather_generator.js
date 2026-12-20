const WEATHER_CONDITIONS = [
  {
    name: 'Sunny',
    icon: '☀️',
    descriptions: ['Clear skies', 'Bright sunshine', 'Mostly sunny'],
    temperatureRange: [20, 38],
    humidityRange: [25, 68],
    visibilityRange: [12, 20],
    cloudRange: [0, 20],
    uvRange: [5, 11],
  },
  {
    name: 'Cloudy',
    icon: '☁️',
    descriptions: ['Overcast skies', 'Partly cloudy', 'Clouds throughout the day'],
    temperatureRange: [10, 30],
    humidityRange: [35, 82],
    visibilityRange: [8, 18],
    cloudRange: [40, 100],
    uvRange: [1, 6],
  },
  {
    name: 'Rainy',
    icon: '🌧️',
    descriptions: ['Light rain showers', 'Steady rainfall', 'Passing rain'],
    temperatureRange: [10, 27],
    humidityRange: [70, 100],
    visibilityRange: [1, 9],
    cloudRange: [65, 100],
    uvRange: [0, 4],
  },
  {
    name: 'Thunderstorm',
    icon: '⛈️',
    descriptions: ['Thunderstorms nearby', 'Scattered thunderstorms', 'Rain with thunder'],
    temperatureRange: [16, 32],
    humidityRange: [65, 100],
    visibilityRange: [1, 8],
    cloudRange: [75, 100],
    uvRange: [0, 4],
  },
  {
    name: 'Foggy',
    icon: '🌫️',
    descriptions: ['Patches of fog', 'Misty conditions', 'Dense fog in places'],
    temperatureRange: [2, 19],
    humidityRange: [82, 100],
    visibilityRange: [0.2, 1.5],
    cloudRange: [70, 100],
    uvRange: [0, 3],
  },
  {
    name: 'Snowy',
    icon: '❄️',
    descriptions: ['Light snowfall', 'Snow showers', 'Steady snow'],
    temperatureRange: [-15, 4],
    humidityRange: [50, 92],
    visibilityRange: [0.5, 9],
    cloudRange: [45, 100],
    uvRange: [0, 4],
  },
];

const COMPASS_DIRECTIONS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
const CITY_LOCATION_LABELS = {
  chennai: 'India',
  madurai: 'India',
  mumbai: 'India',
  london: 'United Kingdom',
  tokyo: 'Japan',
  'new york': 'United States',
  'new york city': 'United States',
};

let lastGeneratedTemperature = null;

function randomInteger(minimum, maximum, random) {
  return Math.floor(random() * (maximum - minimum + 1)) + minimum;
}

function randomDecimal(minimum, maximum, random) {
  return Math.round((minimum + random() * (maximum - minimum)) * 10) / 10;
}

function choose(items, random) {
  return items[Math.floor(random() * items.length)];
}

function roundToOneDecimal(value) {
  return Math.round(value * 10) / 10;
}

export function toFahrenheit(celsius) {
  return roundToOneDecimal((celsius * 9) / 5 + 32);
}

export function getAirQualityCategory(aqi) {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy for sensitive groups';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very unhealthy';
  return 'Hazardous';
}

function getUvCategory(uvIndex) {
  if (uvIndex <= 2) return 'Low';
  if (uvIndex <= 5) return 'Moderate';
  if (uvIndex <= 7) return 'High';
  if (uvIndex <= 10) return 'Very high';
  return 'Extreme';
}

function calculateDewPoint(temperatureC, humidity) {
  const magnusA = 17.27;
  const magnusB = 237.7;
  const gamma = Math.log(humidity / 100) + (magnusA * temperatureC) / (magnusB + temperatureC);
  return roundToOneDecimal((magnusB * gamma) / (magnusA - gamma));
}

function formatClock(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function generateWeather(cityName, random = Math.random) {
  const name = typeof cityName === 'string' ? cityName.trim() : '';
  if (!name) throw new Error('A city or town name is required.');

  const weather = choose(WEATHER_CONDITIONS, random);
  const [minimumTemperature, maximumTemperature] = weather.temperatureRange;
  let temperatureC = randomDecimal(minimumTemperature, maximumTemperature, random);

  if (temperatureC === lastGeneratedTemperature) {
    temperatureC = roundToOneDecimal(
      temperatureC < maximumTemperature ? temperatureC + 0.1 : temperatureC - 0.1
    );
  }
  lastGeneratedTemperature = temperatureC;

  const humidity = randomInteger(...weather.humidityRange, random);
  const aqi = randomInteger(5, 500, random);
  const uvIndex = randomInteger(...weather.uvRange, random);
  const feelsLikeC = roundToOneDecimal(temperatureC + randomDecimal(-4, 4, random));
  const lowC = roundToOneDecimal(temperatureC - randomDecimal(1, 7, random));
  const highC = roundToOneDecimal(temperatureC + randomDecimal(1, 7, random));
  const dewPointC = calculateDewPoint(temperatureC, humidity);
  const cityKey = name.toLocaleLowerCase();

  return {
    name,
    locationLabel: CITY_LOCATION_LABELS[cityKey] || 'User-entered location',
    condition: weather.name,
    description: choose(weather.descriptions, random),
    icon: weather.icon,
    temperatureC,
    temperatureF: toFahrenheit(temperatureC),
    feelsLikeC,
    feelsLikeF: toFahrenheit(feelsLikeC),
    lowC,
    lowF: toFahrenheit(lowC),
    highC,
    highF: toFahrenheit(highC),
    humidity,
    windSpeedKmh: randomInteger(0, 55, random),
    windDirection: choose(COMPASS_DIRECTIONS, random),
    pressureHpa: randomInteger(980, 1035, random),
    visibilityKm: randomDecimal(...weather.visibilityRange, random),
    cloudCoverage: randomInteger(...weather.cloudRange, random),
    aqi,
    airQualityCategory: getAirQualityCategory(aqi),
    uvIndex,
    uvCategory: getUvCategory(uvIndex),
    dewPointC,
    dewPointF: toFahrenheit(dewPointC),
    sunrise: formatClock(randomInteger(5 * 60, 7 * 60 + 59, random)),
    sunset: formatClock(randomInteger(17 * 60, 20 * 60 + 30, random)),
    generatedAt: new Date().toISOString(),
  };
}

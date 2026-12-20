import {
  generateWeather,
  getAirQualityCategory,
  toFahrenheit,
} from './weather_generator';

test('generates all supported conditions with matching icons and plausible measurements', () => {
  const expectedConditions = ['Sunny', 'Cloudy', 'Rainy', 'Thunderstorm', 'Foggy', 'Snowy'];

  expectedConditions.forEach((condition, index) => {
    let firstValue = true;
    const random = () => {
      if (firstValue) {
        firstValue = false;
        return (index + 0.1) / expectedConditions.length;
      }
      return 0.5;
    };

    const weather = generateWeather(`Town ${index}`, random);
    expect(weather.condition).toBe(condition);
    expect(weather.icon).toBeTruthy();
    expect(weather.humidity).toBeGreaterThanOrEqual(0);
    expect(weather.humidity).toBeLessThanOrEqual(100);
    expect(weather.windSpeedKmh).toBeGreaterThanOrEqual(0);
    expect(weather.windSpeedKmh).toBeLessThanOrEqual(55);
    expect(weather.pressureHpa).toBeGreaterThanOrEqual(980);
    expect(weather.pressureHpa).toBeLessThanOrEqual(1035);
    expect(weather.temperatureF).toBe(toFahrenheit(weather.temperatureC));
    expect(weather.lowC).toBeLessThan(weather.temperatureC);
    expect(weather.highC).toBeGreaterThan(weather.temperatureC);
  });
});

test('changes temperature on consecutive searches even when random values repeat', () => {
  const first = generateWeather('Chennai', () => 0.5);
  const second = generateWeather('Chennai', () => 0.5);

  expect(second.temperatureC).not.toBe(first.temperatureC);
  expect(second.generatedAt).toBeTruthy();
});

test.each([
  [0, 32],
  [100, 212],
  [-40, -40],
])('converts %s Celsius to %s Fahrenheit', (celsius, fahrenheit) => {
  expect(toFahrenheit(celsius)).toBe(fahrenheit);
});

test.each([
  [0, 'Good'],
  [51, 'Moderate'],
  [101, 'Unhealthy for sensitive groups'],
  [151, 'Unhealthy'],
  [201, 'Very unhealthy'],
  [301, 'Hazardous'],
])('categorizes AQI %s as %s', (aqi, category) => {
  expect(getAirQualityCategory(aqi)).toBe(category);
});

test('rejects empty city names', () => {
  expect(() => generateWeather('  ')).toThrow('A city or town name is required.');
});

function WeatherCard({ weather, unit, onUnitChange, onRefresh, isLoading }) {
  const temperature = unit === 'C' ? weather.temperatureC : weather.temperatureF;
  const feelsLike = unit === 'C' ? weather.feelsLikeC : weather.feelsLikeF;
  const minimum = unit === 'C' ? weather.lowC : weather.lowF;
  const maximum = unit === 'C' ? weather.highC : weather.highF;
  const alternateTemperature = unit === 'C' ? weather.temperatureF : weather.temperatureC;
  const alternateUnit = unit === 'C' ? 'F' : 'C';
  const generatedTime = new Date(weather.generatedAt).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
  const formatTemperature = (value) => `${Math.round(value)}°${unit}`;

  return (
    <article className="weather_card">
      <header className="weather_card_header">
        <div>
          <p className="weather_eyebrow">Current conditions</p>
          <h2 className="city_name">{weather.name}</h2>
          <p className="weather_time">{weather.locationLabel} · Generated at {generatedTime}</p>
        </div>
        <div className="weather_actions">
          <div className="unit_toggle" role="group" aria-label="Temperature units">
            <button
              className={`unit_button${unit === 'C' ? ' unit_button_active' : ''}`}
              type="button"
              onClick={() => onUnitChange('C')}
              aria-pressed={unit === 'C'}
            >
              °C
            </button>
            <button
              className={`unit_button${unit === 'F' ? ' unit_button_active' : ''}`}
              type="button"
              onClick={() => onUnitChange('F')}
              aria-pressed={unit === 'F'}
            >
              °F
            </button>
          </div>
          <button
            className="refresh_button"
            type="button"
            onClick={onRefresh}
            disabled={isLoading}
            aria-label="Generate new weather"
          >
            ↻
          </button>
        </div>
      </header>

      <section className="weather_main" aria-label="Primary weather conditions">
        <div className="weather_temperature">
          <p className="temperature_value">{formatTemperature(temperature)}</p>
          <p className="alternate_temperature">Also {Math.round(alternateTemperature)}°{alternateUnit}</p>
          <p className="weather_condition">{weather.condition}</p>
          <p className="weather_description">{weather.description}</p>
        </div>
        <span className="weather_icon" role="img" aria-label={weather.condition}>
          {weather.icon}
        </span>
      </section>

      <footer className="weather_extremes">
        <div>
          <span>Feels like</span>
          <strong>{formatTemperature(feelsLike)}</strong>
        </div>
        <div>
          <span>Low</span>
          <strong>{formatTemperature(minimum)}</strong>
        </div>
        <div>
          <span>High</span>
          <strong>{formatTemperature(maximum)}</strong>
        </div>
      </footer>
    </article>
  );
}

export default WeatherCard;

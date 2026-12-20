function WeatherDetails({ weather, unit }) {
  const dewPoint = unit === 'C' ? weather.dewPointC : weather.dewPointF;
  const unitSymbol = unit === 'C' ? 'C' : 'F';
  const airQualityClass = weather.airQualityCategory.toLowerCase().replace(/\s+/g, '_');

  const details = [
    {
      label: 'Condition',
      value: weather.condition,
      icon: weather.icon,
      note: weather.description,
      className: 'condition_detail',
    },
    {
      label: 'Humidity',
      value: `${weather.humidity}%`,
      icon: '◌',
      note: 'Relative humidity',
    },
    {
      label: 'Wind',
      value: `${weather.windSpeedKmh} km/h`,
      icon: '≋',
      note: `From ${weather.windDirection}`,
    },
    {
      label: 'Air quality',
      value: weather.airQualityCategory,
      icon: '◉',
      note: `AQI ${weather.aqi}`,
      className: `air_quality_${airQualityClass}`,
    },
    {
      label: 'Pressure',
      value: `${weather.pressureHpa} hPa`,
      icon: '◍',
      note: 'Atmospheric pressure',
    },
    {
      label: 'Visibility',
      value: `${weather.visibilityKm.toFixed(1)} km`,
      icon: '◫',
      note: 'Estimated distance',
    },
    {
      label: 'Cloud coverage',
      value: `${weather.cloudCoverage}%`,
      icon: '☁',
      note: 'Sky coverage',
    },
    {
      label: 'UV index',
      value: weather.uvIndex,
      icon: '☀',
      note: weather.uvCategory,
    },
    {
      label: 'Dew point',
      value: `${Math.round(dewPoint)}°${unitSymbol}`,
      icon: '💧',
      note: 'Estimated',
    },
  ];

  return (
    <section className="details_section" aria-label="Weather details">
      <div className="section_heading">
        <h2>Weather details</h2>
        <p>Simulated atmospheric readings</p>
      </div>
      <div className="details_grid">
        {details.map((detail) => (
          <article className={`detail_card ${detail.className || ''}`} key={detail.label}>
            <span className="detail_icon" aria-hidden="true">{detail.icon}</span>
            <div className="detail_content">
              <p className="detail_label">{detail.label}</p>
              <strong className="detail_value">{detail.value}</strong>
              <p className="detail_note">{detail.note}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="sun_times" aria-label="Sunrise and sunset">
        <div className="sun_time">
          <span className="sun_time_icon" aria-hidden="true">↑</span>
          <div>
            <p className="detail_label">Sunrise</p>
            <strong>{weather.sunrise}</strong>
          </div>
        </div>
        <div className="sun_time">
          <span className="sun_time_icon" aria-hidden="true">↓</span>
          <div>
            <p className="detail_label">Sunset</p>
            <strong>{weather.sunset}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WeatherDetails;

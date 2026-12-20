import { useEffect, useRef, useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';
import { generateWeather } from './utils/weather_generator';

const HISTORY_STORAGE_KEY = 'weather_recent_searches';
const GENERATION_DELAY_MS = 500;

function App() {
  const [weather, setWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('C');
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const savedSearches = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY));
      return Array.isArray(savedSearches)
        ? savedSearches.filter((city) => typeof city === 'string').slice(0, 5)
        : [];
    } catch {
      return [];
    }
  });
  const generationTimer = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(recentSearches));
    } catch (storageError) {
      console.warn('Recent searches could not be saved in this browser.', storageError);
    }
  }, [recentSearches]);

  useEffect(() => () => window.clearTimeout(generationTimer.current), []);

  function addRecentSearch(city) {
    setRecentSearches((existing) => [
      city,
      ...existing.filter((item) => item.toLowerCase() !== city.toLowerCase()),
    ].slice(0, 5));
  }

  function searchCity(city, locationLabel) {
    const normalizedCity = city.trim();
    if (!normalizedCity) {
      setError({ code: 'EMPTY_CITY', message: 'Please enter a city name.' });
      return;
    }

    window.clearTimeout(generationTimer.current);
    setError(null);
    setWeather(null);
    setIsLoading(true);

    generationTimer.current = window.setTimeout(() => {
      try {
        const generatedWeather = generateWeather(normalizedCity);
        if (locationLabel) generatedWeather.locationLabel = locationLabel;
        setWeather(generatedWeather);
        addRecentSearch(normalizedCity);
      } catch (generationError) {
        setError({
          code: 'GENERATION_ERROR',
          message: generationError.message,
        });
      } finally {
        setIsLoading(false);
      }
    }, GENERATION_DELAY_MS);
  }

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      setError({
        code: 'GEOLOCATION_ERROR',
        message: 'Geolocation is not supported by this browser. Search for a location instead.',
      });
      return;
    }

    setError(null);
    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        searchCity(
          'Current location',
          `Approx. ${latitude.toFixed(2)}, ${longitude.toFixed(2)}`
        );
      },
      () => {
        setIsLoading(false);
        setError({
          code: 'GEOLOCATION_ERROR',
          message: 'Location permission was denied or unavailable.',
        });
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }

  const condition = weather?.condition.toLowerCase() || '';
  const backgroundClass = condition === 'sunny'
    ? 'weather_clear'
    : condition === 'rainy' || condition === 'thunderstorm'
      ? 'weather_rain'
      : condition === 'snowy'
        ? 'weather_snow'
        : condition === 'cloudy' || condition === 'foggy'
          ? 'weather_cloud'
          : 'weather_default';

  const now = new Date();
  const dateText = now.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className={`app_shell ${backgroundClass}`}>
      <header className="app_header">
        <button className="brand" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Go to top">
          <span className="brand_mark" aria-hidden="true">◉</span>
          <span>Atmosphere</span>
        </button>
        <div className="header_actions">
          <time className="current_date" dateTime={now.toISOString()}>{dateText}</time>
          <button className="location_button" type="button" onClick={useCurrentLocation} disabled={isLoading}>
            <span aria-hidden="true">⌖</span>
            Current location
          </button>
        </div>
      </header>

      <main className="dashboard" aria-busy={isLoading}>
        <section className="hero_section">
          <div className="hero_heading">
            <p className="hero_eyebrow">Weather forecast</p>
            <h1>Discover the weather<br />around you</h1>
          </div>
          <SearchBar onSearch={searchCity} isLoading={isLoading} />
        </section>

        <p className="simulation_notice" role="note">
          SIMULATED WEATHER DATA – NOT REAL-TIME
        </p>

        {recentSearches.length > 0 && (
          <nav className="recent_searches" aria-label="Recent searches">
            <span>Recent</span>
            {recentSearches.map((city) => (
              <button type="button" key={city} onClick={() => searchCity(city)} disabled={isLoading}>
                {city}
              </button>
            ))}
          </nav>
        )}

        {error && <ErrorMessage code={error.code} message={error.message} />}
        {isLoading && <Loading />}

        {!isLoading && weather && (
          <div className="weather_layout">
            <WeatherCard
              weather={weather}
              unit={unit}
              onUnitChange={setUnit}
              onRefresh={() => searchCity(weather.name, weather.locationLabel)}
              isLoading={isLoading}
            />
            <WeatherDetails weather={weather} unit={unit} />
          </div>
        )}

        {!isLoading && !weather && !error && (
          <section className="empty_state">
            <div className="empty_icon" aria-hidden="true">☁</div>
            <h2>Where would you like to check?</h2>
            <p>Search any city or town to generate a fresh set of simulated weather conditions.</p>
          </section>
        )}
      </main>

      <footer className="app_footer">
        <p>Weather data is randomly generated for demonstration only.</p>
      </footer>
    </div>
  );
}

export default App;

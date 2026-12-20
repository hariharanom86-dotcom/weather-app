import { useState } from 'react';

function SearchBar({ onSearch, isLoading }) {
  const [query, setQuery] = useState('');
  const [validationError, setValidationError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setValidationError('Please enter a city name.');
      return;
    }

    if (trimmedQuery.length < 2) {
      setValidationError('City name must contain at least two characters.');
      return;
    }

    setValidationError('');
    onSearch(trimmedQuery);
  }

  function clearSearch() {
    setQuery('');
    setValidationError('');
  }

  return (
    <div className="search_section">
      <form className="search_form" onSubmit={handleSubmit} noValidate>
        <label className="search_label" htmlFor="city_search">Search city</label>
        <div className="search_control">
          <span className="search_icon" aria-hidden="true">⌕</span>
          <input
            id="city_search"
            className="search_input"
            type="text"
            value={query}
            maxLength={80}
            disabled={isLoading}
            onChange={(event) => {
              setQuery(event.target.value);
              if (validationError) setValidationError('');
            }}
            placeholder="Search for a city..."
            autoComplete="off"
            aria-invalid={Boolean(validationError)}
            aria-describedby={validationError ? 'search_error' : undefined}
          />
          {query && (
            <button className="clear_button" type="button" onClick={clearSearch} aria-label="Clear search">
              ×
            </button>
          )}
          <button className="search_button" type="submit" disabled={isLoading}>
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </div>
        {validationError && (
          <p className="search_validation" id="search_error" role="alert">{validationError}</p>
        )}
      </form>
    </div>
  );
}

export default SearchBar;

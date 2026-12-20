const messages = {
  EMPTY_CITY: 'Please enter a city name.',
  GENERATION_ERROR: 'Simulated weather could not be generated. Please try again.',
  GEOLOCATION_ERROR: 'Your location could not be accessed. Check your browser permission and try again.',
};

function ErrorMessage({ code, message }) {
  return (
    <aside className="error_message" role="alert" aria-live="assertive">
      <span className="error_icon" aria-hidden="true">!</span>
      <div>
        <strong>Weather unavailable</strong>
        <p>{messages[code] || message || 'Something went wrong while loading the weather.'}</p>
      </div>
    </aside>
  );
}

export default ErrorMessage;

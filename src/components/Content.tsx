import type { ContentProps } from '../types';

function Content({ status, data, error, city, units, onSave }: ContentProps) {
  // Initial state
  if (status === 'idle') {
    return (
      <section>
        <h2>Weather forecast</h2>
        <p>Search for a city to see its current weather.</p>
      </section>
    );
  }

  // Loading state
  if (status === 'loading') {
    return (
      <section>
        <p>Loading weather for {city}...</p>
      </section>
    );
  }

  // Error state
  if (status === 'error') {
    return (
      <section>
        <h2>Something went wrong</h2>
        <p role="alert">{error}</p>
      </section>
    );
  }

  // Success state
  if (status === 'success' && data) {
    return (
      <section>
        <h2>Weather in {city}</h2>
        <h3>
          {data.tempC.toFixed(1)}
          {units === 'metric' ? ' °C' : ' °F'}
        </h3>
        <button type="button" onClick={onSave}>
          Save Location
        </button>
      </section>
    );
  }

  return null;
}

export default Content;

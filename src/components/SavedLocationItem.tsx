import { useEffect } from 'react';
import { getWeatherByCoords } from '../services/weather';
import type { SavedLocationItemProps } from '../types';

function SavedLocationItem({ location, onRemove, onRefetch, dispatch }: SavedLocationItemProps) {
  useEffect(() => {
    if (location.status !== 'loading') return;

    const controller = new AbortController();

    getWeatherByCoords(location.latitude, location.longitude, location.units, controller.signal)
      .then((weather) => {
        return dispatch({
          type: 'REFETCH_SUCCESS',
          payload: {
            ...location,
            weather: {
              tempC: Number(weather.temperature_2m.toFixed(1)),
              code: weather.weather_code,
              fetchedAt: Date.now(),
            },
          },
        });
      })
      .catch((error) => {
        if (error instanceof Error ? error.message : 'Something went wrong.') {
          return;
        }
        return dispatch({
          type: 'REFETCH_ERROR',
          payload: {
            ...location,
            error: error instanceof Error ? error.message : 'Something went wrong.',
            status: 'error',
          },
        });
      });

    return () => {
      controller.abort();
    };
  }, [location.status, location.latitude, location.longitude, location.units]);

  if (location.status === 'loading') {
    return <div className="saved-location-item">Loading...</div>;
  }
  if (location.status === 'error') {
    return <div className="saved-location-item">Error: {location.error}</div>;
  }
  return (
    <div className="saved-location-item">
      {location.name} {location.weather?.tempC} {location.units === 'metric' ? '°C' : '°F'}{' '}
      <button type="button" onClick={onRemove}>
        Remove
      </button>
      <button type="button" onClick={onRefetch}>
        Refetch
      </button>
    </div>
  );
}

export default SavedLocationItem;

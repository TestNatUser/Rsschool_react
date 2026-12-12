import { useEffect, useState } from 'react';

import type { WeatherQuery, WeatherResult, Status } from '../types';
import { getWeather } from '../services/weather';

interface UseWeatherReturn {
  data: WeatherResult | null;
  status: Status;
  error: string | null;
}

export function useWeather(query: WeatherQuery | null): UseWeatherReturn {
  const [data, setData] = useState<WeatherResult | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query || !query.city.trim()) return;
    const { city, units } = query;
    const controller = new AbortController();

    async function fetchWeather() {
      setStatus('loading');
      setError('Loading weather...');

      try {
        const result = await getWeather(city.trim(), units, controller.signal);

        setData(result);
        setStatus('success');
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }

        setError(err instanceof Error ? err.message : 'Something went wrong.');

        setStatus('error');
      }
    }

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [query]);

  const hasQuery = Boolean(query?.city.trim());

  return hasQuery ? { data, status, error } : { data: null, status: 'idle', error: null };
}

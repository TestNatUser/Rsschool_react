import type { Units, WeatherResult, WeatherData, WeatherApiResponse } from '../types';
import convertTemperature from '../utils/converter';
import urlSetup from '../utils/urlSetup';
import responseHandler from '../utils/responseHandler';
import { getLocation } from './location';

export async function getWeather(
  city: string,
  units: Units,
  signal?: AbortSignal,
): Promise<WeatherResult> {
  const weatherUrl = new URL(`${import.meta.env.VITE_OPEN_METEO_URL}/forecast`);

  const location = await getLocation(city, signal);

  const weatherUrlWithParams = urlSetup(weatherUrl, {
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: 'temperature_2m,weather_code',
    temperature_unit: units === 'metric' ? 'celsius' : 'fahrenheit',
  });

  const weatherData: WeatherData = (
    await responseHandler<WeatherApiResponse>(
      weatherUrlWithParams,
      { signal },
      'Failed to fetch weather data.',
    )
  ).current;

  const result: WeatherResult = {
    tempC: convertTemperature(weatherData.temperature_2m, units),
    code: weatherData.weather_code,
    fetchedAt: Date.now(),
  };

  return result;
}

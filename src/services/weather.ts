import type { Units, WeatherResult, WeatherData, WeatherApiResponse } from '../types';
import urlSetup from '../utils/urlSetup';
import responseHandler from '../utils/responseHandler';
import { getLocation } from './location';

export async function getWeather(
  city: string,
  units: Units,
  signal?: AbortSignal,
): Promise<WeatherResult> {
  const location = await getLocation(city, signal);

  const weatherData: WeatherData = await getWeatherByCoords(
    location.latitude,
    location.longitude,
    units,
    signal,
  );

  const result: WeatherResult = {
    name: location.name,
    country: location.country,
    latitude: location.latitude,
    longitude: location.longitude,
    tempC: weatherData.temperature_2m,
    code: weatherData.weather_code,
    fetchedAt: Date.now(),
  };

  return result;
}

export async function getWeatherByCoords(
  latitude: number,
  longitude: number,
  units: Units,
  signal?: AbortSignal,
): Promise<WeatherData> {
  const weatherUrl = new URL(`${import.meta.env.VITE_OPEN_METEO_URL}/forecast`);

  const weatherUrlWithParams = urlSetup(weatherUrl, {
    latitude: String(latitude),
    longitude: String(longitude),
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

  return weatherData;
}

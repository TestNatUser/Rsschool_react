import type { GeoData } from '../types';
import responseHandler from '../utils/responseHandler';
import urlSetup from '../utils/urlSetup';

export async function getLocation(city: string, signal?: AbortSignal) {
  const geoUrl = new URL(`${import.meta.env.VITE_GEOCODING_METEO_URL}/search`);
  const geoUrlWithParams = urlSetup(geoUrl, { name: city, count: '1' });
  const geoData: GeoData = await responseHandler<GeoData>(
    geoUrlWithParams,
    { signal },
    'Failed to find city. Please try again.',
  );
  const location = geoData.results?.[0];
  if (!location) {
    throw new Error('City not found');
  }
  return location;
}
export default getLocation;

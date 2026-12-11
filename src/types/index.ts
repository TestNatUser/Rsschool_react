export type Units = 'metric' | 'imperial';
export type UnitsSelectorProps = {
  unit: Units;
  handleUnitsChange: (value: Units) => void;
};
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export interface WeatherQuery {
  city: string;
  units: Units;
}

// Data returned by the weather API
export interface WeatherResult {
  tempC: number;
  code: number;
  fetchedAt: number;
}

export interface ContentProps {
  status: Status;
  data: WeatherResult | null;
  error: string | null;
  city: string;
  units: Units;
}

export interface GeoData {
  results?: {
    latitude: number;
    longitude: number;
    name: string;
    country: string;
  }[];
}

export interface WeatherData {
  temperature_2m: number;
  weather_code: number;
}

export type WeatherApiResponse = {
  current: WeatherData;
};

export interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

import type { SavedLocation } from '.';

export type Units = 'metric' | 'imperial';
export type UnitsSelectorProps = {
  unit: Units;
  onUnitChange: (value: Units) => void;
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
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  tempC: number;
  code: number;
  fetchedAt: number;
}

export interface ContentProps {
  status: Status;
  data: WeatherResult | null;
  error: string | null;
  units: Units;
  onSave: () => void;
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

export type SavedLocationsAction =
  | { type: 'ADD'; payload: SavedLocation }
  | { type: 'REMOVE'; payload: SavedLocation }
  | {
      type: 'REFETCH_START';
      payload: SavedLocation;
    }
  | {
      type: 'REFETCH_SUCCESS';
      payload: SavedLocation;
    }
  | {
      type: 'REFETCH_ERROR';
      payload: SavedLocation;
    };

export type LocationKey = Pick<SavedLocation, 'name' | 'latitude' | 'longitude' | 'units'>;

export interface SavedLocationItemProps {
  location: SavedLocation;
  onRemove: () => void;
  onRefetch: () => void;
  dispatch: (action: SavedLocationsAction) => void;
}

export interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (location: SavedLocation) => void;
  onRefetch: (location: SavedLocation) => void;
  dispatch: (action: SavedLocationsAction) => void;
}

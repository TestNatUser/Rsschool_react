import type { LocationKey, SavedLocation, SavedLocationsAction } from '../types';

function isSameLocation(a: LocationKey, b: LocationKey): boolean {
  return (
    a.name === b.name &&
    a.latitude === b.latitude &&
    a.longitude === b.longitude &&
    a.units === b.units
  );
}

function updateLocation(
  state: SavedLocation[],
  target: LocationKey,
  patch: Partial<SavedLocation>,
): SavedLocation[] {
  return state.map((location) =>
    isSameLocation(location, target) ? { ...location, ...patch } : location,
  );
}

export function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD': {
      const exists = state.some((location) => isSameLocation(location, action.payload));

      if (exists) {
        return state.map((location) =>
          isSameLocation(location, action.payload)
            ? { ...action.payload, id: location.id }
            : location,
        );
      }

      return [...state, action.payload];
    }

    case 'REMOVE':
      return state.filter((location) => !isSameLocation(location, action.payload));

    case 'REFETCH_START':
      return updateLocation(state, action.payload, { status: 'loading', error: undefined });

    case 'REFETCH_SUCCESS':
      return updateLocation(state, action.payload, {
        weather: action.payload.weather,
        status: 'success',
        error: undefined,
      });

    case 'REFETCH_ERROR':
      return updateLocation(state, action.payload, {
        status: 'error',
        error: action.payload.error,
      });

    default:
      return state;
  }
}

export default savedLocationsReducer;

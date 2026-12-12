import type { SavedLocation, SavedLocationsAction } from '../types';

function isSameLocation(a: SavedLocation, b: SavedLocation): boolean {
  return (
    a.name === b.name &&
    a.latitude === b.latitude &&
    a.longitude === b.longitude &&
    a.units === b.units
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
      return state.map((location) =>
        isSameLocation(location, action.payload)
          ? { ...location, status: 'loading', error: undefined }
          : location,
      );

    case 'REFETCH_SUCCESS':
      return state.map((location) =>
        isSameLocation(location, action.payload)
          ? {
              ...location,
              weather: action.payload.weather,
              status: 'success',
              error: undefined,
            }
          : location,
      );

    case 'REFETCH_ERROR':
      return state.map((location) =>
        isSameLocation(location, action.payload)
          ? {
              ...location,
              status: 'error',
              error: action.payload.message,
            }
          : location,
      );

    default:
      return state;
  }
}

export default savedLocationsReducer;

import type { SavedLocation, SavedLocationsAction } from '../types';

export function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD': {
      const exists = state.some((location) => location.id === action.payload.id);

      if (exists) {
        return state.map((location) =>
          location.id === action.payload.id ? action.payload : location,
        );
      }

      return [...state, action.payload];
    }

    case 'REMOVE':
      return state.filter((location) => location.id !== action.payload.id);

    case 'REFETCH_START':
      return state.map((location) =>
        location.id === action.payload.id
          ? { ...location, status: 'loading', error: undefined }
          : location,
      );

    case 'REFETCH_SUCCESS':
      return state.map((location) =>
        location.id === action.payload.id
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
        location.id === action.payload.id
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

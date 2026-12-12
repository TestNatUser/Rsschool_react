import { describe, it, expect } from 'vitest';
import savedLocationsReducer from './savedLocationsReducer';
import type { SavedLocation, SavedLocationsAction } from '../types';

const location: SavedLocation = {
  id: '1',
  name: 'Warsaw',
  latitude: 52.23,
  longitude: 21.01,
  units: 'metric',
  status: 'success',
  weather: {
    tempC: 20,
    code: 1,
    fetchedAt: 1000,
  },
};

const secondLocation: SavedLocation = {
  id: '2',
  name: 'Berlin',
  latitude: 52.52,
  longitude: 13.4,
  units: 'metric',
  status: 'success',
  weather: {
    tempC: 18,
    code: 2,
    fetchedAt: 1000,
  },
};

describe('savedLocationsReducer', () => {
  // ADD
  it('adds a new location', () => {
    const result = savedLocationsReducer([], {
      type: 'ADD',
      payload: location,
    });

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(location);
  });

  it('does not add a duplicate location', () => {
    const result = savedLocationsReducer([location], {
      type: 'ADD',
      payload: {
        ...location,
        id: 'different-id',
      },
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('updates an existing location while preserving its original id', () => {
    const updatedLocation: SavedLocation = {
      ...location,
      id: 'different-id',
      weather: {
        tempC: 25,
        code: 3,
        fetchedAt: 2000,
      },
    };

    const result = savedLocationsReducer([location], {
      type: 'ADD',
      payload: updatedLocation,
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
    expect(result[0].weather?.tempC).toBe(25);
  });

  it('allows locations with different units', () => {
    const imperialLocation = {
      ...location,
      id: '3',
      units: 'imperial' as const,
    };

    const result = savedLocationsReducer([location], {
      type: 'ADD',
      payload: imperialLocation,
    });

    expect(result).toHaveLength(2);
  });

  // REMOVE
  it('removes a saved location', () => {
    const result = savedLocationsReducer([location, secondLocation], {
      type: 'REMOVE',
      payload: location,
    });

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Berlin');
  });

  it('keeps the state unchanged when removing a location that does not exist', () => {
    const result = savedLocationsReducer([], {
      type: 'REMOVE',
      payload: location,
    });

    expect(result).toEqual([]);
  });

  // REFETCH_START
  it('sets the location status to loading', () => {
    const result = savedLocationsReducer([location], {
      type: 'REFETCH_START',
      payload: location,
    });

    expect(result[0].status).toBe('loading');
    expect(result[0].error).toBeUndefined();
  });

  // REFETCH_SUCCESS
  it('updates weather after a successful refetch', () => {
    const updatedLocation: SavedLocation = {
      ...location,
      status: 'loading',
      weather: {
        tempC: 25,
        code: 3,
        fetchedAt: 2000,
      },
    };

    const result = savedLocationsReducer([location], {
      type: 'REFETCH_SUCCESS',
      payload: updatedLocation,
    });

    expect(result[0].status).toBe('success');
    expect(result[0].weather).toEqual(updatedLocation.weather);
    expect(result[0].error).toBeUndefined();
  });

  // REFETCH_ERROR
  it('sets the location status to error after a failed refetch', () => {
    const failedLocation: SavedLocation = {
      ...location,
      status: 'error',
      error: 'Network error',
    };

    const result = savedLocationsReducer([location], {
      type: 'REFETCH_ERROR',
      payload: failedLocation,
    });

    expect(result[0].status).toBe('error');
    expect(result[0].error).toBe('Network error');
  });

  // Immutability
  it('does not mutate the original state', () => {
    const state = [location];

    const result = savedLocationsReducer(state, {
      type: 'REFETCH_START',
      payload: location,
    });

    expect(result).not.toBe(state);
    expect(state[0].status).toBe('success');
    expect(result[0].status).toBe('loading');
  });

  it('preserves other locations when updating one location', () => {
    const state = [location, secondLocation];

    const result = savedLocationsReducer(state, {
      type: 'REFETCH_START',
      payload: location,
    });

    expect(result[0].status).toBe('loading');
    expect(result[1]).toEqual(secondLocation);
  });

  // Unknown action
  it('returns the original state for an unknown action', () => {
    const state = [location];

    const result = savedLocationsReducer(state, {
      type: 'UNKNOWN',
    } as unknown as SavedLocationsAction);

    expect(result).toBe(state);
  });
});

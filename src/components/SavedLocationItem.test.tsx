import SavedLocationItem from './SavedLocationItem';
import { render, screen, waitFor } from '@testing-library/react';
import { it, expect, vi } from 'vitest';
import type { SavedLocation } from '../types';

const locationMetric: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5074,
  longitude: -0.1278,
  units: 'metric',
  status: 'success',
  weather: {
    tempC: 20,
    code: 1,
    fetchedAt: Date.now(),
  },
};

const locationImperial: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5074,
  longitude: -0.1278,
  units: 'imperial',
  status: 'success',
  weather: {
    tempC: 68,
    code: 1,
    fetchedAt: Date.now(),
  },
};

const locationError: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5074,
  longitude: -0.1278,
  units: 'metric',
  status: 'error',
};

const locationLoading: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5074,
  longitude: -0.1278,
  units: 'metric',
  status: 'loading',
};

const onRemove = vi.fn();
const onRefetch = vi.fn();
const dispatch = vi.fn();

// Success metric
it('correctly displays the temperature in metric units', () => {
  render(
    <SavedLocationItem
      location={locationMetric}
      onRemove={onRemove}
      onRefetch={onRefetch}
      dispatch={dispatch}
    />,
  );

  expect(screen.getByText(/London 20 °C/i)).toBeInTheDocument();
});

// Success imperial
it('correctly displays the temperature in imperial units', () => {
  render(
    <SavedLocationItem
      location={locationImperial}
      onRemove={onRemove}
      onRefetch={onRefetch}
      dispatch={dispatch}
    />,
  );
  expect(screen.getByText(/London 68 °F/i)).toBeInTheDocument();
});

//Loading error
it('displays a loading error message when the temperature is not available', () => {
  render(
    <SavedLocationItem
      location={locationError}
      onRemove={onRemove}
      onRefetch={onRefetch}
      dispatch={dispatch}
    />,
  );
  expect(screen.getByText(/Error/i)).toBeInTheDocument();
});

//Loading state
it('displays a loading message when the temperature is not available', () => {
  render(
    <SavedLocationItem
      location={locationLoading}
      onRemove={onRemove}
      onRefetch={onRefetch}
      dispatch={dispatch}
    />,
  );
  expect(screen.getByText(/Loading/i)).toBeInTheDocument();
});

it('dispatches fallback message when a non-Error is thrown', async () => {
  const spy = vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce('unexpected failure');

  render(
    <SavedLocationItem
      location={{ ...locationMetric, status: 'loading' }}
      onRemove={onRemove}
      onRefetch={onRefetch}
      dispatch={dispatch}
    />,
  );

  await waitFor(() => {
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'REFETCH_ERROR',
        payload: expect.objectContaining({
          error: 'Something went wrong.',
        }),
      }),
    );
  });

  spy.mockRestore();
});

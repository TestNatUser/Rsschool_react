import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach, beforeAll, afterEach, afterAll } from 'vitest';
import { App } from './App';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer();
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

const mockWeather = {
  name: 'Warsaw',
  country: 'Poland',
  latitude: 52.23,
  longitude: 21.01,
  tempC: 20,
  code: 1,
  fetchedAt: Date.now(),
};

const mockSavedLocation = {
  id: '1',
  name: 'Warsaw',
  latitude: 52.23,
  longitude: 21.01,
  units: 'metric' as const,
  status: 'success' as const,
  weather: {
    tempC: 20,
    code: 1,
    fetchedAt: Date.now(),
  },
};

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();

    server.use(
      http.get('https://api.open-meteo.com/v1/forecast', () => {
        return HttpResponse.json({
          current: {
            temperature_2m: mockWeather.tempC,
            weather_code: mockWeather.code,
          },
        });
      }),
    );
  });

  it('handles errors from the API', async () => {
    server.use(
      http.get('https://api.open-meteo.com/v1/forecast', () => {
        return HttpResponse.json({ error: 'API error' }, { status: 500 });
      }),
    );
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByRole('textbox'), 'Warsaw');
    await user.click(screen.getByRole('radio', { name: /Metric/i }));
    await user.click(screen.getByRole('button', { name: /search/i }));

    expect(await screen.findByText(/failed to fetch weather data/i)).toBeInTheDocument();
  });

  // Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
  // Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
  it('renders the starting heading', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /weather dashboard/iu,
      }),
    ).toBeInTheDocument();
  });

  it('renders the search bar', () => {
    render(<App />);

    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('allows the user to search for a city and change the units to Metric', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox'), 'Warsaw');
    await user.click(screen.getByRole('radio', { name: /Imperial/i }));
    await user.click(screen.getByRole('radio', { name: /Metric/i }));

    await user.click(screen.getByRole('button', { name: /search/i }));

    expect(await screen.findByText(/warsaw/i)).toBeInTheDocument();
    expect(await screen.findByText(/°C/i)).toBeInTheDocument();
  });

  it('City not found', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox'), 'qwerwwerwerwer');

    await user.click(screen.getByRole('radio', { name: /Metric/i }));

    await user.click(screen.getByRole('button', { name: /search/i }));

    expect(await screen.findByText(/City not found/i)).toBeInTheDocument();
  });

  it('allows the user to search for a city and change the units to Imperial', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox'), 'Warsaw');
    await user.click(screen.getByRole('radio', { name: /Imperial/i }));

    await user.click(screen.getByRole('button', { name: /search/i }));

    expect(await screen.findByText(/warsaw/i)).toBeInTheDocument();
    expect(await screen.findByText(/°F/i)).toBeInTheDocument();
  });

  it('renders saved locations from localStorage', () => {
    localStorage.setItem('saved-locations', JSON.stringify([mockSavedLocation]));

    render(<App />);

    expect(screen.getByText(/warsaw/i)).toBeInTheDocument();
  });

  it('removes a saved location', async () => {
    const user = userEvent.setup();

    localStorage.setItem('saved-locations', JSON.stringify([mockSavedLocation]));

    render(<App />);

    await user.click(screen.getByRole('button', { name: /remove/i }));

    await waitFor(() => {
      const stored = JSON.parse(localStorage.getItem('saved-locations') || '[]');

      expect(stored).toHaveLength(0);
    });
  });

  it('saves a location after a successful search', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox'), 'Warsaw');

    await user.click(screen.getByRole('button', { name: /search/i }));

    await user.click(await screen.findByRole('button', { name: /save/i }));

    await waitFor(() => {
      const stored = JSON.parse(localStorage.getItem('saved-locations') || '[]');

      expect(stored).toHaveLength(1);
      expect(stored[0].name).toBe('Warsaw');
      expect(stored[0].weather.tempC).toBe(20);
    });
  });

  it('refetches a saved location', async () => {
    const user = userEvent.setup();

    localStorage.setItem('saved-locations', JSON.stringify([mockSavedLocation]));

    render(<App />);

    await user.click(screen.getByRole('button', { name: /Refetch/i }));
    expect(await screen.findByText(/warsaw/i)).toBeInTheDocument();
  });

  it('refetches an error location', async () => {
    server.use(
      http.get(
        'https://api.open-meteo.com/v1/forecast',
        () => new HttpResponse(null, { status: 500 }),
      ),
    );
    const user = userEvent.setup();

    localStorage.setItem('saved-locations', JSON.stringify([{ ...mockSavedLocation }]));

    render(<App />);

    await user.click(screen.getByRole('button', { name: /Refetch/i }));
    expect(await screen.findByText(/failed to fetch weather data/i)).toBeInTheDocument();
  });
});

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach, beforeAll, afterEach, afterAll } from 'vitest';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import SavedLocationItem from './SavedLocationItem';
import type { SavedLocationItemProps } from '../types';

const API_URL = `${import.meta.env.VITE_OPEN_METEO_URL}/forecast`;

const server = setupServer(
  http.get(API_URL, () => {
    return HttpResponse.json({
      current: {
        temperature_2m: 20,
        weather_code: 1,
      },
    });
  }),
);

const mockLocation = {
  id: '1',
  name: 'Warsaw',
  latitude: 52.23,
  longitude: 21.01,
  units: 'metric' as const,
  status: 'success' as const,
  weather: {
    tempC: 20,
    code: 1,
    fetchedAt: 1000,
  },
};

const mockDispatch = vi.fn();
const mockOnRemove = vi.fn();
const mockOnRefetch = vi.fn();

const defaultProps = {
  location: mockLocation,
  dispatch: mockDispatch,
  onRemove: mockOnRemove,
  onRefetch: mockOnRefetch,
} satisfies SavedLocationItemProps;

beforeAll(() => {
  server.listen();
});

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});

describe('SavedLocationItem', () => {
  it('renders the saved location and weather', () => {
    render(<SavedLocationItem {...defaultProps} />);

    expect(screen.getByText(/warsaw/i)).toBeInTheDocument();
    expect(screen.getByText(/20/)).toBeInTheDocument();
    expect(screen.getByText(/°C/)).toBeInTheDocument();
  });

  it('renders Fahrenheit for imperial units', () => {
    render(
      <SavedLocationItem
        {...defaultProps}
        location={{
          ...mockLocation,
          units: 'imperial',
        }}
      />,
    );

    expect(screen.getByText(/°F/)).toBeInTheDocument();
  });

  it('renders the loading state', () => {
    render(
      <SavedLocationItem
        {...defaultProps}
        location={{
          ...mockLocation,
          status: 'loading',
        }}
      />,
    );

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders the error state', () => {
    render(
      <SavedLocationItem
        {...defaultProps}
        location={{
          ...mockLocation,
          status: 'error',
          error: 'Network error',
        }}
      />,
    );

    expect(screen.getByText('Error: Network error')).toBeInTheDocument();
  });

  it('calls onRemove when Remove is clicked', async () => {
    const user = userEvent.setup();

    render(<SavedLocationItem {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: /remove/i }));

    expect(mockOnRemove).toHaveBeenCalledOnce();
  });

  it('calls onRefetch when Refetch is clicked', async () => {
    const user = userEvent.setup();

    render(<SavedLocationItem {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: /refetch/i }));

    expect(mockOnRefetch).toHaveBeenCalledOnce();
  });

  it('does not fetch weather when location is not loading', () => {
    render(<SavedLocationItem {...defaultProps} />);

    expect(mockDispatch).not.toHaveBeenCalled();
  });

  it('dispatches REFETCH_SUCCESS when the request succeeds', async () => {
    server.use(
      http.get(API_URL, () => {
        return HttpResponse.json({
          current: {
            temperature_2m: 25.56,
            weather_code: 2,
          },
        });
      }),
    );

    render(
      <SavedLocationItem
        {...defaultProps}
        location={{
          ...mockLocation,
          status: 'loading',
        }}
      />,
    );

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'REFETCH_SUCCESS',
          payload: expect.objectContaining({
            weather: expect.objectContaining({
              tempC: 25.6,
              code: 2,
              fetchedAt: expect.any(Number),
            }),
          }),
        }),
      );
    });
  });

  it('dispatches REFETCH_ERROR when the request fails', async () => {
    server.use(
      http.get(API_URL, () => {
        return HttpResponse.json({ error: 'Server error' }, { status: 500 });
      }),
    );

    render(
      <SavedLocationItem
        {...defaultProps}
        location={{
          ...mockLocation,
          status: 'loading',
        }}
      />,
    );

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'REFETCH_ERROR',
          payload: expect.objectContaining({
            status: 'error',
            error: expect.any(String),
          }),
        }),
      );
    });
  });

  it('aborts the request when the component unmounts', async () => {
    let requestSignal: AbortSignal | undefined;

    server.use(
      http.get(API_URL, async ({ request }) => {
        requestSignal = request.signal;

        await new Promise((resolve) => setTimeout(resolve, 500));

        return HttpResponse.json({
          current: {
            temperature_2m: 25,
            weather_code: 1,
          },
        });
      }),
    );

    const { unmount } = render(
      <SavedLocationItem
        {...defaultProps}
        location={{
          ...mockLocation,
          status: 'loading',
        }}
      />,
    );

    await waitFor(() => {
      expect(requestSignal).toBeDefined();
    });

    unmount();

    expect(requestSignal?.aborted).toBe(true);
  });
});

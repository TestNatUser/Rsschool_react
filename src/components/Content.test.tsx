import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Content from './Content';
import type { ContentProps } from '../types';

const mockData = {
  name: 'Warsaw',
  country: 'Poland',
  latitude: 52.23,
  longitude: 21.01,
  tempC: 20,
  code: 1,
  fetchedAt: Date.now(),
};

const defaultProps: ContentProps = {
  status: 'idle',
  data: null,
  error: null,
  units: 'metric',
  onSave: vi.fn(),
};

describe('Content', () => {
  // Initial state
  it('displays the initial message when status is idle', () => {
    render(<Content {...defaultProps} />);

    expect(screen.getByRole('heading', { name: /weather forecast/i })).toBeInTheDocument();

    expect(screen.getByText(/search for a city to see its current weather/i)).toBeInTheDocument();
  });

  // Loading state
  it('displays a loading message when status is loading', () => {
    render(<Content {...defaultProps} status="loading" />);

    expect(screen.getByText(/loading weather/i)).toBeInTheDocument();
  });

  // Error state
  it('displays an error message when status is error', () => {
    render(<Content {...defaultProps} status="error" error="City not found" />);

    expect(screen.getByRole('heading', { name: /something went wrong/i })).toBeInTheDocument();

    expect(screen.getByRole('alert')).toHaveTextContent('City not found');
  });

  // Success state
  it('displays the weather information when status is success', () => {
    render(<Content {...defaultProps} status="success" data={mockData} />);

    expect(screen.getByRole('heading', { name: /weather in warsaw/i })).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('20.0 °C');

    expect(screen.getByRole('button', { name: /save location/i })).toBeInTheDocument();
  });

  it('displays Fahrenheit when units are imperial', () => {
    render(<Content {...defaultProps} status="success" data={mockData} units="imperial" />);

    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('20.0 °F');
  });

  it('calls onSave when Save Location is clicked', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();

    render(<Content {...defaultProps} status="success" data={mockData} onSave={onSave} />);

    await user.click(screen.getByRole('button', { name: /save location/i }));

    expect(onSave).toHaveBeenCalledOnce();
  });

  it('does not display weather information when data is missing', () => {
    render(<Content {...defaultProps} status="success" data={null} />);

    expect(screen.queryByRole('button', { name: /save location/i })).not.toBeInTheDocument();
  });
});

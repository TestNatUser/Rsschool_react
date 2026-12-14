import ErrorBoundary from './ErrorBoundary';
import { render, screen } from '@testing-library/react';
import { it, expect } from 'vitest';
import userEvent from '@testing-library/user-event';

const children = <div>Hello</div>;

function BrokenChild(): React.ReactNode {
  throw new Error('Test error');
}

it('checks if the button is in the document', () => {
  render(
    <ErrorBoundary>
      <BrokenChild />
    </ErrorBoundary>,
  );
  expect(screen.getByRole('button', { name: /Try again/i })).toBeInTheDocument();
});

it('checks if the text is in the document', () => {
  render(
    <ErrorBoundary>
      <BrokenChild />
    </ErrorBoundary>,
  );
  expect(screen.getByText(/Something went wrong./i)).toBeInTheDocument();
});

it('checks if the children are displayed when there is no error', () => {
  render(<ErrorBoundary>{children}</ErrorBoundary>);
  expect(screen.getByText(/Hello/i)).toBeInTheDocument();
});

it('checks if the window is refreshed when the button is clicked', async () => {
  const originalLocation = window.location;
  const reloadMock = vi.fn();

  Object.defineProperty(window, 'location', {
    configurable: true,
    value: {
      ...originalLocation,
      reload: reloadMock,
    },
  });

  const user = userEvent.setup();

  render(
    <ErrorBoundary>
      <BrokenChild />
    </ErrorBoundary>,
  );

  await user.click(screen.getByRole('button', { name: /Try again/i }));

  expect(reloadMock).toHaveBeenCalled();

  Object.defineProperty(window, 'location', {
    configurable: true,
    value: originalLocation,
  });
});

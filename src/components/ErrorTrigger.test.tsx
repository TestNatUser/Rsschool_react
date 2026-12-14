import { render, screen } from '@testing-library/react';
import { it, expect } from 'vitest';
import ErrorTrigger from './ErrorTrigger';
import ErrorBoundary from './ErrorBoundary';
import userEvent from '@testing-library/user-event';

it('checks if the button is in the document', () => {
  render(<ErrorTrigger />);
  expect(screen.getByRole('button', { name: /Test Error Boundary/i })).toBeInTheDocument();
});

it('checks if the text is in the document', () => {
  render(<ErrorTrigger />);
  expect(screen.getByText(/Test Error Boundary/i)).toBeInTheDocument();
});

it('triggers the error boundary when clicked', async () => {
  const user = userEvent.setup();
  const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

  render(
    <ErrorBoundary>
      <ErrorTrigger />
    </ErrorBoundary>,
  );

  await user.click(screen.getByRole('button', { name: /Test Error Boundary/i }));
  expect(screen.getByText(/Something went wrong./i)).toBeInTheDocument();

  spy.mockRestore();
});

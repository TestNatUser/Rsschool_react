import { render, screen } from '@testing-library/react';
import ErrorPage from './ErrorPage';
import { createMemoryRouter, RouterProvider } from 'react-router';

describe('ErrorPage', () => {
  it('renders the ErrorPage', () => {
    const router = createMemoryRouter(
      [
        {
          path: '/error',
          element: <ErrorPage />,
        },
      ],
      {
        initialEntries: ['/error'],
      },
    );
    render(<RouterProvider router={router} />);
    expect(screen.getByText(/Oops!/u)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'portal' })).toBeInTheDocument();
  });
});

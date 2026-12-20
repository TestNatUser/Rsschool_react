import { render, screen } from '@testing-library/react';
import { App } from './App';
import { createMemoryRouter, RouterProvider } from 'react-router';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    const router = createMemoryRouter(
      [
        {
          path: '/',
          element: <App />,
        },
      ],
      {
        initialEntries: ['/'],
      },
    );

    render(<RouterProvider router={router} />);
    expect(screen.getByRole('heading', { name: /Rick and Morty App/u })).toBeInTheDocument();
  });
});

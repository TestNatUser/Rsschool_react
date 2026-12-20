import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { router } from './RouterProvider';

describe('RouterProvider tests', () => {
  it('renders the RouterProvider', () => {
    const testRouter = createMemoryRouter(router.routes, {
      initialEntries: ['/character/1?page=1'],
    });
    render(<RouterProvider router={testRouter} />);
  });
});

import { render, screen } from '@testing-library/react';
import ContentPage from './ContentPage';
import { createMemoryRouter, RouterProvider } from 'react-router';
import type { CharacterResponse } from '../types';
import { userEvent } from '@testing-library/user-event';

describe('Content Page tests', () => {
  const mockCharacterResponse: CharacterResponse = {
    info: {
      count: 40,
      pages: 4,
      next: 'https://rickandmortyapi.com/api/character?page=2',
      prev: 'https://rickandmortyapi.com/api/character?page=1',
    },
    results: [
      {
        id: 1,
        name: 'Rick',
        status: 'Alive',
        species: 'Human',
        type: '',
        gender: 'unknown',
        origin: {
          name: '',
          url: '',
        },
        location: {
          name: '',
          url: '',
        },
        image: '',
        episode: [],
        url: '',
        created: '',
      },
      {
        id: 2,
        name: 'Morty',
        status: 'Alive',
        species: 'Human',
        type: '',
        gender: 'unknown',
        origin: {
          name: '',
          url: '',
        },
        location: {
          name: '',
          url: '',
        },
        image: '',
        episode: [],
        url: '',
        created: '',
      },
      {
        id: 3,
        name: 'Summer',
        status: 'Alive',
        species: 'Human',
        type: '',
        gender: 'unknown',
        origin: {
          name: '',
          url: '',
        },
        location: {
          name: '',
          url: '',
        },
        image: '',
        episode: [],
        url: '',
        created: '',
      },
    ],
  };
  it('renders the Content Page', async () => {
    const router = createMemoryRouter([
      {
        path: '/',
        element: <ContentPage />,
        loader: () => mockCharacterResponse,
      },
    ]);
    render(<RouterProvider router={router} />);
    expect(await screen.findByText('Page 1 of 4')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Next' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Previous' })).toBeInTheDocument();
  });
  it('check loading state', async () => {
    const loader = vi
      .fn()
      .mockResolvedValueOnce(mockCharacterResponse)
      .mockReturnValueOnce(new Promise(() => {}));
    const router = createMemoryRouter([
      {
        path: '/',
        element: <ContentPage />,
        loader: loader,
      },
    ]);
    const user = userEvent.setup();
    render(<RouterProvider router={router} />);
    await user.click(await screen.findByRole('link', { name: 'Next' }));
    expect(await screen.findByText('Loading...')).toBeInTheDocument();
  });
});

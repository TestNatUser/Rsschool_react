import { render, screen } from '@testing-library/react';
import CharacterPage from './CharacterPage';
import { createMemoryRouter, RouterProvider } from 'react-router';
import type { Character } from '../types';

describe('CharacterPage', () => {
  it('renders the CharacterPage', async () => {
    const mockCharacter: Character = {
      id: 1,
      name: 'Rick',
      status: 'Alive',
      species: 'Human',
      type: 'Human',
      gender: 'Male',
      origin: {
        name: 'Earth',
        url: 'https://rickandmortyapi.com/api/location/1',
      },
      location: {
        name: 'Earth',
        url: 'https://rickandmortyapi.com/api/location/1',
      },
      image: '',
      episode: [],
      url: '',
      created: '',
    };
    const router = createMemoryRouter(
      [
        {
          path: '/character/:id',
          element: <CharacterPage />,
          loader: () => mockCharacter,
        },
      ],
      {
        initialEntries: ['/character/1'],
      },
    );

    render(<RouterProvider router={router} />);
    expect(await screen.findByText('Rick')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Close' })).toBeInTheDocument();
  });
});

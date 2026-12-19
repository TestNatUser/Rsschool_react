import { createBrowserRouter, type LoaderFunctionArgs } from 'react-router';

import { App } from '../App';
import AboutPage from '../pages/AboutPage';
import ErrorPage from '../pages/ErrorPage';
import CharacterPage from '../pages/CharacterPage';
import ContentPage from '../pages/ContentPage';
import { getCatalogueDataById } from '../services/getCatalogueData';

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: '/',
        element: <ContentPage />,
        children: [
          {
            path: 'character/:id',
            element: <CharacterPage />,
            loader: ({ params }: LoaderFunctionArgs) => {
              if (!params.id) {
                throw new Error('ID is required');
              }
              return getCatalogueDataById(params.id);
            },
            errorElement: <ErrorPage />,
          },
        ],
      },
      {
        path: '/about',
        element: <AboutPage />,
      },
      {
        path: '*',
        element: <ErrorPage />,
      },
    ],
  },
]);

import { createBrowserRouter, type LoaderFunctionArgs, redirect } from 'react-router';

import { App } from '../App';
import ErrorPage from '../pages/ErrorPage';
import ContentPage from '../pages/ContentPage';
import { getCatalogueData, getCatalogueDataById } from '../services/getCatalogueData';
import CharacterPage from './CharacterPage';
import AboutPage from './AboutPage';

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: '/about',
        element: <AboutPage />,
      },
      {
        path: '*',
        element: <ErrorPage />,
      },
      {
        path: '/',
        element: <ContentPage />,
        loader: async ({ request }: LoaderFunctionArgs) => {
          const url = new URL(request.url);
          const search = url.searchParams.get('search');
          const page = url.searchParams.get('page');
          const pageNumber = Number(page);
          if (!page || !Number.isInteger(pageNumber) || pageNumber < 1) {
            const params = new URLSearchParams(url.searchParams);
            params.set('page', '1');
            return redirect(`/?${params.toString()}`);
          }
          return await getCatalogueData(pageNumber, search);
        },
        errorElement: <ErrorPage />,
        children: [
          {
            path: 'character/:id',
            element: <CharacterPage />,
            loader: async ({ params }: LoaderFunctionArgs) => {
              if (!params.id) {
                return redirect('/');
              }
              return await getCatalogueDataById(params.id);
            },
          },
        ],
      },
    ],
  },
]);

import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import type { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Backpack',
    price: 25.5,
    description: 'A sturdy backpack',
    category: 'bags',
    image: 'https://example.com/backpack.png',
  },
  {
    id: 2,
    title: 'T-Shirt',
    price: 15,
    description: 'A cotton t-shirt',
    category: 'clothing',
    image: 'https://example.com/tshirt.png',
  },
];

export const handlers = [
  http.get('https://fakestoreapi.com/products', () => {
    return HttpResponse.json(mockProducts);
  }),
];

export const server = setupServer(...handlers);

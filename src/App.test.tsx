import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from './App';
import { ThemeProvider } from './context/ThemeContext';
import { useCartStore } from './store/cartStore';
import { server } from './test/mocks';

function renderApp(initialEntries: string[] = ['/']) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });
  const router = createMemoryRouter(routes, { initialEntries });

  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </QueryClientProvider>,
  );
}

describe('Mini-shop products & navigation', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
  });

  it('updates cart across add, increment, decrement, remove, and navigation', async () => {
    const user = userEvent.setup();
    renderApp(['/']);

    expect(await screen.findByText('Backpack')).toBeInTheDocument();
    const addButtons = screen.getAllByRole('button', { name: 'Add to cart' });
    await user.click(addButtons[0]);
    await user.click(screen.getByRole('button', { name: 'Increase quantity of Backpack' }));
    await user.click(screen.getByRole('button', { name: 'Decrease quantity of Backpack' }));
    expect(screen.getByText('Items: 1')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Remove' }));
    expect(screen.getByText('Items: 0')).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: 'Add to cart' })[0]);
    await user.click(screen.getByRole('link', { name: 'Cart (1)' }));
    expect(screen.getByRole('heading', { name: 'Shopping Cart' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Proceed to Checkout' }));
    expect(screen.getByText('Order total: $25.50')).toBeInTheDocument();
  });

  it('toggles theme and shows error alert on API failure', async () => {
    const user = userEvent.setup();
    server.use(
      http.get('https://fakestoreapi.com/products', () => new HttpResponse(null, { status: 500 })),
    );

    renderApp(['/']);
    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to fetch products');
    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});

describe('Mini-shop cart & unknown product fallback', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
  });

  it('supports +, -, Remove, and Clear cart on /cart', async () => {
    const user = userEvent.setup();
    useCartStore.setState({ items: [{ productId: 2, quantity: 2 }] });
    renderApp(['/cart']);

    expect(await screen.findByText('T-Shirt')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Increase quantity of T-Shirt' }));
    expect(screen.getByText('Items: 3')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Decrease quantity of T-Shirt' }));
    expect(screen.getByText('Items: 2')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Remove' }));
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();

    act(() => {
      useCartStore.getState().addItem(2);
    });
    expect(await screen.findByText('T-Shirt')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Clear cart' }));
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });

  it('falls back gracefully when a persisted productId is not in fetched products', async () => {
    useCartStore.setState({ items: [{ productId: 999, quantity: 1 }] });
    renderApp(['/cart']);

    expect(await screen.findByText('Product #999')).toBeInTheDocument();
    expect(screen.getAllByText('Total: $0.00').length).toBeGreaterThan(0);

    renderApp(['/checkout']);
    expect(await screen.findByText('Order total: $0.00')).toBeInTheDocument();
  });
});

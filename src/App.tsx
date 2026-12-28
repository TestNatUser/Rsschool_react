import { Outlet, type RouteObject } from 'react-router';
import { CartSummary } from './components/CartSummary';
import { Header } from './components/Header';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ProductsPage } from './pages/ProductsPage';
import './styles/app.css';

export function App() {
  return (
    <div className="app">
      <Header />
      <div className="layout">
        <main>
          <Outlet />
        </main>
        <CartSummary />
      </div>
    </div>
  );
}

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <ProductsPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
    ],
  },
];

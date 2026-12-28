import { Link } from 'react-router';
import { useTheme } from '../context/ThemeContext';
import { selectItemCount, useCartStore } from '../store/cartStore';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const itemCount = useCartStore(selectItemCount);

  return (
    <header className="header">
      <div className="header-brand">
        <Link to="/" className="brand-link">
          Mini-shop
        </Link>
      </div>
      <nav className="header-nav" aria-label="Main navigation">
        <Link to="/">Products</Link>
        <Link to="/cart">Cart ({itemCount})</Link>
        <Link to="/checkout">Checkout</Link>
      </nav>
      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      >
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </button>
    </header>
  );
}

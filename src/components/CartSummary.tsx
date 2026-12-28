import { Link } from 'react-router';
import { useProducts } from '../services/products';
import { selectCartItems, selectItemCount, useCartStore } from '../store/cartStore';

export function CartSummary() {
  const items = useCartStore(selectCartItems);
  const itemCount = useCartStore(selectItemCount);
  const { data: products = [] } = useProducts();

  const totalPrice = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  return (
    <aside className="cart-summary" aria-label="Cart summary">
      <h2>Cart Summary</h2>
      <p>Items: {itemCount}</p>
      <p>Total: ${totalPrice.toFixed(2)}</p>
      <Link to="/cart" className="cart-summary-link">
        View Cart
      </Link>
    </aside>
  );
}

import { Link } from 'react-router';
import { useProducts } from '../services/products';
import { selectCartItems, useCartStore } from '../store/cartStore';
import type { CartItem, Product } from '../types';

interface CartItemRowProps {
  item: CartItem;
  product: Product | undefined;
  onSetQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

function CartItemRow({ item, product, onSetQuantity, onRemove }: CartItemRowProps) {
  const title = product ? product.title : `Product #${item.productId}`;
  const price = product ? product.price : 0;

  return (
    <li className="cart-item">
      <div>
        <strong>{title}</strong>
        <span> — ${(price * item.quantity).toFixed(2)}</span>
      </div>
      <div className="quantity-controls">
        <button
          type="button"
          aria-label={`Decrease quantity of ${title}`}
          onClick={() => onSetQuantity(item.productId, item.quantity - 1)}
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          type="button"
          aria-label={`Increase quantity of ${title}`}
          onClick={() => onSetQuantity(item.productId, item.quantity + 1)}
        >
          +
        </button>
        <button type="button" onClick={() => onRemove(item.productId)}>
          Remove
        </button>
      </div>
    </li>
  );
}

export function CartPage() {
  const items = useCartStore(selectCartItems);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const { data: products = [], isPending } = useProducts();

  if (items.length === 0) {
    return (
      <section>
        <h1>Shopping Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/">Browse products</Link>
      </section>
    );
  }

  const totalPrice = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  return (
    <section>
      <h1>Shopping Cart</h1>
      {isPending && <p>Loading product details...</p>}
      <ul className="cart-list">
        {items.map((item) => (
          <CartItemRow
            key={item.productId}
            item={item}
            product={products.find((p) => p.id === item.productId)}
            onSetQuantity={setQuantity}
            onRemove={removeItem}
          />
        ))}
      </ul>
      <p className="cart-total">Total: ${totalPrice.toFixed(2)}</p>
      <div className="cart-actions">
        <button type="button" onClick={clearCart}>
          Clear cart
        </button>
        <Link to="/checkout">Proceed to Checkout</Link>
      </div>
    </section>
  );
}

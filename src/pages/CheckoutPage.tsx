import { Link } from 'react-router';
import { useProducts } from '../services/products';
import { selectCartItems, selectItemCount, useCartStore } from '../store/cartStore';

export function CheckoutPage() {
  const items = useCartStore(selectCartItems);
  const itemCount = useCartStore(selectItemCount);
  const { data: products = [] } = useProducts();

  const totalPrice = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  return (
    <section>
      <h1>Checkout</h1>
      <p>Items in order: {itemCount}</p>
      <p>Order total: ${totalPrice.toFixed(2)}</p>
      <Link to="/">Back to Products</Link>
    </section>
  );
}

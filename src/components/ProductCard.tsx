import { selectItemQuantity, useCartStore } from '../store/cartStore';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const quantity = useCartStore(selectItemQuantity(product.id));
  const addItem = useCartStore((state) => state.addItem);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <h3 className="product-title">{product.title}</h3>
      <p className="product-price">${product.price.toFixed(2)}</p>
      {quantity === 0 ? (
        <button type="button" onClick={() => addItem(product.id)}>
          Add to cart
        </button>
      ) : (
        <div className="quantity-controls">
          <button
            type="button"
            aria-label={`Decrease quantity of ${product.title}`}
            onClick={() => setQuantity(product.id, quantity - 1)}
          >
            -
          </button>
          <span>{quantity}</span>
          <button
            type="button"
            aria-label={`Increase quantity of ${product.title}`}
            onClick={() => setQuantity(product.id, quantity + 1)}
          >
            +
          </button>
          <button type="button" onClick={() => removeItem(product.id)}>
            Remove
          </button>
        </div>
      )}
    </article>
  );
}

import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../services/products';

export function ProductsPage() {
  const { data: products, isPending, error } = useProducts();

  if (isPending) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p role="alert">Error: {error.message}</p>;
  }

  return (
    <section>
      <h1>Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

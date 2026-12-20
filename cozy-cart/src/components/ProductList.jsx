import ProductCard from "./ProductCard";

export default function ProductList({ products, loading, onAdd, onView }) {
  // 1) Loading: show grey placeholder cards
  if (loading) {
    return (
      <div className="grid">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div key={n} className="skeleton"></div>
        ))}
      </div>
    );
  }

  // 2) Nothing matches the search/filter
  if (products.length === 0) {
    return (
      <div className="empty">
        <div className="big">🔍</div>
        <p>No products found. Try another search or category.</p>
      </div>
    );
  }

  // 3) Normal list
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} onView={onView} />
      ))}
    </div>
  );
}

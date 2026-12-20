import { money, finalPrice } from "../utils/money";

export default function ProductCard({ product, onAdd, onView }) {
  const discount = Math.round(product.discountPercentage || 0);
  const outOfStock = product.stock < 1;

  return (
    <div className="card">
      <div className="thumb" onClick={() => onView(product)}>
        {discount >= 5 && <span className="off">-{discount}%</span>}
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <span className="cat">{product.category.replace(/-/g, " ")}</span>
      <h3 onClick={() => onView(product)}>{product.title}</h3>
      <div className="rating">
        ⭐ {product.rating.toFixed(1)}
        {product.brand && " · " + product.brand}
      </div>
      {product.stock < 10 && !outOfStock && <div className="stock">Only {product.stock} left!</div>}
      <div className="row">
        <div>
          <span className="price">{money(finalPrice(product))}</span>
          {discount >= 5 && <span className="old">{money(product.price)}</span>}
        </div>
        <button className="add" disabled={outOfStock} onClick={() => onAdd(product)}>
          {outOfStock ? "Sold out" : "+ Add"}
        </button>
      </div>
    </div>
  );
}

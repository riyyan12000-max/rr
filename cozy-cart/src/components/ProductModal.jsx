import { useState } from "react";
import { money, finalPrice } from "../utils/money";

// Pop-up with the big photo gallery and full details
export default function ProductModal({ product, onAdd, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  const images = product.images && product.images.length > 0 ? product.images : [product.thumbnail];
  const discount = Math.round(product.discountPercentage || 0);
  const outOfStock = product.stock < 1;

  return (
    <div className="modal-wrap" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close modal-close" onClick={onClose}>✕</button>

        <div>
          <div className="gallery-main">
            <img src={images[activeImage]} alt={product.title} />
          </div>
          <div className="gallery-thumbs">
            {images.map((img, index) => (
              <img
                key={img}
                src={img}
                alt=""
                className={index === activeImage ? "on" : ""}
                onClick={() => setActiveImage(index)}
              />
            ))}
          </div>
        </div>

        <div>
          <span className="cat">{product.category.replace(/-/g, " ")}</span>
          <h2 style={{ margin: "4px 0" }}>{product.title}</h2>
          <div className="rating">
            ⭐ {product.rating.toFixed(1)}
            {product.brand && " · " + product.brand}
          </div>
          <p style={{ color: "var(--muted)" }}>{product.description}</p>
          <div style={{ marginBottom: 6 }}>
            <span className="price" style={{ fontSize: "1.5rem" }}>{money(finalPrice(product))}</span>
            {discount >= 5 && <span className="old">{money(product.price)}</span>}
          </div>
          <div className="rating" style={{ marginBottom: 14 }}>
            {outOfStock ? "Out of stock" : product.stock + " in stock · Free shipping over $50"}
          </div>
          <button className="btn" disabled={outOfStock} onClick={() => onAdd(product)}>
            {outOfStock ? "Sold out" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

// Props: search text, a function to change it, cart count, and a click handler
export default function Header({ search, onSearch, cartCount, onCartClick }) {
  return (
    <header className="header">
      <div className="header-in">
        <div className="logo">Cozy<span>Cart</span> 🛍️</div>
        <input
          className="search"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
        <button className="cart-btn" onClick={onCartClick}>
          🛒 Cart
          {/* Conditional rendering: only show the badge if the cart has items */}
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}

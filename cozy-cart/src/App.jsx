import { useState, useEffect } from "react";
import Header from "./components/Header";
import CategoryFilter from "./components/CategoryFilter";
import SortBar from "./components/SortBar";
import ProductList from "./components/ProductList";
import ProductModal from "./components/ProductModal";
import Cart from "./components/Cart";
import useLocalStorage from "./hooks/useLocalStorage";
import useFetch from "./hooks/useFetch";
import { finalPrice } from "./utils/money";

// Free public API with real product data and photos
const API_URL =
  "https://dummyjson.com/products?limit=100&select=title,description,category,price,discountPercentage,rating,stock,brand,thumbnail,images";

// State lives here (lifting state up) and is passed down to children as props
export default function App() {
  const { data, loading, error, retry } = useFetch(API_URL);
  const products = data ? data.products : [];

  const [cart, setCart] = useLocalStorage("cozy-cart-v2", []);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState(null); // product shown in the pop-up
  const [toast, setToast] = useState("");

  // Derived values (calculated from state, so no extra state needed)
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const text = search.trim().toLowerCase();
  const visibleProducts = products
    .filter((p) => category === "All" || p.category === category)
    .filter((p) => (p.title + " " + (p.brand || "") + " " + p.category).toLowerCase().includes(text));

  if (sort === "low") visibleProducts.sort((a, b) => finalPrice(a) - finalPrice(b));
  if (sort === "high") visibleProducts.sort((a, b) => finalPrice(b) - finalPrice(a));
  if (sort === "rating") visibleProducts.sort((a, b) => b.rating - a.rating);

  // useEffect 1: show the item count in the browser tab title
  useEffect(() => {
    document.title = cartCount > 0 ? "(" + cartCount + ") Cozy Cart" : "Cozy Cart";
  }, [cartCount]);

  // useEffect 2: hide the small message after 1.8 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 1800);
    return () => clearTimeout(timer);
  }, [toast]);

  // useEffect 3: Escape key closes the cart and the pop-up
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function addToCart(product) {
    if (product.stock < 1) return;
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      if (existing.qty >= product.stock) {
        setToast("Only " + product.stock + " in stock");
        return;
      }
      setCart(cart.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item)));
    } else {
      // save only what the cart needs
      setCart([
        ...cart,
        {
          id: product.id,
          title: product.title,
          thumbnail: product.thumbnail,
          price: finalPrice(product),
          stock: product.stock,
          qty: 1,
        },
      ]);
    }
    setToast(product.title + " added ✓");
  }

  function changeQty(id, change) {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, qty: Math.min(item.qty + change, item.stock) } : item
    );
    setCart(updated.filter((item) => item.qty > 0)); // quantity 0 removes the item
  }

  function removeItem(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function checkout() {
    setCart([]);
    setCartOpen(false);
    setToast("Order placed 🎉 Thank you!");
  }

  return (
    <div>
      <Header
        search={search}
        onSearch={setSearch}
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
      />

      <main>
        <section className="hero">
          <h1>Find something you’ll love ✨</h1>
          <p>Real products, real prices. Free shipping on orders over $50.</p>
        </section>

        {error ? (
          <div className="empty">
            <div className="big">📡</div>
            <p>{error}</p>
            <button className="btn" style={{ maxWidth: 200 }} onClick={retry}>Try again</button>
          </div>
        ) : (
          <>
            <CategoryFilter categories={categories} active={category} onSelect={setCategory} />
            <SortBar count={visibleProducts.length} sort={sort} onSort={setSort} />
            <ProductList
              products={visibleProducts}
              loading={loading}
              onAdd={addToCart}
              onView={setSelected}
            />
          </>
        )}
      </main>

      {selected && (
        <ProductModal product={selected} onAdd={addToCart} onClose={() => setSelected(null)} />
      )}

      {cartOpen && (
        <Cart
          items={cart}
          subtotal={subtotal}
          onChangeQty={changeQty}
          onRemove={removeItem}
          onClear={() => setCart([])}
          onCheckout={checkout}
          onClose={() => setCartOpen(false)}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

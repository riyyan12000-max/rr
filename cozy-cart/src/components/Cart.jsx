import CartItem from "./CartItem";
import { money } from "../utils/money";

const FREE_SHIPPING_FROM = 50;
const SHIPPING_COST = 4.99;

export default function Cart({ items, subtotal, onChangeQty, onRemove, onClear, onCheckout, onClose }) {
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100);

  return (
    <>
      <div className="overlay" onClick={onClose}></div>
      <aside className="drawer">
        <div className="drawer-head">
          <h2>Your Cart 🛒</h2>
          <button className="close" onClick={onClose}>✕</button>
        </div>

        <div className="items">
          {items.length === 0 ? (
            <div className="empty">
              <div className="big">🧺</div>
              <p>Your cart is empty.<br />Add something you like!</p>
            </div>
          ) : (
            items.map((item) => (
              <CartItem key={item.id} item={item} onChangeQty={onChangeQty} onRemove={onRemove} />
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="footer">
            <div className="ship">
              {shipping === 0
                ? "🎉 You got free shipping!"
                : "Add " + money(FREE_SHIPPING_FROM - subtotal) + " more for free shipping"}
              <div className="bar"><i style={{ width: progress + "%" }}></i></div>
            </div>
            <div className="line"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="line"><span>Shipping</span><span>{shipping === 0 ? "Free" : money(shipping)}</span></div>
            <div className="total"><span>Total</span><span>{money(subtotal + shipping)}</span></div>
            <button className="btn" onClick={onCheckout}>Checkout</button>
            <button className="btn ghost" onClick={onClear}>Clear cart</button>
          </div>
        )}
      </aside>
    </>
  );
}

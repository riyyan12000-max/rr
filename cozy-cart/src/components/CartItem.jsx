import { money } from "../utils/money";

export default function CartItem({ item, onChangeQty, onRemove }) {
  return (
    <div className="item">
      <div className="item-thumb">
        <img src={item.thumbnail} alt={item.title} />
      </div>
      <div className="item-info">
        <b>{item.title}</b>
        <small>{money(item.price)} each</small>
        <div className="qty">
          <button onClick={() => onChangeQty(item.id, -1)}>−</button>
          <span>{item.qty}</span>
          <button onClick={() => onChangeQty(item.id, 1)} disabled={item.qty >= item.stock}>+</button>
        </div>
      </div>
      <div>
        <b>{money(item.price * item.qty)}</b>
        <div style={{ textAlign: "right" }}>
          <button className="remove" onClick={() => onRemove(item.id)} title="Remove">🗑️</button>
        </div>
      </div>
    </div>
  );
}

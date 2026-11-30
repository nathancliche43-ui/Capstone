export default function CartItem({ item, onUpdateQuantity, onRemoveItem }) {
  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} />
      <div className="cart-item-info">
        <h4>{item.title}</h4>
        <p>${(item.price * item.quantity).toFixed(2)}</p>
        <div className="qty-controls">
          <button onClick={() => onUpdateQuantity(item.id, -1)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => onUpdateQuantity(item.id, 1)}>+</button>
          <button className="remove-btn" onClick={() => onRemoveItem(item.id)}>
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

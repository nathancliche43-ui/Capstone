import CartItem from "./CartItem";

export default function Cart({
  items,
  subtotal,
  onUpdateQuantity,
  onRemoveItem,
  onClose,
}) {
  return (
    <aside className="cart-panel">
      <div className="cart-header">
        <h2>Your Cart</h2>
        <button onClick={onClose}>Close</button>
      </div>

      {items.length === 0 ? (
        <p className="status-msg">
          Your cart is empty. Add some items to get started!
        </p>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onRemoveItem={onRemoveItem}
              />
            ))}
          </div>
          <div className="cart-footer">
            <strong>Subtotal: ${subtotal.toFixed(2)}</strong>
          </div>
        </>
      )}
    </aside>
  );
}

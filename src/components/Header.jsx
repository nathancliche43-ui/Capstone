export default function Header({
  searchQuery,
  onSearchChange,
  totalItems,
  onToggleCart,
}) {
  return (
    <header className="header">
      <h1>Campus Store</h1>
      <input
        type="text"
        className="search-input"
        placeholder="Search products by title..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search products"
      />
      <button className="cart-toggle-btn" onClick={onToggleCart}>
        Cart ({totalItems})
      </button>
    </header>
  );
}

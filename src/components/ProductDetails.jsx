export default function ProductDetails({ product, onClose, onAddToCart }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          className="close-btn"
          onClick={onClose}
          aria-label="Close details"
        >
          ✕
        </button>
        <img
          src={product.images?.[0] || product.thumbnail}
          alt={product.title}
        />
        <h2>{product.title}</h2>
        <p className="rating">Rating: {product.rating} / 5</p>
        <p className="description">{product.description}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <button
          className="primary-btn"
          onClick={() => {
            onAddToCart(product);
            onClose();
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

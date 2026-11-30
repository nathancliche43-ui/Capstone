export default function ProductCard({ product, onSelectProduct, onAddToCart }) {
  return (
    <article className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
        onClick={() => onSelectProduct(product)}
        className="clickable"
      />
      <span className="category-badge">{product.category}</span>
      <h3 onClick={() => onSelectProduct(product)} className="clickable">
        {product.title}
      </h3>
      <p className="rating">Rating: {product.rating} / 5</p>
      <p className="price">${product.price.toFixed(2)}</p>
      <div className="card-actions">
        <button onClick={() => onSelectProduct(product)}>Details</button>
        <button className="primary-btn" onClick={() => onAddToCart(product)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}

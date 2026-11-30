import ProductCard from "./ProductCard";

export default function ProductList({
  products,
  onSelectProduct,
  onAddToCart,
}) {
  if (products.length === 0) {
    return <p className="status-msg">No products match your search.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onSelectProduct={onSelectProduct}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

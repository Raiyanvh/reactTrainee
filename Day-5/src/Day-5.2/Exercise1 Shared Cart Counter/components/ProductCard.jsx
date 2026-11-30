
function ProductCard({product, onAddToCart}) {
  return (
    <div className="product-card">
        <h2>{product.name}</h2>
        <p>Price: {product.price}</p>
        <button onClick={() => onAddToCart(product)}>Add to cart </button>
    </div>
  )
}

export default ProductCard
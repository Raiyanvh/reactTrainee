
function ProductCard({name, price, onAddToCart}) {
  return (
    <div className="card">
        <h3>{name}</h3>
        <p>₹{price}</p>
        <button onClick={onAddToCart}>Add a Cart</button>
    </div>
  )
}

export default ProductCard
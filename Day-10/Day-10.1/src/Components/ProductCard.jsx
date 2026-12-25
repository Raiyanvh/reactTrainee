import AddToCartButton from "./AddToCartButton" 

export default function ProductCard({product}) {
  return (
    <article className='product-card'>
        <img src={product.thumbnail} alt={product.title} />
        <h2>{product.title}</h2>
        <p>₹{product.price}</p>
        <AddToCartButton product={product}/>
    </article>
  )
}

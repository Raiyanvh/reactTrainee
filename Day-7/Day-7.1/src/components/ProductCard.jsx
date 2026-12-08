import React from 'react'
import { Link } from 'react-router-dom'

function ProductCard({products}) {
  return (
    <article className='pro-card'>
        <div className="container-img">
            <img src={products.thumbnail} alt={products.title} width={150}/>
        </div>
        <div className="content">
            <h3>{products.title}</h3>
            <p>${products.price}</p>
            <Link to={`/products/${products.id}`} className='btn-link' >View details</Link>
        </div>
    </article>
  )
}

export default ProductCard
import ProductCard from '../Components/ProductCard';
import {products} from '../data/products';

export default function ProductsPage() {
  return (
    <section className='container'>
        <h1>Our products</h1>
        <div className="products-grid">
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}
        </div>
    </section>
  )
}

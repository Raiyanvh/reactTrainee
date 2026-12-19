import styles from './ProductCard.module.css'

function ProductCard({product}) {
  return (
    <article className={styles.card}>
      <h3>{product.title}</h3>
      <p className={styles.price}>{product.price}</p>
    </article>
  )
}

export default ProductCard
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { toPKR, formatPKR, formatCategory } from '../utils'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { id, title, price, thumbnail, rating, category } = product

  return (
    <article className="card">
      <Link to={`/product/${id}`}>
        <img src={thumbnail} alt={title} loading="lazy" />
        <small>{formatCategory(category)}</small>
        <h3>{title}</h3>
      </Link>
      <p className="meta">
        <strong>{formatPKR(toPKR(price))}</strong>
        <span>★ {rating}</span>
      </p>
      <button onClick={() => addToCart(product)}>Add to cart</button>
    </article>
  )
}

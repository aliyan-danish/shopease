import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { toPKR, formatPKR, formatCategory } from '../utils'
import { Loading, ErrorMessage } from '../components/Status'

export default function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`)
        if (!response.ok) throw new Error()
        setProduct(await response.json())
      } catch {
        setError('Could not load this product.')
      }
    }
    fetchProduct()
  }, [id])

  if (error) return <ErrorMessage message={error} />
  if (!product) return <Loading />

  const { title, description, price, rating, stock, brand, category, thumbnail } = product

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
  }

  return (
    <>
      <Link to="/">← Back to products</Link>
      <div className="details">
        <img src={thumbnail} alt={title} />
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
          <p className="price">{formatPKR(toPKR(price))}</p>
          {brand && <p>Brand: {brand}</p>}
          <p>Category: {formatCategory(category)}</p>
          <p>Rating: ★ {rating}</p>
          <p>{stock > 0 ? `In stock (${stock})` : 'Out of stock'}</p>
          <button onClick={handleAdd} disabled={stock === 0}>Add to cart</button>
          <p className="meta-note">✔ Cash on Delivery available</p>
          {added && <p className="success">Added to your cart.</p>}
        </div>
      </div>
    </>
  )
}

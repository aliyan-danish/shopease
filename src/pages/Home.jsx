import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import SearchFilter from '../components/SearchFilter'
import { Loading, ErrorMessage } from '../components/Status'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('default')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=100')
        if (!response.ok) throw new Error()
        const data = await response.json()
        setProducts(data.products)
      } catch {
        setError('Could not load products. Please check your connection.')
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  const categories = [...new Set(products.map((p) => p.category))]

  const visible = products
    .filter((p) => category === 'all' || p.category === category)
    .filter((p) => p.title.toLowerCase().includes(search.trim().toLowerCase()))

  const sorters = {
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
  }
  const sorted = sort === 'default' ? visible : [...visible].sort(sorters[sort])

  return (
    <>
      <section className="hero">
        <h1>Shop online, pay at your doorstep</h1>
        <p>Beauty, fragrances, furniture, groceries and more, priced in rupees.</p>
      </section>
      <h2>Our Products <span className="count">({sorted.length})</span></h2>
      <SearchFilter
        search={search}
        category={category}
        sort={sort}
        categories={categories}
        onSearch={setSearch}
        onCategory={setCategory}
        onSort={setSort}
      />
      {sorted.length === 0 ? (
        <p className="status">No products match your search.</p>
      ) : (
        <div className="grid">
          {sorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  )
}

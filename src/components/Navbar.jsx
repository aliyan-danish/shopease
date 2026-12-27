import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { totalItems } = useCart()

  return (
    <>
    <p className="topbar">Cash on Delivery all over Pakistan | Free delivery on orders from Rs. 5,000</p>
    <header className="navbar">
      <Link to="/" className="brand">ShopEase<span>.pk</span></Link>
      <nav>
        <NavLink to="/" end>Products</NavLink>
        <NavLink to="/cart">
          Cart <span className="badge">{totalItems}</span>
        </NavLink>
      </nav>
    </header>
    </>
  )
}

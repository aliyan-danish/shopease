import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { toPKR, formatPKR, FREE_DELIVERY_FROM, DELIVERY_FEE } from '../utils'

const emptyForm = { name: '', phone: '', city: '', address: '' }
const cities = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Hyderabad', 'Sialkot']

export default function Cart() {
  const { cart, changeQuantity, removeFromCart, clearCart } = useCart()
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Add up rounded rupee prices so the total matches the items shown
  const subtotal = cart.reduce((sum, item) => sum + toPKR(item.price) * item.quantity, 0)
  const delivery = subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (Object.values(form).some((value) => !value.trim())) {
      setError('Please fill in all fields.')
      return
    }
    // Pakistani mobile format: 03XX-XXXXXXX or +92 3XX XXXXXXX
    if (!/^(\+92|0)3\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) {
      setError('Enter a valid mobile number, e.g. 03001234567.')
      return
    }
    setMessage(`Thank you, ${form.name.trim()}! Your demo order has been placed. Pay cash when it arrives in ${form.city}.`)
    setError('')
    setForm(emptyForm)
    clearCart()
  }

  if (cart.length === 0) {
    return (
      <div className="status">
        {message ? <p className="success">{message}</p> : <p>Your cart is empty.</p>}
        <Link to="/">Browse products</Link>
      </div>
    )
  }

  return (
    <>
      <h1>Your Cart</h1>
      <ul className="cart-list">
        {cart.map(({ id, title, price, thumbnail, quantity }) => (
          <li key={id}>
            <img src={thumbnail} alt={title} />
            <div className="grow">
              <Link to={`/product/${id}`}>{title}</Link>
              <p>{formatPKR(toPKR(price))} each</p>
            </div>
            <button aria-label="Decrease quantity" onClick={() => changeQuantity(id, -1)}>−</button>
            <span>{quantity}</span>
            <button aria-label="Increase quantity" onClick={() => changeQuantity(id, 1)}>+</button>
            <button className="danger" onClick={() => removeFromCart(id)}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="summary">
        <p><span>Subtotal</span><span>{formatPKR(subtotal)}</span></p>
        <p><span>Delivery</span><span>{delivery === 0 ? 'Free' : formatPKR(delivery)}</span></p>
        <p className="total"><span>Total</span><span>{formatPKR(subtotal + delivery)}</span></p>
      </div>

      <form className="checkout" onSubmit={handleSubmit} noValidate>
        <h2>Cash on Delivery Checkout</h2>
        <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} />
        <input name="phone" type="tel" placeholder="Mobile number (03XXXXXXXXX)" value={form.phone} onChange={handleChange} />
        <select name="city" aria-label="City" value={form.city} onChange={handleChange}>
          <option value="">Select city</option>
          {cities.map((city) => (
            <option key={city}>{city}</option>
          ))}
        </select>
        <textarea name="address" placeholder="Delivery address" value={form.address} onChange={handleChange} />
        {error && <p className="error">{error}</p>}
        <button type="submit">Place order</button>
      </form>
    </>
  )
}

import { useState } from 'react'
import './App.css'

function Header({ cartCount, onCartClick }) {
  return (
    <header className="header">
      <div className="container header-container">
        <a href="#" className="logo">
          The Daily <span>Grind</span>
        </a>
        <nav className="nav">
          <a href="#home" className="nav-link">Home</a>
          <a href="#menu" className="nav-link">Menu</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#book" className="nav-link">Book a Table</a>
        </nav>
        <div className="header-actions">
          <button className="btn-cart" onClick={onCartClick}>
            🛒 Cart <span>({cartCount})</span>
          </button>
          <a href="#book" className="btn-book">Book a Table</a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-subtitle">Welcome to The Daily Grind</span>
          <h1 className="hero-title">
            Perfect Coffee <br />
            For Perfect <span>Moments</span>
          </h1>
          <p className="hero-text">
            Start your morning with our premium, artisan-roasted coffee beans. 
            Crafted by expert baristas, delivered with passion everyday.
          </p>
          <div className="hero-buttons">
            <a href="#menu" className="btn-primary">Explore Menu</a>
            <a href="#about" className="btn-secondary">Our Story</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Menu({ onAddToCart }) {
  const [category, setCategory] = useState('all')

  const menuItems = [
    { id: 1, name: 'Espresso', price: 3.50, cat: 'coffee', desc: 'Rich, intense and full-bodied single shot.' },
    { id: 2, name: 'Cappuccino', price: 4.50, cat: 'coffee', desc: 'Espresso mixed with perfectly frothed milk foam.' },
    { id: 3, name: 'Caffè Latte', price: 4.80, cat: 'coffee', desc: 'A double shot of espresso topped with smooth steamed milk.' },
    { id: 4, name: 'Matcha Latte', price: 5.00, cat: 'other', desc: 'Premium Japanese green tea with creamy steamed milk.' },
    { id: 5, name: 'Caramel Macchiato', price: 5.20, cat: 'coffee', desc: 'Fresh espresso with vanilla syrup and caramel drizzle.' },
    { id: 6, name: 'Chocolate Croissant', price: 4.00, cat: 'other', desc: 'Flaky pastry filled with rich Belgian dark chocolate.' },
  ]

  const filteredItems = category === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.cat === category)

  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Our Specialities</span>
          <h2 className="section-title">Discover Our <span>Menu</span></h2>
          
          <div className="menu-filters">
            <button className={category === 'all' ? 'active' : ''} onClick={() => setCategory('all')}>All</button>
            <button className={category === 'coffee' ? 'active' : ''} onClick={() => setCategory('coffee')}>Coffee</button>
            <button className={category === 'other' ? 'active' : ''} onClick={() => setCategory('other')}>Tea & Sweets</button>
          </div>
        </div>

        <div className="menu-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="menu-card" onClick={() => onAddToCart(item)}>
              <div className="menu-info">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <span className="click-hint">Click to add +</span>
              </div>
              <span className="menu-price">${item.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="about-section">
      <div className="container about-container">
        <div className="about-content">
          <span className="section-subtitle">Our Story</span>
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '20px' }}>
            Roasted With Passion, <br />Brewed With <span>Care</span>
          </h2>
          <p className="about-text">
            Founded in 2024, The Daily Grind started as a small coffee cart. Today, we source 
            our beans directly from sustainable farms in Ethiopia, Colombia, and Brazil.
          </p>
          <div className="about-features">
            <div className="feature-item">
              <span className="feature-icon">✨</span>
              <div>
                <h4>100% Organic Beans</h4>
                <p>Only premium, hand-picked Arabica coffee beans.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-icon">☕</span>
              <div>
                <h4>Expert Baristas</h4>
                <p>Our team treats coffee making as a fine art form.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="about-visual">
          <div className="visual-card">
            <span className="visual-badge">Since 2024</span>
            <h3>The Best Coffee Experience in Town</h3>
            <p>Visit us today and feel the cozy atmosphere designed for creators and coffee lovers.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Booking() {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleBook = (e) => {
    e.preventDefault()
    if (name && date) {
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 4000)
      setName('')
      setDate('')
    }
  }

  return (
    <section id="book" className="book-section">
      <div className="container book-container">
        <div className="section-header">
          <span className="section-subtitle">Reservation</span>
          <h2 className="section-title">Book A <span>Table</span></h2>
        </div>

        <form onSubmit={handleBook} className="book-form">
          <input 
            type="text" 
            placeholder="Your Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
          />
          <input 
            type="datetime-local" 
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
            required 
          />
          <button type="submit" className="btn-primary">Confirm Booking</button>
        </form>

        {submitted && (
          <div className="alert-success">
            🎉 Thank you! Your table has been successfully booked.
          </div>
        )}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <p>&copy; 2026 The Daily Grind. All rights reserved.</p>
        <p>Made for coffee lovers everywhere.</p>
      </div>
    </footer>
  )
}

function App() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addToCart = (item) => {
    setCart([...cart, item])
  }

  const clearCart = () => {
    setCart([])
    alert('Order placed successfully! ☕')
    setIsCartOpen(false)
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <>
      <Header cartCount={cart.length} onCartClick={() => setIsCartOpen(!isCartOpen)} />
      
      {isCartOpen && (
        <div className="cart-modal">
          <div className="cart-content">
            <h3>Your Order</h3>
            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is empty.</p>
            ) : (
              <ul>
                {cart.map((item, index) => (
                  <li key={index}>
                    <span>{item.name}</span>
                    <strong>${item.price.toFixed(2)}</strong>
                  </li>
                ))}
              </ul>
            )}
            <div className="cart-total">
              <span>Total:</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>
            <div className="cart-buttons">
              <button className="btn-secondary" onClick={() => setIsCartOpen(false)}>Close</button>
              {cart.length > 0 && <button className="btn-primary" onClick={clearCart}>Checkout</button>}
            </div>
          </div>
        </div>
      )}

      <Hero />
      <Menu onAddToCart={addToCart} />
      <About />
      <Booking />
      <Footer />
    </>
  )
}

export default App
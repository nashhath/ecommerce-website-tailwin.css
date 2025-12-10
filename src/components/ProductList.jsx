
import { useState } from 'react'
import products from '../data'
import ProductModal from './ProductModal'

export default function ProductList({ addToCart, buyNow }) {
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter)

  return (
    <main className="container">
      <div className="filters">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
        <button className={filter === 'electronics' ? 'active' : ''} onClick={() => setFilter('electronics')}>Electronics</button>
        <button className={filter === 'fashion' ? 'active' : ''} onClick={() => setFilter('fashion')}>Fashion</button>
        <button className={filter === 'books' ? 'active' : ''} onClick={() => setFilter('books')}>Kids Books</button>
      </div>
      <div className="grid">
        {filtered.map(p => (
          <div className="card" key={p.id}>
            {p.offer && <div className="offer-badge">{p.offer}</div>}
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <div className="card-rating">{'★'.repeat(Math.floor(p.rating))} {p.rating}/5</div>
            <div className="price-section">
              {p.originalPrice && <span className="original-price">₹{p.originalPrice}</span>}
              <p className="price">₹{p.price}</p>
            </div>
            <div className="product-badges">
              {p.warranty && <span className="warranty-badge">🛡️ {p.warranty}</span>}
              {p.exchange && <span className="exchange-badge">🔄 Exchange Available</span>}
            </div>
            <div className="card-buttons">
              <button onClick={() => setSelected(p)}>View Details</button>
              <button className="add-cart-btn" onClick={() => addToCart(p)}>Add to Cart</button>
              <button className="buy-now-btn" onClick={() => buyNow(p)}>Buy Now</button>
            </div>
          </div>
        ))}
      </div>
      {selected && <ProductModal product={selected} close={() => setSelected(null)} addToCart={addToCart} />}
    </main>
  )
}

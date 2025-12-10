export default function Home({ addToCart, buyNow }) {
  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Electric Store</h1>
          <p>Discover amazing electronics and fashion at unbeatable prices</p>
          <div className="hero-stats">
            <div className="stat">
              <h3>1000+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat">
              <h3>500+</h3>
              <p>Products</p>
            </div>
            <div className="stat">
              <h3>24/7</h3>
              <p>Support</p>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800" alt="Shopping" />
        </div>
      </section>
      
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature">
            <div className="feature-icon">🚚</div>
            <h3>Free Delivery</h3>
            <p>Free shipping on orders above ₹999</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🔒</div>
            <h3>Secure Payment</h3>
            <p>100% secure payment gateway</p>
          </div>
          <div className="feature">
            <div className="feature-icon">↩️</div>
            <h3>Easy Returns</h3>
            <p>30-day hassle-free returns</p>
          </div>
          <div className="feature">
            <div className="feature-icon">⭐</div>
            <h3>Quality Products</h3>
            <p>Genuine products with warranty</p>
          </div>
        </div>
      </section>

      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400" alt="Electronics" />
            <h3>Electronics</h3>
            <p>Latest gadgets and tech</p>
          </div>
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=400" alt="Fashion" />
            <h3>Fashion</h3>
            <p>Trendy clothes and accessories</p>
          </div>
        </div>
      </section>
    </div>
  )
}